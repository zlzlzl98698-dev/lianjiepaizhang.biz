import fs from 'node:fs';
import path from 'node:path';

const affRaw = fs.readFileSync(path.resolve('src/data/affiliate-links.ts'), 'utf8');
const brands = JSON.parse(fs.readFileSync(path.resolve('src/data/brands.json'), 'utf8'));

let errors = 0;
for (const b of brands) {
  if (b.affiliateUrl && !affRaw.includes(b.affiliateUrl)) {
    console.error(`[FAIL] Affiliate URL for ${b.slug} not centralized in src/data/affiliate-links.ts`);
    errors++;
  }
}

// Check built dist HTML for any outbound affiliate domain missing rel="nofollow sponsored noopener"
const distDir = path.resolve('dist');
if (fs.existsSync(distDir)) {
  const walk = (d, res = []) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const f = path.join(d, e.name);
      if (e.isDirectory()) walk(f, res);
      else if (e.name.endsWith('.html')) res.push(f);
    }
    return res;
  };
  const affDomains = ['gsyvipaff.com', 'twilightaff.com', 'flycataff.com', 'breezenetaff.com', 'dalaoyunaff.com', 'xingdaomeng.com', 'invisibleaff.com', 'xiaomingtg.com', 'worryfreeaff.com', 'v2yunvipaff.com', 'fireflyaff.com', '2maoyunaff.cc', 'yuzoucloud.cc', 'vipaff.cc', 'civetnet.com', 'jlyvipaff.com', 'gntaff.com', '1flyunaff.cc', 'sogoyunaff.cc', 'kosingaff.com', 'speedworldaff.cc', 'flashleapaff.com', 'gcvipaff.com', 'shandianshuaff.com', 'yunjiexianaff.com', 'liulianyunaff.com', 'shenxingaff.com', 'huanqiutiaff.com', 'ladderaff.com', 'lingdongaff.com', 'wavenetaff.com', 'edgenovaaff.cc'];
  for (const file of walk(distDir)) {
    const html = fs.readFileSync(file, 'utf8');
    const aTags = html.match(/<a\b[^>]*>/gi) || [];
    for (const tag of aTags) {
      if (affDomains.some((dom) => tag.includes(dom))) {
        if (!tag.includes('sponsored') || !tag.includes('nofollow') || !tag.includes('noopener')) {
          console.error(`[FAIL] Affiliate <a> missing rel="nofollow sponsored noopener" in ${path.relative(distDir, file)}: ${tag}`);
          errors++;
        }
      }
    }
  }
}

console.log(`[audit-affiliate-links] Verified ${brands.length} brands against src/data/affiliate-links.ts. Errors: ${errors}`);
if (errors > 0) process.exit(1);
