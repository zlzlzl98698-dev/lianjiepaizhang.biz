import fs from 'node:fs';
import path from 'node:path';

const brandsPath = path.resolve('src/data/brands.json');
const brands = JSON.parse(fs.readFileSync(brandsPath, 'utf8'));

const slugs = new Set();
const names = new Set();
let errors = 0;

if (brands.length < 32) {
  console.error(`[FAIL] Expected >= 32 brands, found ${brands.length}`);
  errors++;
}

for (const b of brands) {
  if (!b.slug || !b.brandName) {
    console.error(`[FAIL] Brand missing slug or brandName:`, b);
    errors++;
  }
  if (slugs.has(b.slug)) {
    console.error(`[FAIL] Duplicate brand slug: ${b.slug}`);
    errors++;
  }
  slugs.add(b.slug);

  if (names.has(b.brandName)) {
    console.error(`[FAIL] Duplicate brandName: ${b.brandName}`);
    errors++;
  }
  names.add(b.brandName);

  const validStatuses = ['verified', 'measured', 'supplied', 'vendor', 'historical', 'unverified', 'conflict', 'not_tested'];
  if (!validStatuses.includes(b.dataStatus)) {
    console.error(`[FAIL] Invalid dataStatus '${b.dataStatus}' on brand ${b.slug}`);
    errors++;
  }
}

console.log(`[audit-brands] Audited ${brands.length} unique brands (${slugs.size} slugs). Errors: ${errors}`);
if (errors > 0) process.exit(1);
