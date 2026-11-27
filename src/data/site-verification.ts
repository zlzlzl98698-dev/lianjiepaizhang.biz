/**
 * 站长平台所有权验证 Meta 配置（构建期静态注入 <head>，留空则不输出，严禁虚构验证码）。
 * 提交站长平台后，仅需在此填入对应平台提供的 content 值并重新构建发布即可。
 */
export const SITE_VERIFICATION = {
  /** Google Search Console: <meta name="google-site-verification" content="..." /> */
  google: '',
  /** Bing Webmaster Tools: <meta name="msvalidate.01" content="..." /> */
  bing: '',
  /** 神马站长平台 (UC / 夸克): <meta name="shenma-site-verification" content="..." /> */
  shenma: '',
  /** 百度搜索资源平台: <meta name="baidu-site-verification" content="..." /> */
  baidu: '',
} as const;
