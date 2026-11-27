import fs from 'node:fs';
import path from 'node:path';

const keywords = JSON.parse(fs.readFileSync(path.resolve('src/data/keywords.json'), 'utf8'));
const clusters = {};
for (const k of keywords) {
  const c = k.topicCluster || 'unassigned';
  if (!clusters[c]) clusters[c] = [];
  clusters[c].push(k.primaryKeyword);
}
console.log('[cluster-keywords] Topic clusters summary:');
for (const [name, list] of Object.entries(clusters)) {
  console.log(`  - ${name}: ${list.length} primary topics (${list.join(', ')})`);
}
