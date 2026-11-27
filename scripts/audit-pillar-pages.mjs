import fs from 'node:fs';
import path from 'node:path';

const routes = [
  'recommend',
  'pricing',
  'brands',
  'vpn',
  'clients',
  'services',
  'network',
  'guides',
  'troubleshooting',
  'risk',
];

console.log('Route | Title | H1 | Total Main CJK | Prose CJK (excl. cards/nav) | Schemas | Internal Links');
console.log('---|---|---|---|---|---|---');

for (const r of routes) {
  const filePath = path.resolve(`dist/${r}/index.html`);
  if (!fs.existsSync(filePath)) {
    console.log(`/${r}/ | MISSING | - | 0 | 0 | 0 | 0`);
    continue;
  }
  const html = fs.readFileSync(filePath, 'utf8');
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const title = titleMatch ? titleMatch[1].trim() : 'MISSING';
  const h1 = h1Match ? h1Match[1].replace(/<[^>]+>/g, '').trim() : 'MISSING';

  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const mainHtml = (mainMatch ? mainMatch[1] : html)
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '');

  const totalText = mainHtml.replace(/<[^>]+>/g, ' ');
  const totalCjk = (totalText.match(/[\u4e00-\u9fff]/g) || []).length;

  // Prose-only check (looks for data-pillar-prose section if present)
  const proseMatch = mainHtml.match(/data-pillar-prose[^>]*>([\s\S]*?)<!-- END_PILLAR_PROSE -->/i);
  const proseText = (proseMatch ? proseMatch[1] : mainHtml).replace(/<[^>]+>/g, ' ');
  const proseCjk = (proseText.match(/[\u4e00-\u9fff]/g) || []).length;

  const schemas = (html.match(/<script type="application\/ld\+json">/gi) || []).length;
  const links = new Set(
    Array.from(mainHtml.matchAll(/href="(\/[^"#?]*)"/gi)).map((m) => m[1])
  ).size;

  console.log(`/${r}/ | ${title.slice(0, 28)}... | ${h1.slice(0, 22)}... | ${totalCjk} | ${proseCjk} | ${schemas} | ${links}`);
}
