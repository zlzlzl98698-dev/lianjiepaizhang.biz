import fs from 'node:fs';
import path from 'node:path';

const brands = JSON.parse(fs.readFileSync(path.resolve('src/data/brands.json'), 'utf8'));
const sources = JSON.parse(fs.readFileSync(path.resolve('src/data/data-sources.json'), 'utf8'));

let conflictBrands = 0;
for (const b of brands) {
  if (Array.isArray(b.conflictingFields) && b.conflictingFields.length > 0) {
    conflictBrands++;
  }
}

console.log(`[audit-data-conflicts] Brands with documented conflicts: ${conflictBrands}. Total conflict registry items: ${sources.conflicts.length}.`);
if (sources.conflicts.length < 10) {
  console.error('[FAIL] Conflict registry looks incomplete.');
  process.exit(1);
}
