import type { APIRoute } from 'astro';

/**
 * 标准 /sitemap.xml 入口，与 @astrojs/sitemap 生成的 /sitemap-index.xml 同步指向 /sitemap-0.xml，
 * 便于向 Google、Bing、百度与神马站长平台直接提交标准 https://lianjiepaizhang.biz/sitemap.xml。
 */
export const GET: APIRoute = () => {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>https://lianjiepaizhang.biz/sitemap-0.xml</loc>
  </sitemap>
</sitemapindex>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
