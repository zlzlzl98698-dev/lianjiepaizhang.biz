import fs from 'node:fs';
import path from 'node:path';

const brands = JSON.parse(fs.readFileSync(path.resolve('src/data/brands.json'), 'utf8'));
const clients = JSON.parse(fs.readFileSync(path.resolve('src/data/clients.json'), 'utf8'));
const keywords = JSON.parse(fs.readFileSync(path.resolve('src/data/keywords.json'), 'utf8'));
const distDir = path.resolve('dist');

let htmlCount = 0;
if (fs.existsSync(distDir)) {
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const f = path.join(d, e.name);
      if (e.isDirectory()) walk(f);
      else if (e.name.endsWith('.html')) htmlCount++;
    }
  };
  walk(distDir);
}

console.log('=== 链接排障 lianjiepaizhang.biz 站点质量报告 ===');
console.log(`- 机场品牌实体总数: ${brands.length}`);
console.log(`- 含原始测速/解锁截图品牌数: ${brands.filter((b) => (b.evidenceImages || []).length > 0).length}`);
console.log(`- 客户端与内核实体总数: ${clients.length}`);
console.log(`- SEO 关键词映射条目: ${keywords.length}`);
console.log(`- 已生成静态 HTML 页面数: ${htmlCount}`);
