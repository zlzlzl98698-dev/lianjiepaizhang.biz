import fs from 'node:fs';
import path from 'node:path';

const brands = JSON.parse(fs.readFileSync(path.resolve('src/data/brands.json'), 'utf8'));
const publicDir = path.resolve('public');
let errors = 0;
let checked = 0;

for (const b of brands) {
  if (b.logo) {
    checked++;
    const p = path.join(publicDir, b.logo.replace(/^\/+/, ''));
    if (!fs.existsSync(p)) {
      console.error(`[FAIL] Missing brand logo file for ${b.slug}: ${b.logo}`);
      errors++;
    }
  }
  for (const img of b.evidenceImages || []) {
    checked++;
    const p = path.join(publicDir, img.src.replace(/^\/+/, ''));
    if (!fs.existsSync(p)) {
      console.error(`[FAIL] Missing evidence image for ${b.slug}: ${img.src}`);
      errors++;
    }
  }
}

console.log(`[audit-images] Verified ${checked} brand logos and test evidence images in public/. Missing: ${errors}`);
if (errors > 0) process.exit(1);
