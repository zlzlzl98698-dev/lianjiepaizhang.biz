import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const collections = [
    { name: 'troubleshooting' as const, prefix: '/troubleshooting/' },
    { name: 'clients' as const, prefix: '/clients/' },
    { name: 'guides' as const, prefix: '/guides/' },
    { name: 'network' as const, prefix: '/network/' },
    { name: 'services' as const, prefix: '/services/' },
    { name: 'reviews' as const, prefix: '/reviews/' },
    { name: 'compare' as const, prefix: '/compare/' },
    { name: 'pricing' as const, prefix: '/pricing/' },
    { name: 'recommend' as const, prefix: '/recommend/' },
    { name: 'risk' as const, prefix: '/risk/' },
    { name: 'vpn' as const, prefix: '/vpn/' },
  ];

  const items: { title: string; description: string; pubDate: Date; link: string }[] = [];

  for (const col of collections) {
    const entries = await getCollection(col.name);
    for (const entry of entries) {
      items.push({
        title: entry.data.h1 || entry.data.title,
        description: entry.data.description,
        pubDate: new Date(entry.data.updatedDate || entry.data.pubDate),
        link: `${col.prefix}${entry.id}/`,
      });
    }
  }

  items.sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: '链接排障（Connection Diagnostics）',
    description: '网络故障诊断百科、代理客户端技术教程与机场品牌数据更新订阅。',
    site: context.site || 'https://lianjiepaizhang.biz',
    items: items.slice(0, 80),
    customData: '<language>zh-cn</language>',
  });
}
