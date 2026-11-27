import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const contentDir = path.resolve('src/content');
const brands = JSON.parse(fs.readFileSync(path.resolve('src/data/brands.json'), 'utf8'));
const keywords = JSON.parse(fs.readFileSync(path.resolve('src/data/keywords.json'), 'utf8'));

const l2UrlSet = new Set();
for (const bf of ['batch1-commercial.ts', 'batch2-tools-services.ts', 'batch3-tech-risk.ts']) {
  const txt = fs.readFileSync(path.resolve('src/data/l2', bf), 'utf8');
  for (const m of txt.matchAll(/^\s*url:\s*'([^']+)'/gm)) {
    l2UrlSet.add(m[1]);
  }
}

function countCjk(str) {
  return (str.match(/[\u4e00-\u9fff]/g) || []).length;
}

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getAllHtmlFiles(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...getAllHtmlFiles(p));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

function walkMd(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walkMd(p));
    else if (e.name.endsWith('.md')) out.push(p);
  }
  return out;
}

if (!fs.existsSync(distDir)) {
  console.error('[FAIL] dist/ does not exist. Run npm run build first.');
  process.exit(1);
}

const issues = [];
const allMd = walkMd(contentDir);

const titles = new Map();
const h1s = new Map();
const l3Urls = [];
const reviewUrls = [];
const compareUrls = [];

for (const f of allMd) {
  const rel = path.relative(contentDir, f).replace(/\\/g, '/');
  const parts = rel.split('/');
  const url = `/${rel.replace(/\.md$/, '')}/`;
  if (parts[0] === 'reviews') reviewUrls.push(url);
  else if (parts[0] === 'compare') compareUrls.push(url);
  else if (parts.length >= 3 && !l2UrlSet.has(url)) l3Urls.push(url);
}

const htmlFiles = getAllHtmlFiles(distDir);
const metrics = {
  totalHtmlPages: htmlFiles.length,
  l3Articles: [],
  reviews: [],
  compares: [],
  brands: [],
};

for (const hf of htmlFiles) {
  const rel = path.relative(distDir, hf).replace(/\\/g, '/');
  if (rel.startsWith('pagefind/') || rel === '404.html') continue;
  const route = rel === 'index.html' ? '/' : '/' + rel.replace(/\/index\.html$/, '/').replace(/index\.html$/, '');
  const html = fs.readFileSync(hf, 'utf8');

  const tMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const titleText = tMatch ? tMatch[1].trim() : '';
  if (titleText) {
    if (titles.has(titleText)) {
      issues.push(`[DUP_TITLE] "${titleText}" on ${titles.get(titleText)} and ${route}`);
    } else titles.set(titleText, route);
  }

  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const h1Text = h1Match ? stripTags(h1Match[1]) : '';
  if (h1Text) {
    if (h1s.has(h1Text)) {
      issues.push(`[DUP_H1] "${h1Text}" on ${h1s.get(h1Text)} and ${route}`);
    } else h1s.set(h1Text, route);
  }

  const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (html.includes('AggregateRating') || html.includes('"@type":"Product"') || html.includes('"@type": "Product"')) {
    issues.push(`[SCHEMA_VIOLATION] Forbidden AggregateRating/Product schema found in ${route}`);
  }

  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const mainCjk = mainMatch ? countCjk(stripTags(mainMatch[1])) : 0;

  if (l3Urls.includes(route)) {
    const proseMatch = html.match(/data-l3-prose[^>]*>([\s\S]*?)<span data-l3-prose-end/i);
    const proseCjk = proseMatch ? countCjk(stripTags(proseMatch[1])) : 0;
    const hasFaq = html.includes('"@type":"FAQPage"') || html.includes('"@type": "FAQPage"');
    const hasQuickAnswer = html.includes('核心结论') || html.includes('快速结论') || html.includes('Answer-First');
    const hasBrandExtension = html.includes('延伸参考：相关服务商独立评测与套餐核对');
    if (proseCjk < 800 || mainCjk < 1800) issues.push(`[SHORT_L3] ${route} proseCjk=${proseCjk}, mainCjk=${mainCjk}`);
    if (!hasFaq) issues.push(`[MISSING_FAQ_SCHEMA] ${route}`);
    if (ldMatches.length === 0) issues.push(`[MISSING_JSONLD] ${route}`);
    if (!hasBrandExtension) issues.push(`[MISSING_BRAND_EXTENSION] ${route}`);
    metrics.l3Articles.push({ route, proseCjk, mainCjk, hasFaq, hasQuickAnswer, hasBrandExtension });
  } else if (reviewUrls.includes(route)) {
    const proseMatch = html.match(/data-review-prose[^>]*>([\s\S]*?)<span data-review-prose-end/i);
    const proseCjk = proseMatch ? countCjk(stripTags(proseMatch[1])) : 0;
    const hasBrandLink = html.includes(`/brands/${route.replace(/^\/reviews\/|\/$/g, '')}/`);
    const hasObservatory = html.includes('BrandObservatory') || html.includes('Infrastructure Service Snapshot') || html.includes('延迟与吞吐摘要');
    if (proseCjk < 850 || mainCjk < 2100) issues.push(`[SHORT_REVIEW] ${route} proseCjk=${proseCjk}, mainCjk=${mainCjk}`);
    if (!hasBrandLink) issues.push(`[MISSING_BRAND_BRIDGE] ${route} lacks /brands/ link`);
    metrics.reviews.push({ route, proseCjk, mainCjk, hasBrandLink, hasObservatory });
  } else if (compareUrls.includes(route)) {
    const proseMatch = html.match(/data-l2-prose[^>]*>([\s\S]*?)<span data-l2-prose-end/i);
    const proseCjk = proseMatch ? countCjk(stripTags(proseMatch[1])) : 0;
    metrics.compares.push({ route, proseCjk, mainCjk });
  } else if (route.startsWith('/brands/') && route !== '/brands/') {
    const slug = route.replace(/^\/brands\/|\/$/g, '');
    const hasReviewLink = html.includes(`/reviews/${slug}/`);
    metrics.brands.push({ route, slug, mainCjk, hasReviewLink });
  }
}

const kwMap = new Map();
for (const k of keywords) {
  const key = `${k.primaryKeyword}::${k.searchIntent}`;
  if (kwMap.has(key) && kwMap.get(key) !== k.targetUrl) {
    issues.push(`[CANNIBALIZATION] ${key}: ${kwMap.get(key)} vs ${k.targetUrl}`);
  } else kwMap.set(key, k.targetUrl);
}

const reqFiles = [
  'data/keywords/longtail-master.csv',
  'data/keywords/article-keyword-map.json',
  'data/keywords/cluster-map.json',
  'data/keywords/content-priority.csv',
];
for (const rf of reqFiles) {
  if (!fs.existsSync(path.resolve(rf))) issues.push(`[MISSING_DELIVERABLE] ${rf}`);
}

const reportOut = {
  auditedAt: new Date().toISOString(),
  totalHtmlPages: metrics.totalHtmlPages,
  publishedBrandsCount: brands.length,
  publishedReviewsCount: metrics.reviews.length,
  publishedL3Count: metrics.l3Articles.length,
  publishedCompareCount: metrics.compares.length,
  keywordsCount: keywords.length,
  issuesCount: issues.length,
  issues,
  summaryStats: {
    l3AvgProseCjk: Math.round(metrics.l3Articles.reduce((s, a) => s + a.proseCjk, 0) / Math.max(1, metrics.l3Articles.length)),
    l3AvgMainCjk: Math.round(metrics.l3Articles.reduce((s, a) => s + a.mainCjk, 0) / Math.max(1, metrics.l3Articles.length)),
    l3MinProseCjk: Math.min(...metrics.l3Articles.map((a) => a.proseCjk)),
    l3MaxProseCjk: Math.max(...metrics.l3Articles.map((a) => a.proseCjk)),
    reviewAvgProseCjk: Math.round(metrics.reviews.reduce((s, r) => s + r.proseCjk, 0) / Math.max(1, metrics.reviews.length)),
    reviewAvgMainCjk: Math.round(metrics.reviews.reduce((s, r) => s + r.mainCjk, 0) / Math.max(1, metrics.reviews.length)),
    reviewMinProseCjk: Math.min(...metrics.reviews.map((r) => r.proseCjk)),
    reviewMaxProseCjk: Math.max(...metrics.reviews.map((r) => r.proseCjk)),
    brandsWithReviewCrossLink: metrics.brands.filter((b) => b.hasReviewLink).length,
  },
  l3Articles: metrics.l3Articles.sort((a, b) => a.route.localeCompare(b.route)),
  reviews: metrics.reviews.sort((a, b) => b.mainCjk - a.mainCjk),
  compares: metrics.compares.sort((a, b) => a.route.localeCompare(b.route)),
};

fs.writeFileSync('C:/Users/Pro User/.gemini/antigravity/brain/e0f5dbae-e26c-4315-b4f4-cf40813b857e/scratch/level3-audit-metrics.json', JSON.stringify(reportOut, null, 2));
console.log(JSON.stringify({
  totalHtmlPages: reportOut.totalHtmlPages,
  publishedReviewsCount: reportOut.publishedReviewsCount,
  publishedL3Count: reportOut.publishedL3Count,
  publishedCompareCount: reportOut.publishedCompareCount,
  keywordsCount: reportOut.keywordsCount,
  issuesCount: reportOut.issuesCount,
  summaryStats: reportOut.summaryStats,
}, null, 2));
if (issues.length > 0) {
  console.error('ISSUES:\n' + issues.join('\n'));
  process.exit(1);
}
