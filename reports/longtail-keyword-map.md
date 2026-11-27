# 长尾关键词规划与映射说明（Long-Tail Keyword Map）

> 本次同步新增与升级共 **76 个**三级内容关键词入口，全站 `src/data/keywords.json` 映射总词量达到 **166 个已发布词条**（另保持 0 个未落库规划 Backlog），**0 组同意图同主词互抢（Cannibalization = 0）**，所有 `searchVolume` 均如实标注 `"未知"`。

## 1. 交付数据文件位置

- `data/keywords/longtail-master.csv`：完整含已发布 166 条与待写 0 条规划的 UTF-8 BOM 总表
- `data/keywords/article-keyword-map.json`：文章与核心词、辅助词、目标 URL 及优先级的机器映射字典
- `data/keywords/cluster-map.json`：按主题集群划分的聚合列表（共 **30 个主题集群**）
- `data/keywords/content-priority.csv`：按 `P0 / P1 / P2` 推进与待补排期表

## 2. 本批发布的三级长尾与独立评测关键词抽样明细（共 76 条）

| 主关键词（primaryKeyword） | 搜索意图（searchIntent） | 所属集群（topicCluster） | 对应唯一 URL | 状态 |
|---|---|---|---|---|
| 节点超时 | informational_analysis | troubleshooting-level3-longtail | `/troubleshooting/node-timeout/all-nodes-timeout/` | published |
| 部分节点超时 | informational_analysis | troubleshooting-level3-longtail | `/troubleshooting/node-timeout/partial-timeout/` | published |
| 订阅更新失败 | informational_analysis | troubleshooting-level3-longtail | `/troubleshooting/subscription/update-failed/` | published |
| DNS 错误 | informational_analysis | troubleshooting-level3-longtail | `/troubleshooting/dns/resolution-failure/` | published |
| 光速云对比飞猫云 | informational_analysis | compare-level3-longtail | `/compare/guangsu-vs-feimao/` | published |
| 光速云对比暮光加速 | informational_analysis | compare-level3-longtail | `/compare/guangsu-vs-muguang/` | published |
| 光速云对比星岛梦 | informational_analysis | compare-level3-longtail | `/compare/guangsu-vs-xingdaomeng/` | published |
| 光速云对比微风网络 | informational_analysis | compare-level3-longtail | `/compare/guangsu-vs-weifeng/` | published |
| 光速云对比小明Cloud | informational_analysis | compare-level3-longtail | `/compare/guangsu-vs-xiaoming/` | published |
| 自研端 vs 第三方订阅 | informational_analysis | compare-level3-longtail | `/compare/exclusive-client-vs-third-party/` | published |
| 边缘节点EdgeNova评测 | commercial_investigation | brand-independent-reviews | `/reviews/edgenova/` | published |
| 二猫云评测 | commercial_investigation | brand-independent-reviews | `/reviews/ermao/` | published |
| 飞猫云评测 | commercial_investigation | brand-independent-reviews | `/reviews/feimao/` | published |
| Firefly萤火虫机场评测 | commercial_investigation | brand-independent-reviews | `/reviews/firefly/` | published |
| 光速云评测 | commercial_investigation | brand-independent-reviews | `/reviews/guangsu/` | published |
| 灵动云评测 | commercial_investigation | brand-independent-reviews | `/reviews/lingdong/` | published |
| 灵猫网络评测 | commercial_investigation | brand-independent-reviews | `/reviews/lingmao/` | published |
| 暮光加速评测 | commercial_investigation | brand-independent-reviews | `/reviews/muguang/` | published |
| 全球云评测 | commercial_investigation | brand-independent-reviews | `/reviews/quanqiu/` | published |
| SOGO云评测 | commercial_investigation | brand-independent-reviews | `/reviews/sogo/` | published |
| U1S1机场评测 | commercial_investigation | brand-independent-reviews | `/reviews/u1s1/` | published |
| 微风网络评测 | commercial_investigation | brand-independent-reviews | `/reviews/weifeng/` | published |
| 唯兔云评测 | commercial_investigation | brand-independent-reviews | `/reviews/weitu/` | published |
| 无忧链接评测 | commercial_investigation | brand-independent-reviews | `/reviews/wuyou/` | published |
| 小明Cloud评测 | commercial_investigation | brand-independent-reviews | `/reviews/xiaoming/` | published |
| 星岛梦评测 | commercial_investigation | brand-independent-reviews | `/reviews/xingdaomeng/` | published |
| 一翻云评测 | commercial_investigation | brand-independent-reviews | `/reviews/yifan/` | published |
| 隐形人机场评测 | commercial_investigation | brand-independent-reviews | `/reviews/yinxingren/` | published |
| 飞猫云对比星岛梦 | commercial_comparison | compare-level3-longtail | `/compare/feimao-vs-xingdaomeng/` | published |
| 光速云对比二猫云 | commercial_comparison | compare-level3-longtail | `/compare/guangsu-vs-ermao/` | published |
| 同价位机场对比 | commercial_comparison | compare-level3-longtail | `/compare/same-price-tier-comparison/` | published |
| 安卓Clash与v2rayNG对比 | commercial_comparison | clients-level3-longtail | `/clients/android/v2rayng-vs-cmfa/` | published |
| Clash Verge常见错误 | informational_troubleshooting | clients-level3-longtail | `/clients/clash-verge/common-errors/` | published |
| Clash Verge Rev Windows 教程 | informational_how_to | clients-level3-longtail | `/clients/clash-verge/windows/` | published |
| Linux Clash TUN权限 | informational_how_to | clients-level3-longtail | `/clients/linux/tun-permissions-and-packages/` | published |
| Mac软件已损坏怎么解决 | informational_troubleshooting | clients-level3-longtail | `/clients/macos/damaged-app-xattr-fix/` | published |
| Fake-IP和Redir-Host区别 | informational_analysis | guides-level3-longtail | `/guides/dns-config/fake-ip-vs-redir-host/` | published |
| Clash分流规则配置 | informational_how_to | guides-level3-longtail | `/guides/routing-rules/ai-and-china-direct/` | published |
| 按运营商选机场节点 | commercial_investigation | network-level3-longtail | `/network/bgp/isp-entry-selection/` | published |
| 辨别真假IEPL机场 | informational_analysis | network-level3-longtail | `/network/iepl/how-to-verify-dedicated-line/` | published |
| 查询IP是否机房 | informational_how_to | network-level3-longtail | `/network/native-ip/asn-check-guide/` | published |
| 光速云优惠码限制 | informational_analysis | pricing-level3-longtail | `/pricing/coupons/guangsu-amm-rules/` | published |
| 机场每月需要多少流量 | informational_analysis | pricing-level3-longtail | `/pricing/high-traffic/monthly-usage-estimate/` | published |
| 月付机场首月测试 | informational_how_to | pricing-level3-longtail | `/pricing/monthly/first-month-checklist/` | published |
| 高倍率节点避坑 | commercial_investigation | pricing-level3-longtail | `/pricing/multiplier-explained/high-multiplier-pitfalls/` | published |
| 按量包 vs 包月核算 | commercial_comparison | pricing-level3-longtail | `/pricing/unlimited-time/vs-monthly/` | published |
| 机场测速造假识别 | commercial_comparison | recommend-level3-longtail | `/recommend/ranking/speedtest-conflict-audit/` | published |
| Clash Fallback 自动切换 | informational_how_to | recommend-level3-longtail | `/recommend/stable/fallback-auto-switch/` | published |
| 老牌机场辨别 | informational_analysis | recommend-level3-longtail | `/recommend/veteran/how-to-verify/` | published |
| 换机场怎么迁移配置 | informational_how_to | risk-level3-longtail | `/risk/alternatives/pre-switch-checklist/` | published |
| 怎么看MiaoKo解锁图 | informational_analysis | services-level3-longtail | `/services/streaming-check/miaoko-matrix-guide/` | published |
| TikTok防黑屏步骤 | informational_troubleshooting | services-level3-longtail | `/services/tiktok-connection/anti-blackscreen-steps/` | published |
| v2rayN 测速超时 | informational_troubleshooting | troubleshooting-level3-longtail | `/troubleshooting/node-timeout/v2rayn-real-delay-timeout/` | published |
| 订阅返回空白怎么办 | informational_troubleshooting | troubleshooting-level3-longtail | `/troubleshooting/subscription/empty-200-response/` | published |
| 靠谱免费VPN限制 | commercial_investigation | vpn-level3-longtail | `/vpn/free-vpn/warp-vs-proton-limits/` | published |
| 机场支持FullCone吗 | informational_analysis | vpn-level3-longtail | `/vpn/game-accelerator/udp-fullcone-nat/` | published |
| 手机锁屏VPN断开 | informational_troubleshooting | vpn-level3-longtail | `/vpn/mobile-vpn/lockscreen-disconnect-fix/` | published |
| 光年梯评测 | commercial_investigation | brand-independent-reviews | `/reviews/guangnian/` | published |
| 极连云评测 | commercial_investigation | brand-independent-reviews | `/reviews/jilian/` | published |
| 可信云评测 | commercial_investigation | brand-independent-reviews | `/reviews/kexin/` | published |
| 速界机场评测 | commercial_investigation | brand-independent-reviews | `/reviews/sujie/` | published |
| 宇宙云机场评测 | commercial_investigation | brand-independent-reviews | `/reviews/yuzhou/` | published |
| 安卓VPN后台断线 | informational_troubleshooting | clients-level3-longtail | `/clients/android/chinese-rom-keepalive-and-per-app/` | published |
| URL-Test测速原理 | informational_analysis | network-level3-longtail | `/network/latency-jitter-loss/url-test-vs-browser-speed-gap/` | published |
| VLESS-Reality 直连优势 | informational_analysis | network-level3-longtail | `/network/relay-transit/vless-reality-light-transit-alternative/` | published |
| 年付轻量版适合谁 | commercial_investigation | pricing-level3-longtail | `/pricing/annual/light-annual-vs-high-monthly/` | published |
| 机场优惠码核实 | commercial_comparison | pricing-level3-longtail | `/pricing/coupons/cross-doc-coupon-conflicts/` | published |
| 机场在线IP数计算 | informational_analysis | pricing-level3-longtail | `/pricing/multi-device/wifi-to-hotspot-two-ips/` | published |
| 一分机场套路 | commercial_investigation | pricing-level3-longtail | `/pricing/one-yuan/renewal-price-jump-and-limits/` | published |
| 机场资费差异核查 | commercial_comparison | pricing-level3-longtail | `/pricing/plan-comparison/price-conflict-reconciliation/` | published |
| 永久流量包优惠限制 | informational_analysis | pricing-level3-longtail | `/pricing/unlimited-time/147-permanent-coupon-exclusions/` | published |
| 新手免配置客户端 | informational_how_to | recommend-level3-longtail | `/recommend/easy-to-use/flclash-and-karing-guide/` | published |
| MiaoKo测速局限性 | informational_analysis | recommend-level3-longtail | `/recommend/ranking/same-day-different-time-limitation/` | published |
| 机场资料真伪核对 | commercial_comparison | recommend-level3-longtail | `/recommend/reliable/conflict-audit-methodology/` | published |
| 老牌机场值得买吗 | commercial_comparison | recommend-level3-longtail | `/recommend/veteran/veteran-vs-new-pricing-premium/` | published |
| 流媒体解锁结果不准 | informational_troubleshooting | services-level3-longtail | `/services/streaming-check/browser-vs-cli-mismatch/` | published |
