import fs from 'node:fs';
import path from 'node:path';

const keywords = JSON.parse(fs.readFileSync(path.resolve('src/data/keywords.json'), 'utf8'));
const targetMap = new Map();
let conflicts = 0;

for (const k of keywords) {
  if (!k.targetUrl) {
    console.error(`[FAIL] Keyword missing targetUrl: ${k.keyword}`);
    conflicts++;
    continue;
  }
  const key = `${k.primaryKeyword}::${k.searchIntent}`;
  if (targetMap.has(key) && targetMap.get(key) !== k.targetUrl) {
    console.error(`[FAIL] Cannibalization detected for '${key}': ${targetMap.get(key)} vs ${k.targetUrl}`);
    conflicts++;
  } else {
    targetMap.set(key, k.targetUrl);
  }
}

console.log(`[map-keywords] Mapped ${keywords.length} keyword entries. Cannibalization errors: ${conflicts}`);
if (conflicts > 0) process.exit(1);
