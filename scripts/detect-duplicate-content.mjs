import fs from 'node:fs';
import path from 'node:path';

function walk(dir, files = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) walk(f, files);
    else if (e.name.endsWith('.md')) files.push(f);
  }
  return files;
}

const files = walk(path.resolve('src/content'));
const titles = new Map();
const h1s = new Map();
let duplicates = 0;

for (const file of files) {
  const raw = fs.readFileSync(file, 'utf8');
  const titleMatch = raw.match(/^title:\s*"(.+)"/m);
  const h1Match = raw.match(/^h1:\s*"(.+)"/m);
  if (titleMatch) {
    const t = titleMatch[1].trim();
    if (titles.has(t)) {
      console.error(`[FAIL] Duplicate title "${t}" in ${file} and ${titles.get(t)}`);
      duplicates++;
    } else titles.set(t, file);
  }
  if (h1Match) {
    const h = h1Match[1].trim();
    if (h1s.has(h)) {
      console.error(`[FAIL] Duplicate H1 "${h}" in ${file} and ${h1s.get(h)}`);
      duplicates++;
    } else h1s.set(h, file);
  }
}

console.log(`[detect-duplicate-content] Checked ${files.length} articles for duplicate titles/H1s. Duplicates: ${duplicates}`);
if (duplicates > 0) process.exit(1);
