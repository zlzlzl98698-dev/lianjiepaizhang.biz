import fs from 'node:fs';
import path from 'node:path';

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (entry.name.endsWith('.md')) files.push(full);
  }
  return files;
}

const contentFiles = walk(path.resolve('src/content'));
let errors = 0;

for (const file of contentFiles) {
  const raw = fs.readFileSync(file, 'utf8');
  if (!raw.startsWith('---')) {
    console.error(`[FAIL] Missing frontmatter: ${file}`);
    errors++;
    continue;
  }
  const end = raw.indexOf('\n---', 3);
  const fm = raw.slice(3, end);
  const body = raw.slice(end + 4).trim();
  for (const req of ['title:', 'description:', 'h1:', 'quickAnswer:']) {
    if (!fm.includes(req)) {
      console.error(`[FAIL] Missing '${req}' in ${file}`);
      errors++;
    }
  }
  if (body.length < 300) {
    console.error(`[FAIL] Thin content (<300 chars) in ${file}: ${body.length} chars`);
    errors++;
  }
}

console.log(`[validate-content] Checked ${contentFiles.length} Markdown articles. Errors: ${errors}`);
if (errors > 0) process.exit(1);
