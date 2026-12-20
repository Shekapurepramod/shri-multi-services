#!/usr/bin/env node
/**
 * Image optimizer for Shri Multi-Services gallery.
 * Reads raw images (.jpg, .jpeg, .png, .webp) from:
 *   - custom input folder passed as CLI arg, OR
 *   - src/assets/gallery/_originals/
 * Outputs compressed, resized WebP images into src/assets/gallery/
 * so mobile users on slow rural networks load fast pages.
 *
 * Usage:
 *   npm run optimize:images
 *   node scripts/optimize-images.mjs /path/to/my-photos-folder
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const inputArg = process.argv[2];
const outputDir = path.join(root, 'src', 'assets', 'gallery');
const inputDir = inputArg
  ? path.resolve(inputArg)
  : path.join(outputDir, '_originals');

const SUPPORTED = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif']);

function slugifyName(fileName) {
  const base = path.parse(fileName).name;
  return base
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

async function main() {
  fs.mkdirSync(outputDir, { recursive: true });

  if (!fs.existsSync(inputDir)) {
    console.log(
      `No input folder found at ${inputDir}.\n` +
        `Tip: Put raw photos in src/assets/gallery/_originals/ or pass a folder:\n` +
        `  node scripts/optimize-images.mjs "/path/to/photos"`
    );
    return;
  }

  const entries = fs.readdirSync(inputDir).filter((file) => {
    const ext = path.extname(file).toLowerCase();
    return SUPPORTED.has(ext) && !file.startsWith('.');
  });

  if (entries.length === 0) {
    console.log(`No supported image files found in ${inputDir}`);
    return;
  }

  console.log(`Optimizing ${entries.length} image(s) -> ${outputDir}`);
  for (const file of entries) {
    const srcPath = path.join(inputDir, file);
    const outName = `${slugifyName(file)}.webp`;
    const outPath = path.join(outputDir, outName);

    const beforeBytes = fs.statSync(srcPath).size;
    await sharp(srcPath)
      .rotate()
      .resize({ width: 1200, withoutEnlargement: true })
      .webp({ quality: 76, effort: 5 })
      .toFile(outPath);

    const afterBytes = fs.statSync(outPath).size;
    const saved = Math.round(((beforeBytes - afterBytes) / beforeBytes) * 100);
    console.log(
      `  ✓ ${file} -> ${outName} (${Math.round(beforeBytes / 1024)} KB -> ${Math.round(
        afterBytes / 1024
      )} KB, ${saved >= 0 ? `-${saved}%` : `+${Math.abs(saved)}%`})`
    );
  }
}

main().catch((err) => {
  console.error('Image optimization failed:', err);
  process.exit(1);
});
