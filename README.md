<div align="center">

<img src="./public/images/site-avatar.jpg" alt="链接排障 Connection Diagnostics" width="96" height="96" style="border-radius: 16px;" />

# 链接排障 · Connection Diagnostics

**「连接有问题，先找到原因。」**

故障诊断百科 · 代理客户端技术中心 · 服务商实测与冲突审计实验室

[![Astro](https://img.shields.io/badge/Astro-7.4.13-BC52EE?logo=astro&logoColor=white)](https://astro.build/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-22.23.4%2B_%2F_24-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Pagefind](https://img.shields.io/badge/Search-Pagefind_1.6-173B57)](https://pagefind.app/)
[![Static Build](https://img.shields.io/badge/Pages-242_HTML-16A34A)](#全站规模与自动化质检)

[在线主域 `lianjiepaizhang.biz`](https://lianjiepaizhang.biz/) · [项目构建与脚本说明](#快速开始与常用命令) · [目录架构](#项目目录结构)

</div>

---

## 项目简介

**链接排障（`lianjiepaizhang.biz`）** 是一个面向中文网络排障与代理工具生态的 **纯静态内容与数据审计站点**。站点围绕「先排查本地设备、客户端内核与 DNS 环境，再结合可核验数据评估网络服务」的设计主线，将排查百科、六大系统客户端档案与客观透明的服务商数据库分离组织。

### 核心设计原则

- **故障诊断与商业选型解耦**：排障手册专注于「症状 → 根因 → 排查 → 验证」落地指令；独立品牌评测（`/reviews/`）专注重现限速、资料缺失与价格倒挂；商业档案详情（`/brands/`）保留完整定价表与外链合规标识。
- **八级数据可信度体系**：严格区分 `verified`（已核实）、`measured`（含原图实测）、`supplied`（资料提供）、`vendor`（品牌宣称）、`historical`（历史记录）、`unverified`（待核实）、`conflict`（存在跨文档冲突）与 `not_tested`（尚无测试结果），拒绝编写虚构五星评分或填充未测试延迟条。
- **零追踪与全静态交付**：基于 Astro `output: 'static'` 预渲染生成 **242 个静态 HTML 页面**，配合 Pagefind 本地静态全文索引，不加载第三方统计或广告追踪脚本；交互式故障诊断台与每 GB / 倍率折算工具全部在浏览器本地完成计算。

---

## 全站规模与内容矩阵

| 模块 | 当前已发布规模 | 说明 |
| :--- | :---: | :--- |
| **静态 HTML 构建页面** | **242 页** | 全部预渲染静态输出（含 404 与站内检索页） |
| **一级与二级主题矩阵** | **10 大栏目 · 97 个二级专题** | 覆盖推荐、定价、品牌、VPN、客户端、AI/流媒体、排障、网络、教程与风险情报 |
| **三级 SEO 长尾矩阵** | **40 篇** | 全覆盖十大一级栏目，均配 Answer-First 核心结论、对比表与 FAQ |
| **机场品牌结构化档案** | **32 家** | 收录 14 项跨文档价格/流量/协议冲突记录，附带 40 张本地品牌图标与测速原图 |
| **独立品牌深度评测** | **23 家 + 9 篇横向对比** | 包含 `/reviews/` 评测中心筛选器与原图灯箱预览 |
| **客户端与代理内核档案** | **24 款** | 覆盖 Windows、macOS、Linux、Android、iOS 与 OpenWrt 六大平台（含代码配置片段） |
| **结构化数据与站内检索** | **712 块 JSON-LD · 241 页索引** | `Article` / `TechArticle` / `CollectionPage` / `SoftwareApplication` / `FAQPage` / `BreadcrumbList` |

---

## 项目目录结构

```text
lianjiepaizhang.biz/
├── astro.config.mjs              # Astro 静态配置、trailingSlash 策略、Sitemap 过滤与 Shiki 高亮主题
├── package.json                  # 项目依赖与 check / build / audit:all 命令脚本
├── public/                       # 静态直出资源
│   ├── .htaccess / _redirects    # HTTPS / 非 www 统一 301 规则与历史路径重定向
│   ├── robots.txt                # 爬虫放行与 /search/?、/pagefind/ 屏蔽配置
│   ├── llms.txt                  # 生成式引擎（GEO）站点地图与重点评测导览
│   ├── brand-logos/              # 品牌图标静态资源
│   ├── test-reports/             # 归档原始测速与解锁截图（PNG/JPG）
│   └── images/                   # 站点头像及通用图片资源
├── data/
│   └── keywords/                 # 166 条关键词规划四件套（CSV + 主题集群 JSON，0 互抢冲突）
├── reports/                      # 自动构建生成的全站审计与体检报告
├── scripts/                      # 自动化数据校验与 SEO/GEO 审计脚本族
│   ├── audit-brands.mjs          # 品牌实体字段与状态合法性校验
│   ├── audit-data-conflicts.mjs  # 跨文档冲突台账一致性校验
│   ├── audit-affiliate-links.mjs # 外部商业链接 rel="nofollow sponsored noopener" 强制检查
│   ├── audit-images.mjs          # 图片资源引用完整性扫描
│   ├── audit-internal-links.mjs  # 全站静态构建产物 0 死链扫描
│   ├── audit-level3-system.mjs   # 三级专题/评测深度、Schema 与双向内链专项校验
│   ├── validate-content.mjs      # Markdown 内容集合与 Frontmatter 校验
│   ├── validate-schema.mjs       # JSON-LD 语法合法性校验
│   ├── detect-duplicate-content.mjs # 全站重复标题 / H1 查重
│   ├── map-keywords.mjs          # 关键词归属与防自相残杀检查
│   └── generate-level3-reports.mjs  # 输出 reports/*.md 交付审计报告
└── src/
    ├── content/                  # 十大栏目文章、23 篇独立评测与 9 篇横向对比（Markdown Collections）
    ├── data/                     # 结构化 JSON/TS 数据（brands.json、clients.json、l2/*、navigation.ts 等）
    │   └── site-verification.ts  # Google / Bing / 神马 / 百度站长验证 Meta 静态配置入口
    ├── components/               # 布局组件、SEOHead、BrandObservatory、InteractiveDiagnostics 等
    ├── layouts/                  # BaseLayout、ContentArticleLayout、PillarDeepLayout
    ├── pages/                    # Astro 文件路由（含 sitemap.xml.ts 与 rss.xml.ts）
    ├── styles/                   # Tailwind CSS v4 全局样式与排版规则
    └── utils/                    # 行内 Markdown 渲染与文本清洗工具
```

---

## 快速开始与常用命令

### 环境要求

- **Node.js** `22.23.4+` / `24 LTS`（已在 `.node-version` 锁定 `24`）
- **npm**（随附 `package-lock.json` 锁定依赖）

### 本地开发与构建

```bash
# 1. 安装依赖
npm install

# 2. 启动本地开发服务器
npm run dev

# 3. 执行 TypeScript 与 Astro 类型诊断
npm run check

# 4. 生产静态构建并生成 Pagefind 全文搜索索引（输出至 dist/）
npm run build

# 5. 本地预览最终静态构建产物
npm run preview
```

### 全站质量审计与 SEO 校验

每次新增内容或修改品牌数据后，运行以下全套自动化验收脚本：

```bash
# 执行品牌、冲突、外链合规、图片、死链、JSON-LD 与查重九合一审计
npm run audit:all

# 检查 166 条关键词映射是否存在意图冲突（Cannibalization）
node scripts/map-keywords.mjs

# 执行三级专题、独立评测与双向内链系统深度体检
node scripts/audit-level3-system.mjs
```

---

## SEO 与搜索引擎基础设施说明

- **统一主域与规范化**：全站 `canonical`、`og:url`、Schema 与 Sitemap 均锁定 `https://lianjiepaizhang.biz/`（强制尾部斜杠）。
- **双重 Sitemap 与爬虫友好**：同时提供 `@astrojs/sitemap` 生成的 `/sitemap-index.xml` 与标准 `/sitemap.xml` 入口，默认放行 Googlebot、Bingbot、Baiduspider 与神马 yisouspider。
- **零代码侵入的站长验证**：上线提交各大站长平台时，只需将平台提供的验证码填入 [src/data/site-verification.ts](src/data/site-verification.ts) 后重新执行 `npm run build` 即可静态直出对应 `<meta>` 标签。

---

## 数据规范与声明

本项目全部商业合作外部跳转统一使用 [src/data/affiliate-links.ts](src/data/affiliate-links.ts) 管理并在编译产物中严格附加 `rel="nofollow sponsored noopener"`；历史测速截图按采集批次如实归档，不作为长期稳定性承诺。
