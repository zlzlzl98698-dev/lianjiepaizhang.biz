import fs from 'node:fs';
import path from 'node:path';

const contentDir = path.resolve('src/content');
const keywordsPath = path.resolve('src/data/keywords.json');
const outDir = path.resolve('data/keywords');
fs.mkdirSync(outDir, { recursive: true });

// Load all L2 URLs from src/data/l2/batch*.ts so 2-segment L2 hubs under /troubleshooting/ are never misclassified as L3
const l2UrlSet = new Set();
for (const bf of ['batch1-commercial.ts', 'batch2-tools-services.ts', 'batch3-tech-risk.ts']) {
  const txt = fs.readFileSync(path.resolve('src/data/l2', bf), 'utf8');
  for (const m of txt.matchAll(/^\s*url:\s*'([^']+)'/gm)) {
    l2UrlSet.add(m[1]);
  }
}

function parseFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return {};
  const yaml = m[1];
  const get = (key) => {
    const r = new RegExp(`^${key}:\\s*(.+)$`, 'm');
    const hit = yaml.match(r);
    if (!hit) return '';
    return hit[1].trim().replace(/^["']|["']$/g, '');
  };
  const getArr = (key) => {
    const r = new RegExp(`^${key}:\\s*\\[(.*)\\]`, 'm');
    const hit = yaml.match(r);
    if (!hit) return [];
    return hit[1]
      .split(',')
      .map((s) => s.trim().replace(/^["']|["']$/g, ''))
      .filter(Boolean);
  };
  return {
    title: get('title'),
    h1: get('h1'),
    categoryLabel: get('categoryLabel'),
    subTopic: get('subTopic'),
    primaryKeyword: get('primaryKeyword'),
    searchIntent: get('searchIntent'),
    parentTopicLabel: get('parentTopicLabel'),
    parentTopicHref: get('parentTopicHref'),
    brandSlug: get('brandSlug'),
    dataStatus: get('dataStatus'),
    audienceLevel: get('audienceLevel') || 'all',
    tags: getArr('tags'),
    relatedBrands: getArr('relatedBrands'),
  };
}

function walkMd(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walkMd(full));
    else if (e.name.endsWith('.md')) out.push(full);
  }
  return out;
}

const existingKeywords = JSON.parse(fs.readFileSync(keywordsPath, 'utf8'));
const byUrl = new Map(existingKeywords.map((k) => [k.targetUrl, k]));
const seenIntentKeys = new Map(
  existingKeywords.map((k) => [`${k.primaryKeyword}::${k.searchIntent}`, k.targetUrl]),
);

const allMd = walkMd(contentDir);
const l3Articles = [];
const reviews = [];
const compares = [];

for (const file of allMd) {
  const rel = path.relative(contentDir, file).replace(/\\/g, '/');
  const parts = rel.split('/');
  const section = parts[0];
  const slugPath = rel.replace(/\.md$/, '');
  const url = `/${slugPath}/`;
  const raw = fs.readFileSync(file, 'utf8');
  const fm = parseFrontmatter(raw);

  if (section === 'reviews') {
    reviews.push({ url, section, rel, fm });
  } else if (section === 'compare') {
    compares.push({ url, section, rel, fm });
  } else if (parts.length >= 3 && !l2UrlSet.has(url)) {
    l3Articles.push({ url, section, rel, fm });
  }
}

const upsertedEntries = [];
for (const item of [...reviews, ...compares, ...l3Articles]) {
  const pk = item.fm.primaryKeyword || item.fm.subTopic || item.fm.h1;
  const intent = item.fm.searchIntent || (item.section === 'reviews' ? 'commercial_investigation' : 'informational_analysis');
  const combo = `${pk}::${intent}`;
  if (seenIntentKeys.has(combo) && seenIntentKeys.get(combo) !== item.url) {
    console.error(`[WARN] Cannibalization guard skipped ${combo} -> ${item.url} (owned by ${seenIntentKeys.get(combo)})`);
    continue;
  }
  seenIntentKeys.set(combo, item.url);

  const prev = byUrl.get(item.url);
  const entry = {
    keyword: pk,
    primaryKeyword: pk,
    secondaryKeywords: item.fm.tags.slice(0, 4),
    topicCluster: item.section === 'reviews' ? 'brand-independent-reviews' : `${item.section}-level3-longtail`,
    searchIntent: intent,
    entity: item.fm.brandSlug ? `brand:${item.fm.brandSlug}` : `topic:${item.url}`,
    operatingSystem: item.url.includes('/windows') ? 'windows' : item.url.includes('/macos') ? 'macos' : item.url.includes('/linux') ? 'linux' : item.url.includes('/android') ? 'android' : 'all',
    client: item.url.includes('clash-verge') ? 'Clash Verge Rev' : item.url.includes('v2rayng') ? 'v2rayNG / CMFA' : item.url.includes('v2rayn') ? 'v2rayN' : 'all',
    errorType: item.section === 'troubleshooting' ? 'diagnostic' : 'none',
    audienceLevel: item.fm.audienceLevel || 'all',
    decisionStage: item.section === 'reviews' || item.section === 'compare' ? 'evaluation' : item.section === 'pricing' || item.section === 'recommend' ? 'consideration' : 'problem_diagnosis',
    priority: item.fm.brandSlug === 'guangsu' || item.section === 'troubleshooting' || item.section === 'pricing' ? 'P0' : 'P1',
    targetUrl: item.url,
    existingUrl: item.url,
    contentStatus: 'published',
    source: item.section === 'reviews' ? '三级升级-独立品牌评测库' : item.section === 'compare' ? '三级升级-品牌横向对比' : '三级升级-长尾知识矩阵',
    searchVolume: prev?.searchVolume || '未知',
    impressions: prev?.impressions ?? 0,
    clicks: prev?.clicks ?? 0,
    averagePosition: prev?.averagePosition ?? null,
    conversionEvents: prev?.conversionEvents ?? 0,
    updatedAt: '2026-11-27',
  };
  byUrl.set(item.url, entry);
  upsertedEntries.push(entry);
}

const plannedRemaining = [];
for (const bf of ['batch1-commercial.ts', 'batch2-tools-services.ts', 'batch3-tech-risk.ts']) {
  const raw = fs.readFileSync(path.resolve('src/data/l2', bf), 'utf8');
  const lines = raw.split('\n');
  let curUrl = '';
  let curPillar = '';
  for (const line of lines) {
    const mu = line.match(/^\s*url:\s*'([^']+)'/);
    if (mu) curUrl = mu[1];
    const mp = line.match(/^\s*pillarId:\s*'([^']+)'/);
    if (mp) curPillar = mp[1];
    if (line.includes("status: 'planned'")) {
      const mt = line.match(/title:\s*'([^']+)'/);
      const mk = line.match(/keyword:\s*'([^']+)'/);
      const mi = line.match(/intent:\s*'([^']+)'/);
      plannedRemaining.push({
        parentUrl: curUrl,
        pillar: curPillar,
        title: mt?.[1] || '',
        keyword: mk?.[1] || '',
        intent: mi?.[1] || '',
      });
    }
  }
}

const mergedKeywords = Array.from(byUrl.values());
fs.writeFileSync(keywordsPath, JSON.stringify(mergedKeywords, null, 2) + '\n', 'utf8');

const articleKeywordMap = {
  generatedAt: '2026-11-27',
  totalMappedPublishedPages: mergedKeywords.filter((k) => k.contentStatus === 'published').length,
  level3LongTailCount: l3Articles.length,
  independentReviewCount: reviews.length,
  compareCount: compares.length,
  plannedBacklogCount: plannedRemaining.length,
  entries: mergedKeywords,
  plannedBacklog: plannedRemaining,
};
fs.writeFileSync(path.join(outDir, 'article-keyword-map.json'), JSON.stringify(articleKeywordMap, null, 2) + '\n', 'utf8');

const clusters = {};
for (const k of mergedKeywords) {
  const c = k.topicCluster || 'general';
  if (!clusters[c]) clusters[c] = [];
  clusters[c].push({
    primaryKeyword: k.primaryKeyword,
    searchIntent: k.searchIntent,
    targetUrl: k.targetUrl,
    priority: k.priority,
    contentStatus: k.contentStatus,
  });
}
fs.writeFileSync(path.join(outDir, 'cluster-map.json'), JSON.stringify({ generatedAt: '2026-11-27', clusterCount: Object.keys(clusters).length, clusters }, null, 2) + '\n', 'utf8');

const escCsv = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
const masterRows = [
  ['keyword', 'primaryKeyword', 'secondaryKeywords', 'topicCluster', 'searchIntent', 'priority', 'targetUrl', 'contentStatus', 'searchVolume'].join(','),
  ...mergedKeywords.map((k) =>
    [
      k.keyword,
      k.primaryKeyword,
      (k.secondaryKeywords || []).join('|'),
      k.topicCluster,
      k.searchIntent,
      k.priority,
      k.targetUrl,
      k.contentStatus,
      k.searchVolume,
    ]
      .map(escCsv)
      .join(','),
  ),
  ...plannedRemaining.map((p) =>
    [
      p.keyword,
      p.keyword,
      p.title,
      `${p.pillar}-backlog-planned`,
      p.intent,
      'P2',
      `${p.parentUrl} (planned)`,
      'planned',
      '未知',
    ]
      .map(escCsv)
      .join(','),
  ),
];
fs.writeFileSync(path.join(outDir, 'longtail-master.csv'), '\uFEFF' + masterRows.join('\n') + '\n', 'utf8');

const priorityRows = [
  ['priority', 'type', 'primaryKeyword', 'targetUrl', 'searchIntent', 'contentStatus', 'searchVolume', 'note'].join(','),
  ...upsertedEntries.map((u) =>
    [
      u.priority,
      u.topicCluster,
      u.primaryKeyword,
      u.targetUrl,
      u.searchIntent,
      'published',
      u.searchVolume,
      u.source,
    ]
      .map(escCsv)
      .join(','),
  ),
  ...plannedRemaining.map((p) =>
    [
      'P2',
      `${p.pillar}-backlog`,
      p.keyword,
      p.parentUrl,
      p.intent,
      'planned',
      '未知',
      p.title,
    ]
      .map(escCsv)
      .join(','),
  ),
];
fs.writeFileSync(path.join(outDir, 'content-priority.csv'), '\uFEFF' + priorityRows.join('\n') + '\n', 'utf8');

console.log(JSON.stringify({
  totalKeywordsJson: mergedKeywords.length,
  upsertedInL3Upgrade: upsertedEntries.length,
  reviewsCount: reviews.length,
  comparesCount: compares.length,
  l3Count: l3Articles.length,
  plannedRemaining: plannedRemaining.length,
}, null, 2));
