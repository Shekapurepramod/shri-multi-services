import type { VercelRequest, VercelResponse } from '@vercel/node';
import nodemailer from 'nodemailer';
import fs from 'node:fs/promises';
import path from 'node:path';

/**
 * Vercel Serverless Function: POST /api/inquiry
 *
 * Security & Reliability features:
 * - Strict server-side validation (10-digit Indian mobile, optional email, required consent)
 * - Hidden honeypot field (`website`) silently discards spam bots
 * - In-memory per-IP rate limiting (5 submissions per 10 minutes per warm instance)
 * - HTML escaping to prevent injection in email clients
 * - Gmail SMTP via Nodemailer using environment variables (never hard-coded!)
 * - Automatic welcome reply sent when visitor provides an email address
 * - Optional backup logging: local JSONL file (`INQUIRY_LOG_FILE`) OR webhook URL (`BACKUP_WEBHOOK_URL`)
 *
 * Required Env Vars in Vercel / .env:
 *   OWNER_EMAIL          – Recipient Gmail inbox
 *   GMAIL_USER           – Sender Gmail account
 *   GMAIL_APP_PASSWORD   – 16-char Gmail App Password (with 2-Step Verification ON)
 */

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (ipHits.get(ip) || []).filter((ts) => ts > windowStart);
  if (recent.length >= RATE_LIMIT_MAX) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  // Prevent unbounded growth on long-running containers
  if (ipHits.size > 5000) {
    for (const [key, times] of ipHits.entries()) {
      const alive = times.filter((ts) => ts > windowStart);
      if (alive.length === 0) ipHits.delete(key);
      else ipHits.set(key, alive);
    }
  }
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizeIndianPhone(raw: string): string {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return digits;
}

function isValidEmail(raw: string): boolean {
  if (!raw) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw);
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

export function getClientIp(req: VercelRequest): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded.length > 0) {
    return forwarded[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function createTransporter() {
  // Optional SMTP host/port override supports local end-to-end automated testing.
  if (process.env.SMTP_HOST) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === 'true',
      auth: process.env.GMAIL_USER
        ? {
            user: process.env.GMAIL_USER,
            pass: process.env.GMAIL_APP_PASSWORD || '',
          }
        : undefined,
      tls: {
        rejectUnauthorized: process.env.SMTP_ALLOW_SELF_SIGNED !== 'true',
      },
    });
  }

  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: (process.env.GMAIL_USER || '').trim(),
      pass: (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, ''),
    },
  });
}

async function saveOptionalBackup(record: Record<string, unknown>) {
  // Option 1: Optional JSONL file append (self-hosted servers / local tests)
  const logFile = process.env.INQUIRY_LOG_FILE;
  if (logFile && logFile.trim().length > 0) {
    const resolved = path.resolve(logFile.trim());
    await fs.mkdir(path.dirname(resolved), { recursive: true });
    await fs.appendFile(resolved, `${JSON.stringify(record)}\n`, 'utf8');
  }

  // Option 2: Optional Google Sheets / Apps Script webhook URL
  const webhookUrl = process.env.BACKUP_WEBHOOK_URL;
  if (webhookUrl && /^https?:\/\//i.test(webhookUrl.trim())) {
    await fetch(webhookUrl.trim(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
    }).catch((err) => {
      console.warn('Backup webhook warning:', err?.message || err);
    });
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, message: 'Method not allowed.' });
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      ok: false,
      message:
        'Too many inquiries submitted from your connection. Please wait a few minutes or contact us on WhatsApp.',
    });
  }

  const body =
    typeof req.body === 'string'
      ? (() => {
          try {
            return JSON.parse(req.body);
          } catch {
            return null;
          }
        })()
      : req.body;

  if (!body || typeof body !== 'object') {
    return res.status(400).json({ ok: false, message: 'Invalid JSON request body.' });
  }

  // Honeypot check — pretend success silently so spam bots do not retry
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return res.status(200).json({
      ok: true,
      autoReplySent: false,
      message: 'Thank you for your inquiry.',
    });
  }

  const fullName = String(body.fullName || '').trim().slice(0, 120);
  const phone = normalizeIndianPhone(body.phone || '');
  const email = String(body.email || '').trim().slice(0, 160);
  const village = String(body.village || '').trim().slice(0, 120);
  const service = String(body.service || '').trim().slice(0, 160);
  const message = String(body.message || '').trim().slice(0, 2000);
  const consent = Boolean(body.consent);

  const errors: Record<string, string> = {};
  if (fullName.length < 2) errors.name = 'invalid_name';
  if (!/^[6-9]\d{9}$/.test(phone)) errors.phone = 'invalid_phone';
  if (email && !isValidEmail(email)) errors.email = 'invalid_email';
  if (village.length < 2) errors.village = 'invalid_village';
  if (service.length < 2) errors.service = 'invalid_service';
  if (message.length < 5) errors.message = 'invalid_message';
  if (!consent) errors.consent = 'consent_required';

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      ok: false,
      errors,
      message: 'Please check the highlighted form fields and try again.',
    });
  }

  const ownerEmail =
    process.env.OWNER_EMAIL?.trim() || 'poojasherikar01@gmail.com';
  const gmailUser = process.env.GMAIL_USER?.trim() || '';
  const gmailPass = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');
  const usingCustomSmtp = Boolean(process.env.SMTP_HOST);

  if (!usingCustomSmtp && (!gmailUser || !gmailPass)) {
    const missing = [
      !gmailUser && 'GMAIL_USER',
      !gmailPass && 'GMAIL_APP_PASSWORD',
    ].filter(Boolean);
    console.error('Missing email environment variable(s):', missing.join(', '));
    return res.status(503).json({
      ok: false,
      message:
        'Email service is not configured yet. Please use "Send via Gmail" or WhatsApp below.',
    });
  }

  const shopAddress =
    process.env.SHOP_ADDRESS ||
    'Mandaknalli, Bidar Taluk, Bidar District, Karnataka – 585226';
  const shopPhone = process.env.SHOP_PHONE || '+91 80889 40788';
  const timestamp = new Date().toISOString();

  const ownerSubject = stripHeaderBreaks(`New Inquiry – ${service} – ${fullName}`);

  const ownerText = [
    `New Inquiry from Shri Multi-Services Website`,
    `--------------------------------------------`,
    `Name:          ${fullName}`,
    `Phone:         +91 ${phone}`,
    `Email:         ${email || 'Not provided'}`,
    `Village/Town:  ${village}`,
    `Service:       ${service}`,
    `Consent Given: Yes`,
    `Submitted At:  ${timestamp}`,
    ``,
    `Message:`,
    message,
  ].join('\n');

  const ownerHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #0f172a; border: 1px solid #d9e6ff; border-radius: 12px; overflow: hidden;">
      <div style="background: #0c2463; padding: 20px 24px; color: #ffffff;">
        <h2 style="margin: 0; font-size: 20px;">New Inquiry – Shri Multi-Services</h2>
        <p style="margin: 6px 0 0; font-size: 13px; color: #ffdca8;">Operated by DEF Foundation • Mandaknalli, Bidar</p>
      </div>
      <div style="padding: 24px;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; font-weight: bold; width: 140px; color: #133eb0;">Full Name</td><td style="padding: 8px 0;">${escapeHtml(fullName)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold; color: #133eb0;">Phone</td><td style="padding: 8px 0;"><a href="tel:+91${escapeHtml(phone)}" style="color: #0c2463; font-weight: bold;">+91 ${escapeHtml(phone)}</a></td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold; color: #133eb0;">Email</td><td style="padding: 8px 0;">${email ? `<a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>` : '<em>Not provided</em>'}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold; color: #133eb0;">Village / Town</td><td style="padding: 8px 0;">${escapeHtml(village)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold; color: #133eb0;">Service Needed</td><td style="padding: 8px 0;"><strong>${escapeHtml(service)}</strong></td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold; color: #133eb0;">Submitted At</td><td style="padding: 8px 0; color: #475569;">${escapeHtml(timestamp)}</td></tr>
        </table>
        <div style="margin-top: 18px; padding: 14px 16px; background: #f8faff; border-left: 4px solid #f97316; border-radius: 6px;">
          <p style="margin: 0 0 6px; font-size: 12px; font-weight: bold; text-transform: uppercase; color: #b8420b;">Message</p>
          <p style="margin: 0; font-size: 14px; line-height: 1.5; white-space: pre-wrap;">${escapeHtml(message)}</p>
        </div>
      </div>
      <div style="background: #f1f6ff; padding: 12px 24px; font-size: 12px; color: #475569;">
        Tip: Hit Reply to respond directly to the visitor when an email address is provided.
      </div>
    </div>
  `;

  try {
    const transporter = createTransporter();
    const fromAddress = gmailUser || ownerEmail;

    // 1. Send inquiry notification to the shop owner's Gmail inbox
    await transporter.sendMail({
      from: `"Shri Multi-Services Website" <${fromAddress}>`,
      to: ownerEmail,
      replyTo: email ? stripHeaderBreaks(email) : undefined,
      subject: ownerSubject,
      text: ownerText,
      html: ownerHtml,
    });

    // 2. Send automatic welcome reply to the visitor if they provided an email
    let autoReplySent = false;
    if (email) {
      const replySubject = 'Welcome to Shri Multi-Services! We received your inquiry';
      const replyText = [
        `Hi ${fullName}, welcome to Shri Multi-Services! Thank you for reaching out. How can we help you today? We have received your inquiry and will contact you soon.`,
        ``,
        `Your inquiry summary:`,
        `- Service: ${service}`,
        `- Phone: +91 ${phone}`,
        `- Village/Town: ${village}`,
        ``,
        `Warm regards,`,
        `Shri Multi-Services (Operated by DEF Foundation)`,
        `Address: ${shopAddress}`,
        `Phone: ${shopPhone}`,
      ].join('\n');

      const replyHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #0f172a; border: 1px solid #d9e6ff; border-radius: 12px; overflow: hidden;">
          <div style="background: linear-gradient(135deg, #0c2463, #1a4fd8); padding: 22px 24px; color: #ffffff;">
            <h2 style="margin: 0; font-size: 20px;">Shri Multi-Services</h2>
            <p style="margin: 4px 0 0; font-size: 13px; color: #ffdca8;">Your Digital Seva Partner • Operated by DEF Foundation</p>
          </div>
          <div style="padding: 24px; line-height: 1.6; font-size: 15px;">
            <p style="margin-top: 0;">Hi <strong>${escapeHtml(fullName)}</strong>, welcome to Shri Multi-Services! Thank you for reaching out. How can we help you today? We have received your inquiry and will contact you soon.</p>
            <div style="margin: 18px 0; padding: 14px 16px; background: #edfbf2; border-left: 4px solid #169f5c; border-radius: 6px; font-size: 14px;">
              <strong>Service requested:</strong> ${escapeHtml(service)}<br/>
              <strong>Phone shared:</strong> +91 ${escapeHtml(phone)}<br/>
              <strong>Village / Town:</strong> ${escapeHtml(village)}
            </div>
            <p style="margin-bottom: 4px; font-size: 14px; color: #334155;">Warm regards,</p>
            <p style="margin: 0; font-size: 14px; color: #0c2463;"><strong>Shri Multi-Services</strong><br/>
              Operated by DEF Foundation<br/>
              ${escapeHtml(shopAddress)}<br/>
              Phone: ${escapeHtml(shopPhone)}
            </p>
          </div>
          <div style="background: #f8faff; padding: 12px 24px; font-size: 11px; color: #64748b;">
            Note: We provide assistance with government services. This is not an official government portal.
          </div>
        </div>
      `;

      await transporter.sendMail({
        from: `"Shri Multi-Services" <${fromAddress}>`,
        to: stripHeaderBreaks(email),
        replyTo: ownerEmail,
        subject: replySubject,
        text: replyText,
        html: replyHtml,
      });
      autoReplySent = true;
    }

    // 3. Optional backup log / Google Sheets webhook
    await saveOptionalBackup({
      timestamp,
      fullName,
      phone,
      email,
      village,
      service,
      message,
      autoReplySent,
    });

    return res.status(200).json({
      ok: true,
      autoReplySent,
      message: `Hi ${fullName}, welcome to Shri Multi-Services! We have received your message and will contact you soon.`,
    });
  } catch (err) {
    console.error('Inquiry email send error:', err);
    return res.status(500).json({
      ok: false,
      message:
        'Sorry, we could not send your inquiry right now. Please try again or use "Send via Gmail" / WhatsApp.',
    });
  }
}
