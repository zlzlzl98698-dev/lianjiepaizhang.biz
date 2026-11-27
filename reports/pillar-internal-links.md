# 一级专题内部链接矩阵与流转路径（pillar-internal-links.md）

所有内部链接均经 `scripts/audit-internal-links.mjs` 对 `dist/` 175 个最终静态 HTML 文件逐一扫描校验，当前 **断链数为 0**。

## 一、跨一级专题核心流转路径

1. **商业选型路径**：`/recommend/`（机场推荐）→ `/pricing/`（预算与计费拆解）→ `/brands/`（32 品牌数据库检索）→ `/brands/guangsu/`（主推或各品牌详情页）
2. **技术验证路径**：`/recommend/`（推荐）→ `/network/`（IEPL/IPLC 线路与测速口径）→ `/compare/`（服务横向对比）
3. **软件配置路径**：`/vpn/`（VPN 与加速器边界）→ `/clients/`（6 大系统客户端选型）→ `/guides/`（订阅导入与 Rule/TUN 配置）→ `/troubleshooting/`（连接故障排障）
4. **AI 解锁路径**：`/services/`（ChatGPT/Gemini 兼容诊断）→ `/network/`（原生 IP 与节点地区差异）→ `/guides/clash-config/`（AI 独立策略组设置）→ `/brands/`
5. **风险替换路径**：`/troubleshooting/`（确认非本地问题）→ `/risk/`（区分维护与跑路及安全止损）→ `/brands/`（按第三方订阅与实测图筛替代）→ `/recommend/`

## 二、各一级专题实际内置有效内链统计

| 一级专题 | 页面内去重内部链接数 | 覆盖下级二级/三级文章数 | 核心跨栏出口 |
|---|---|---|---|
| `/recommend/` | 34 | 12 | `/brands/`、`/pricing/`、`/network/`、`/compare/`、`/diagnostics/`、`/risk/` |
| `/pricing/` | 51 | 12（含 32 品牌直达） | `/recommend/`、`/brands/`、`/diagnostics/#tools`、`/risk/annual-plan-risk/` |
| `/brands/` | 39 | 32 品牌详情页 | `/compare/`、`/methodology/`、`/editorial-standards/`、`/diagnostics/#tools` |
| `/vpn/` | 27 | 9 | `/clients/`、`/guides/`、`/pricing/unlimited-time/`、`/troubleshooting/` |
| `/clients/` | 43 | 6 大 OS + 24 实体页 | `/guides/`、`/troubleshooting/`、`/risk/client-download-security/`、`/brands/?sub=third_party` |
| `/services/` | 21 | 10 | `/network/native-ip/`、`/guides/clash-config/`、`/brands/guangsu/`、`/brands/lingdong/` |
| `/network/` | 18 | 11 | `/services/`、`/brands/`、`/pricing/multiplier-explained/`、`/diagnostics/#tools` |
| `/guides/` | 26 | 11 | `/clients/`、`/troubleshooting/`、`/services/`、`/risk/subscription-leak/` |
| `/troubleshooting/` | 20 | 11 | `/diagnostics/`、`/clients/`、`/guides/`、`/risk/`、`/compare/` |
| `/risk/` | 20 | 9 | `/brands/`、`/recommend/`、`/troubleshooting/`、`/editorial-standards/` |
