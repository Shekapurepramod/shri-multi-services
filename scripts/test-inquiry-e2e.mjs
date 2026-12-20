#!/usr/bin/env node
/**
 * End-to-End Automated Test for /api/inquiry
 * - Spins up an in-process mock SMTP server on localhost (no real Gmail credentials needed!)
 * - Compiles api/inquiry.ts with esbuild in memory / temp dir
 * - Verifies:
 *   1. HTTP 405 on GET
 *   2. HTTP 400 on invalid phone / missing consent
 *   3. Honeypot silently returns 200 without sending any emails
 *   4. Valid inquiry WITH email delivers BOTH:
 *      - Owner email ("New Inquiry – {Service} – {Name}", Reply-To = visitor email)
 *      - Visitor auto-reply email with exact welcome copy + signature
 *   5. Valid inquiry WITHOUT email delivers owner email only (autoReplySent: false)
 *   6. Optional JSONL backup file records entries
 *   7. Rate limiter blocks 6th rapid request from the same IP with HTTP 429
 */
import net from 'node:net';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import { build } from 'esbuild';

const receivedEmails = [];

function startMockSmtpServer() {
  return new Promise((resolve) => {
    const server = net.createServer((socket) => {
      let inData = false;
      let dataBuffer = '';
      let mailFrom = '';
      let rcptTo = [];

      socket.write('220 mock-smtp.local ESMTP ready\r\n');

      let lineBuf = '';
      socket.on('data', (chunk) => {
        lineBuf += chunk.toString('utf8');
        let idx;
        while ((idx = lineBuf.indexOf('\r\n')) !== -1) {
          const line = lineBuf.slice(0, idx);
          lineBuf = lineBuf.slice(idx + 2);

          if (inData) {
            if (line === '.') {
              inData = false;
              receivedEmails.push({
                mailFrom,
                rcptTo: [...rcptTo],
                raw: dataBuffer,
              });
              dataBuffer = '';
              mailFrom = '';
              rcptTo = [];
              socket.write('250 2.0.0 OK queued\r\n');
            } else {
              dataBuffer += line + '\r\n';
            }
            continue;
          }

          const upper = line.toUpperCase();
          if (upper.startsWith('EHLO') || upper.startsWith('HELO')) {
            socket.write('250-mock-smtp.local\r\n250 OK\r\n');
          } else if (upper.startsWith('MAIL FROM:')) {
            mailFrom = line.slice(10).trim();
            socket.write('250 OK\r\n');
          } else if (upper.startsWith('RCPT TO:')) {
            rcptTo.push(line.slice(8).trim());
            socket.write('250 OK\r\n');
          } else if (upper === 'DATA') {
            inData = true;
            socket.write('354 End data with <CR><LF>.<CR><LF>\r\n');
          } else if (upper === 'QUIT') {
            socket.write('221 Bye\r\n');
            socket.end();
          } else {
            socket.write('250 OK\r\n');
          }
        }
      });
    });

    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

function createMockRes() {
  return {
    statusCode: 200,
    headers: {},
    body: null,
    setHeader(k, v) {
      this.headers[k] = v;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
}

async function run() {
  const { server, port } = await startMockSmtpServer();
  const tmpDir = path.join(process.cwd(), '.test-tmp');
  fs.mkdirSync(tmpDir, { recursive: true });
  const outfile = path.join(tmpDir, 'inquiry.mjs');
  const backupFile = path.join(tmpDir, 'inquiries.jsonl');

  await build({
    entryPoints: ['api/inquiry.ts'],
    bundle: true,
    platform: 'node',
    format: 'esm',
    external: ['nodemailer', 'node:fs/promises', 'node:path'],
    outfile,
  });

  process.env.SMTP_HOST = '127.0.0.1';
  process.env.SMTP_PORT = String(port);
  process.env.SMTP_SECURE = 'false';
  process.env.SMTP_ALLOW_SELF_SIGNED = 'true';
  process.env.OWNER_EMAIL = 'owner@example.com';
  process.env.GMAIL_USER = '';
  process.env.GMAIL_APP_PASSWORD = '';
  process.env.SHOP_ADDRESS = 'Mandaknalli, Bidar Taluk, Bidar, Karnataka 585226';
  process.env.SHOP_PHONE = '[TEST-PHONE]';
  process.env.INQUIRY_LOG_FILE = backupFile;

  const { default: handler } = await import(`file://${outfile}`);

  try {
    // 1. GET rejected
    {
      const res = createMockRes();
      await handler({ method: 'GET', headers: {} }, res);
      assert.equal(res.statusCode, 405);
      console.log('✓ Test 1: GET /api/inquiry returns 405');
    }

    // 2. Invalid phone & missing consent rejected
    {
      const res = createMockRes();
      await handler(
        {
          method: 'POST',
          headers: { 'x-forwarded-for': '10.0.0.1' },
          body: {
            fullName: 'A',
            phone: '12345',
            email: 'bad-email',
            village: '',
            service: '',
            message: 'hi',
            consent: false,
          },
        },
        res
      );
      assert.equal(res.statusCode, 400);
      assert.equal(res.body.ok, false);
      assert.ok(res.body.errors.phone);
      assert.ok(res.body.errors.consent);
      assert.ok(res.body.errors.email);
      console.log('✓ Test 2: Invalid fields rejected with HTTP 400 & error map');
    }

    // 3. Honeypot silently dropped
    {
      const before = receivedEmails.length;
      const res = createMockRes();
      await handler(
        {
          method: 'POST',
          headers: { 'x-forwarded-for': '10.0.0.2' },
          body: {
            fullName: 'Spam Bot',
            phone: '9876543210',
            village: 'Botville',
            service: 'Govt Schemes',
            message: 'Buy spam now',
            consent: true,
            website: 'https://spam.example.com',
          },
        },
        res
      );
      assert.equal(res.statusCode, 200);
      assert.equal(receivedEmails.length, before);
      console.log('✓ Test 3: Honeypot spam silently blocked (0 emails sent)');
    }

    // 4. Valid submission WITH email -> owner email + auto-reply email
    {
      const before = receivedEmails.length;
      const res = createMockRes();
      await handler(
        {
          method: 'POST',
          headers: { 'x-forwarded-for': '10.0.0.3' },
          body: {
            fullName: 'Ramesh Kulkarni',
            phone: '+91 98765 43210',
            email: 'ramesh@example.com',
            village: 'Mandaknalli',
            service: 'Scholarship Guidance & Applications',
            message: 'Need help applying for SSP Post-Matric scholarship.',
            consent: true,
          },
        },
        res
      );
      assert.equal(res.statusCode, 200);
      assert.equal(res.body.ok, true);
      assert.equal(res.body.autoReplySent, true);
      assert.match(
        res.body.message,
        /Hi Ramesh Kulkarni, welcome to Shri Multi-Services!/
      );
      assert.equal(receivedEmails.length - before, 2);

      const ownerMail = receivedEmails[before];
      const replyMail = receivedEmails[before + 1];

      assert.ok(ownerMail.rcptTo.some((r) => r.includes('owner@example.com')));
      assert.match(
        ownerMail.raw,
        /Reply-To: ramesh@example\.com/i
      );
      assert.match(ownerMail.raw, /Ramesh Kulkarni/);
      assert.match(ownerMail.raw, /9876543210/);
      assert.match(ownerMail.raw, /SSP Post-Matric/);

      assert.ok(replyMail.rcptTo.some((r) => r.includes('ramesh@example.com')));
      const decodedReply = replyMail.raw.replace(/=\r\n/g, '');
      assert.match(
        decodedReply,
        /Hi Ramesh Kulkarni, welcome to Shri Multi-Services! Thank you for reaching out\. How can we help you today\?/
      );
      assert.match(decodedReply, /Mandaknalli, Bidar/);
      assert.match(decodedReply, /\[TEST-PHONE\]/);
      console.log('✓ Test 4: Valid inquiry WITH email sent BOTH owner & auto-reply emails');
    }

    // 5. Valid submission WITHOUT email -> owner email only
    {
      const before = receivedEmails.length;
      const res = createMockRes();
      await handler(
        {
          method: 'POST',
          headers: { 'x-forwarded-for': '10.0.0.4' },
          body: {
            fullName: 'Sunita Patil',
            phone: '9123456789',
            email: '',
            village: 'Kangankot',
            service: 'Cash Withdrawal (Micro-ATM / AePS)',
            message: 'Checking service timings for tomorrow morning.',
            consent: true,
          },
        },
        res
      );
      assert.equal(res.statusCode, 200);
      assert.equal(res.body.ok, true);
      assert.equal(res.body.autoReplySent, false);
      assert.equal(receivedEmails.length - before, 1);
      console.log('✓ Test 5: Valid inquiry WITHOUT email sent owner email only');
    }

    // 6. Backup JSONL log verified
    {
      const lines = fs.readFileSync(backupFile, 'utf8').trim().split('\n');
      assert.equal(lines.length, 2);
      const first = JSON.parse(lines[0]);
      assert.equal(first.fullName, 'Ramesh Kulkarni');
      console.log('✓ Test 6: Optional JSONL backup file recorded 2 inquiries');
    }

    // 7. Rate limiter triggers 429 on 6th rapid request from same IP
    {
      const ip = '10.0.0.99';
      let lastStatus = 0;
      for (let i = 0; i < 6; i++) {
        const res = createMockRes();
        await handler(
          {
            method: 'POST',
            headers: { 'x-forwarded-for': ip },
            body: {
              fullName: 'Rate Check',
              phone: '9876543210',
              village: 'Mandaknalli',
              service: 'Other',
              message: 'Testing rate limit protection.',
              consent: true,
            },
          },
          res
        );
        lastStatus = res.statusCode;
      }
      assert.equal(lastStatus, 429);
      console.log('✓ Test 7: Rate limit returned HTTP 429 on 6th rapid request');
    }

    console.log('\nALL 7 INQUIRY API END-TO-END TESTS PASSED!');
  } finally {
    server.close();
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

run().catch((err) => {
  console.error('E2E Test FAILED:', err);
  process.exit(1);
});
