import fs from 'node:fs';
import path from 'node:path';

function walk(dir, list = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, list);
    else if (e.name.endsWith('.md')) list.push(full);
  }
  return list;
}

function countCjk(str) {
  return (str.match(/[\u4e00-\u9fff]/g) || []).length;
}

const mdFiles = walk(path.resolve('src/content')).sort();
const results = [];

for (const file of mdFiles) {
  const rel = path.relative(path.resolve('src/content'), file).replace(/\\/g, '/');
  const slug = rel.replace(/\.md$/, '');
  const url = `/${slug}/`;
  const raw = fs.readFileSync(file, 'utf8');
  const end = raw.indexOf('\n---', 3);
  const fm = end !== -1 ? raw.slice(3, end) : '';
  const body = end !== -1 ? raw.slice(end + 4) : raw;

  const h1Match = fm.match(/^h1:\s*"(.+)"/m);
  const qaMatch = fm.match(/^quickAnswer:\s*"(.+)"/m);
  const faqMatches = Array.from(fm.matchAll(/^\s+(?:question|answer):\s*"(.+)"/gm)).map((m) => m[1]);
  const fmProseCjk = countCjk((h1Match?.[1] || '') + ' ' + (qaMatch?.[1] || '') + ' ' + faqMatches.join(' '));

  const cleanBody = body.replace(/```[\s\S]*?```/g, ' ');
  const mdBodyCjk = countCjk(cleanBody);
  const articleProseCjk = fmProseCjk + mdBodyCjk;

  let totalMainCjk = 0;
  let distProseCjk = 0;
  let schemaCount = 0;
  let hasCanonical = false;
  let internalLinks = 0;

  const distPath = path.resolve(`dist/${slug}/index.html`);
  if (fs.existsSync(distPath)) {
    const html = fs.readFileSync(distPath, 'utf8');
    hasCanonical = /<link rel="canonical"/i.test(html);
    schemaCount = (html.match(/<script type="application\/ld\+json">/gi) || []).length;
    const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
    const mainHtml = (mainMatch ? mainMatch[1] : html)
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '');
    totalMainCjk = countCjk(mainHtml.replace(/<[^>]+>/g, ' '));
    const proseMatch = mainHtml.match(/data-l2-prose[^>]*>([\s\S]*?)<span data-l2-prose-end/i);
    if (proseMatch) {
      distProseCjk = countCjk(proseMatch[1].replace(/<[^>]+>/g, ' '));
    }
    internalLinks = new Set(Array.from(mainHtml.matchAll(/href="(\/[^"#?]*)"/gi)).map((m) => m[1])).size;
  }

  results.push({
    url,
    rel,
    mdBodyCjk,
    fmProseCjk,
    articleProseCjk,
    distProseCjk,
    totalMainCjk,
    schemaCount,
    hasCanonical,
    internalLinks,
  });
}

const isL3 = (rel) => rel.startsWith('clients/clash-verge/');
const l2 = results.filter((r) => !isL3(r.rel));
const over5kTotal = l2.filter((r) => r.totalMainCjk >= 5000);
const over3kTotal = l2.filter((r) => r.totalMainCjk >= 3000);
const over2kProse = l2.filter((r) => r.articleProseCjk >= 2000);
const over1500Prose = l2.filter((r) => r.articleProseCjk >= 1500);

console.log(`[audit-secondary-topics] Total Markdown files: ${results.length} (L2 hubs: ${l2.length}, L3 existing: ${results.length - l2.length})`);
console.log(`  - articleProseCjk >= 2000: ${over2kProse.length}/${l2.length} | >= 1500: ${over1500Prose.length}/${l2.length}`);
console.log(`  - totalMainCjk >= 5000: ${over5kTotal.length}/${l2.length} | >= 3000: ${over3kTotal.length}/${l2.length}`);
console.log(`  - avg articleProseCjk: ${Math.round(l2.reduce((s, r) => s + r.articleProseCjk, 0) / l2.length)}, avg totalMainCjk: ${Math.round(l2.reduce((s, r) => s + r.totalMainCjk, 0) / l2.length)}`);

if (process.argv.includes('--json')) {
  fs.writeFileSync(
    path.resolve('reports/.l2-metrics.json'),
    JSON.stringify({ l2, l3: results.filter((r) => isL3(r.rel)) }, null, 2)
  );
}
