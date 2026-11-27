import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
if (!fs.existsSync(distDir)) {
  console.log('[validate-schema] dist/ not built yet; skipping.');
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

const files = walkHtml(distDir);
let jsonErrors = 0;
let totalSchemas = 0;

for (const file of files) {
  const html = fs.readFileSync(file, 'utf8');
  const matches = html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g);
  for (const m of matches) {
    totalSchemas++;
    try {
      const obj = JSON.parse(m[1]);
      if (!obj['@context'] || !obj['@type']) {
        console.error(`[FAIL] Schema missing @context or @type in ${path.relative(distDir, file)}`);
        jsonErrors++;
      }
    } catch (err) {
      console.error(`[FAIL] Invalid JSON-LD in ${path.relative(distDir, file)}:`, err.message);
      jsonErrors++;
    }
  }
}

console.log(`[validate-schema] Validated ${totalSchemas} JSON-LD blocks across ${files.length} HTML files. Errors: ${jsonErrors}`);
if (jsonErrors > 0) process.exit(1);
