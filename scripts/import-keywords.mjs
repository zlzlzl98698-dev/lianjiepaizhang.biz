import fs from 'node:fs';
import path from 'node:path';

// Usage: node scripts/import-keywords.mjs [optional-new-keywords.json]
const kwPath = path.resolve('src/data/keywords.json');
const existing = JSON.parse(fs.readFileSync(kwPath, 'utf8'));

const extraFile = process.argv[2];
if (extraFile && fs.existsSync(extraFile)) {
  const incoming = JSON.parse(fs.readFileSync(extraFile, 'utf8'));
  const seen = new Set(existing.map((k) => k.keyword.trim().toLowerCase()));
  let added = 0;
  for (const item of incoming) {
    const norm = (item.keyword || '').trim().toLowerCase();
    if (!norm || seen.has(norm)) continue;
    seen.add(norm);
    existing.push({
      searchVolume: '未知',
      impressions: 0,
      clicks: 0,
      averagePosition: null,
      conversionEvents: 0,
      updatedAt: new Date().toISOString().slice(0, 10),
      ...item,
    });
    added++;
  }
  fs.writeFileSync(kwPath, JSON.stringify(existing, null, 2) + '\n', 'utf8');
  console.log(`[import-keywords] Imported ${added} new unique keywords. Total: ${existing.length}`);
} else {
  console.log(`[import-keywords] Verified ${existing.length} existing keywords in src/data/keywords.json (no external import file supplied).`);
}
