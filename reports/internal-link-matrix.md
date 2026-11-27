# 全站内链闭环矩阵报告（Internal Link Matrix）

## 1. 四层双向拓扑路径构建情况

- **一级 → 二级 → 三级向下分发**：97 个二级专题通过 `src/data/l2/*.ts` `TopicClusterMap` 已直接将本批发布的所有三级长尾与新增对比页标记为 `published` 可点击直达链接。
- **三级 → 二级与同类三级回流**：`CollectionArticlePage.astro` 与 `ContentArticleLayout.astro` 自动依据 `parentTopicHref` 构建四级面包屑（`首页 -> 一级 -> 二级 -> 当前正文`）及侧边栏上级返链与 `relatedLinks`。
- **三级文章 → 独立评测（`/reviews/`）与商业档案（`/brands/`）柔和衔接**：每篇三级文章页底注入非侵入式「延伸参考：相关服务商独立评测与套餐核对」双入口卡（仅展示已核实关联品牌，已发布评测亮出`评测`直链，全库均通达`档案`）。
- **品牌评测（`/reviews/[slug]/`）↔ 品牌商业详表（`/brands/[slug]/`）解耦双向闭环**：
  - `/reviews/[slug]/` 页头、侧边栏与文末设置醒目商业档案跃迁卡；
  - `/brands/[slug]/` 页头增加已发布独立评测联动直达按钮（共 23 家双向互联）。

## 2. 全站链接健康度实检结论

经 `scripts/audit-internal-links.mjs` 对 `dist/` 全量 242 个页面扫描，**死链总数：0**。
