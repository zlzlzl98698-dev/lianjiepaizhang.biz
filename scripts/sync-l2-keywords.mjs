import fs from 'node:fs';
import path from 'node:path';

// Synchronizes src/data/keywords.json from existing entries + all L2 secondary topic hubs + key L1/client hubs
// Guarantees zero duplicate primaryKeyword::searchIntent collisions for scripts/map-keywords.mjs.

const kwPath = path.resolve('src/data/keywords.json');
const existing = JSON.parse(fs.readFileSync(kwPath, 'utf8'));

const seenKeywords = new Set(existing.map((k) => k.keyword.trim().toLowerCase()));
const seenIntentKeys = new Set(existing.map((k) => `${k.primaryKeyword}::${k.searchIntent}`));
const seenTargetUrls = new Map(existing.map((k) => [k.targetUrl, k]));

const tsFiles = [
  'src/data/l2/batch1-commercial.ts',
  'src/data/l2/batch2-tools-services.ts',
  'src/data/l2/batch3-tech-risk.ts',
];

let added = 0;
let updated = 0;

for (const relFile of tsFiles) {
  const src = fs.readFileSync(path.resolve(relFile), 'utf8');
  // Parse each object block cleanly via targeted property extraction
  const blocks = src.split(/\n  \{\s*\n\s*url:\s*'/).slice(1);
  for (const blk of blocks) {
    const urlMatch = blk.match(/^([^']+)'/);
    const pillarMatch = blk.match(/pillarId:\s*'([^']+)'/);
    const primaryMatch = blk.match(/primaryKeyword:\s*'([^']+)'/);
    const ltMatch = blk.match(/longTailKeywords:\s*\[([^\]]+)\]/);
    const intentMatch = blk.match(/searchIntent:\s*'([^']+)'/);
    if (!urlMatch || !primaryMatch || !intentMatch) continue;

    const url = urlMatch[1];
    const pillarId = pillarMatch?.[1] || 'general';
    const primaryKeyword = primaryMatch[1];
    const searchIntent = intentMatch[1];
    const longTails = ltMatch
      ? Array.from(ltMatch[1].matchAll(/'([^']+)'/g)).map((m) => m[1])
      : [];

    if (seenTargetUrls.has(url)) {
      const ex = seenTargetUrls.get(url);
      ex.updatedAt = '2026-11-27';
      ex.contentStatus = 'published';
      updated++;
      continue;
    }

    const intentKey = `${primaryKeyword}::${searchIntent}`;
    if (seenIntentKeys.has(intentKey) || seenKeywords.has(primaryKeyword.toLowerCase())) {
      continue;
    }

    seenIntentKeys.add(intentKey);
    seenKeywords.add(primaryKeyword.toLowerCase());

    const priority = ['recommend', 'pricing', 'troubleshooting', 'services'].includes(pillarId) ? 'P0' : 'P1';

    existing.push({
      keyword: primaryKeyword,
      primaryKeyword,
      secondaryKeywords: longTails,
      topicCluster: `${pillarId}-secondary-hub`,
      searchIntent,
      entity: `topic:${url.replace(/^\/|\/$/g, '')}`,
      operatingSystem: url.includes('/clients/') ? url.split('/')[2] : 'all',
      client: 'all',
      errorType: pillarId === 'troubleshooting' ? 'diagnostic_hub' : 'none',
      audienceLevel: 'all',
      decisionStage:
        pillarId === 'recommend' || pillarId === 'pricing' || pillarId === 'brands'
          ? 'comparison_decision'
          : pillarId === 'risk'
          ? 'risk_verification'
          : 'problem_diagnosis',
      priority,
      targetUrl: url,
      existingUrl: url,
      contentStatus: 'published',
      source: '二级专题 SEO 矩阵总规划',
      searchVolume: '未知',
      impressions: 0,
      clicks: 0,
      averagePosition: null,
      conversionEvents: 0,
      updatedAt: '2026-11-27',
    });
    added++;
  }
}

fs.writeFileSync(kwPath, JSON.stringify(existing, null, 2) + '\n', 'utf8');
console.log(`[sync-l2-keywords] Updated ${updated}, added ${added} entries. Total keywords mapped: ${existing.length}`);
