import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
if (!fs.existsSync(distDir)) {
  console.log('[audit-internal-links] dist/ not built yet; skipping HTML link scan until after build.');
  process.exit(0);
}

function walkHtml(dir, list = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walkHtml(full, list);
    else if (e.name.endsWith('.html')) list.push(full);
  }
  return list;
}

const htmlFiles = walkHtml(distDir);
const broken = [];
const hrefRegex = /href=["'](\/[^"'#?]*)/g;

for (const file of htmlFiles) {
  const rawHtml = fs.readFileSync(file, 'utf8');
  const html = rawHtml.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  let m;
  while ((m = hrefRegex.exec(html)) !== null) {
    const target = m[1];
    if (target.startsWith('/_astro/') || target.startsWith('/pagefind/') || target === '/rss.xml' || target === '/favicon.svg') continue;
    const clean = target.replace(/^\/+/, '');
    const candidateFile = path.join(distDir, clean);
    const candidateIndex = path.join(distDir, clean, 'index.html');
    if (!fs.existsSync(candidateFile) && !fs.existsSync(candidateIndex)) {
      broken.push({ page: path.relative(distDir, file), target });
    }
  }
}

console.log(`[audit-internal-links] Scanned ${htmlFiles.length} built HTML pages. Broken internal links: ${broken.length}`);
if (broken.length > 0) {
  console.error(broken.slice(0, 20));
  process.exit(1);
}
