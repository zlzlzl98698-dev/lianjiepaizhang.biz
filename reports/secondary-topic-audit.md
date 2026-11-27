# 二级专题全站审计与总索引（Secondary Topic Audit & Index）

> 审计时间：2026-11-27 · 框架：Astro v5 Static Output（完整静态 HTML） · 收录二级专题：97 个 Markdown 二级专题页 + 1 个横向对比主库 `/compare/` + 24 个客户端/内核实体页（另有 2 篇已有三级教程 `/clients/clash-verge/windows/` 与 `/clients/clash-verge/common-errors/` 按保护原则不越界重构）。

## 一、十大一级主题与二级专题对应关系汇总

| 一级主题 | 导航路由 | 二级专题页面数 | 专题功能组件装配 | 合并复用说明 |
|---|---|---|---|---|
| 01 机场推荐 | /recommend/ | recommend | BrandComparisonMatrix + TopicClusterMap | 将「01.7 推荐方法」与「2026 推荐总览」合并防意图内耗；覆盖排行/靠谱/稳定/好用/新手/性价比/老牌/多设备/备用/售后/客户端对比共 12 页 |
| 02 价格与套餐 | /pricing/ | pricing | BrandComparisonMatrix + TopicClusterMap | 将「02.3 一分机场」并入 `/pricing/one-yuan/`、「03.4 品牌价格」与 `/pricing/plan-comparison/` 对齐、「03.5 优惠码」与 `/pricing/coupons/` 对齐，共 12 页 |
| 03 机场品牌与对比 | /brands/ & /compare/ | brands | BrandComparisonMatrix + TopicClusterMap | 复用 `/brands/` 32 家数据库（03.1）、升级 `/compare/` 对比枢纽与 6 篇品牌横向对比（含专属端 vs 第三方），共 1 枢纽 + 6 页 |
| 04 VPN 与加速器 | /vpn/ | vpn | ClientCompatibilityMatrix / DiagnosticFlowBox / RiskTimelineChecklist | 将「04.4 安卓 VPN」在 `/vpn/mobile-vpn/` 与 `/clients/android/` 双维承接，共 9 页（覆盖对比/推荐/免费/移动/桌面/游戏/连不上/速度慢） |
| 05 客户端软件 | /clients/ | clients | ClientCompatibilityMatrix + 软件实体强化模板 | 升级 6 个操作系统二级总库（Win/Android/iOS/macOS/Linux/OpenWrt）并强化 24 个客户端与代理内核实体详情页（新增 FAQPage 与三层边界）；保留 2 篇 L3 教程不动 |
| 06 AI 与流媒体 | /services/ | services | BrandComparisonMatrix / DiagnosticFlowBox + TopicClusterMap | 完整覆盖 ChatGPT/Claude/Gemini/AI环境检测/Netflix/YouTube/Disney+/TikTok/Spotify/解锁检测方法共 10 页 |
| 07 线路与节点 | /network/ | network | BrandComparisonMatrix / Network Lab + TopicClusterMap | 将香港/日本/新加坡整合至亚太节点横评（`/network/hk-nodes/`）、美/台/马归入 `/network/us-nodes/`，共 11 页 |
| 08 使用教程 | /guides/ | guides | ClientCompatibilityMatrix / DiagnosticFlowBox + TopicClusterMap | 将「08.1 订阅教程」与「08.4 订阅导入」合并至 `/guides/airport-subscription/`，共 11 页 |
| 09 故障排查 | /troubleshooting/ | troubleshooting | DiagnosticFlowBox 5 步流水线 + TopicClusterMap | 将「09.3 节点连不上」和「09.6 连接成功没网」整合强化，覆盖全节点/部分超时/订阅/DNS/启动崩溃/TUN/系统代理/晚高峰/跨端/额度共 11 页 |
| 10 风险与替代 | /risk/ | risk | RiskTimelineChecklist + BrandComparisonMatrix + TopicClusterMap | 将「10.8 品牌状态查询」并入 `/risk/runaway-risk/`、「03.6 替代品」并入 `/risk/alternatives/`，共 9 页 |

## 二、全站二级专题总索引（全部 97 个 Markdown 二级专题实测清单）

| Spec ID | 所属一级 | 二级专题 URL | 主关键词 | 搜索意图 | 组件类型 | 纯正文汉字 (articleProseCjk) | 渲染总汉字 (totalMainCjk) | Schema 块 |
|---|---|---|---|---|---|---:|---:|---:|
| 01.1 | 机场推荐 | `/recommend/ranking/` | 机场排行 | commercial_comparison | brand_matrix | 3695 | 5868 | 3 |
| 01.2 | 机场推荐 | `/recommend/reliable/` | 靠谱机场 | commercial_investigation | brand_matrix | 2624 | 4700 | 3 |
| 01.3 | 机场推荐 | `/recommend/stable/` | 稳定机场 | commercial_investigation | brand_matrix | 2608 | 4652 | 3 |
| 01.4 | 机场推荐 | `/recommend/easy-to-use/` | 好用的机场 | commercial_investigation | brand_matrix | 2096 | 4030 | 3 |
| 01.5 | 机场推荐 | `/recommend/beginner/` | 新手机场推荐 | commercial_and_howto | brand_matrix | 2229 | 4275 | 3 |
| 01.6 | 机场推荐 | `/recommend/value/` | 性价比机场 | commercial_investigation | brand_matrix | 2261 | 4204 | 3 |
| 01.7 | 机场推荐 | `/recommend/2026/` | 2026 机场推荐 | commercial_investigation | brand_matrix | 2259 | 4181 | 3 |
| 01.8 | 机场推荐 | `/recommend/veteran/` | 老牌机场 | commercial_investigation | brand_matrix | 1748 | 3529 | 3 |
| 01.9 | 机场推荐 | `/recommend/multi-device/` | 多设备机场 | commercial_investigation | brand_matrix | 1970 | 3861 | 3 |
| 01.10 | 机场推荐 | `/recommend/backup/` | 备用机场 | commercial_investigation | brand_matrix | 1808 | 3587 | 3 |
| 01.11 | 机场推荐 | `/recommend/after-sales/` | 售后服务完善的机场 | commercial_investigation | brand_matrix | 1999 | 3773 | 3 |
| 01.12 | 机场推荐 | `/recommend/client-usability/` | 机场客户端易用性 | commercial_comparison | brand_matrix | 1605 | 3378 | 3 |
| 02.1 | 价格与套餐 | `/pricing/cheap/` | 便宜机场 | commercial_investigation | brand_matrix | 2062 | 3906 | 3 |
| 02.2 | 价格与套餐 | `/pricing/one-yuan/` | 一元机场 | commercial_investigation | brand_matrix | 2259 | 4212 | 3 |
| 02.4 | 价格与套餐 | `/pricing/monthly/` | 月付机场 | commercial_investigation | brand_matrix | 2223 | 4061 | 3 |
| 02.5 | 价格与套餐 | `/pricing/unlimited-time/` | 不限时机场 | commercial_investigation | brand_matrix | 2059 | 3956 | 3 |
| 02.6 | 价格与套餐 | `/pricing/value-plans/` | 性价比机场套餐 | commercial_comparison | brand_matrix | 1920 | 3781 | 3 |
| 02.7 | 价格与套餐 | `/pricing/annual/` | 年付机场 | commercial_investigation | brand_matrix | 1809 | 3557 | 3 |
| 02.8 | 价格与套餐 | `/pricing/high-traffic/` | 大流量机场 | commercial_investigation | brand_matrix | 1600 | 3418 | 3 |
| 02.9 | 价格与套餐 | `/pricing/multi-device/` | 多设备机场套餐 | commercial_investigation | brand_matrix | 1968 | 3786 | 3 |
| 02.10 | 价格与套餐 | `/pricing/multiplier-explained/` | 机场套餐倍率 | informational_calculation | brand_matrix | 1947 | 3793 | 3 |
| 02.11 | 价格与套餐 | `/pricing/coupons/` | 机场优惠码 | commercial_transactional | brand_matrix | 1896 | 3710 | 3 |
| 02.12 | 价格与套餐 | `/pricing/plan-comparison/` | 机场套餐价格对比 | commercial_comparison | brand_matrix | 1791 | 3635 | 3 |
| 02.13 | 价格与套餐 | `/pricing/refund-rules/` | 机场退款规则 | commercial_investigation | brand_matrix | 1862 | 3643 | 3 |
| 03.2A | 机场品牌对比 | `/compare/guangsu-vs-feimao/` | 光速云对比飞猫云 | commercial_comparison | brand_matrix | 1839 | 3654 | 3 |
| 03.2B | 机场品牌对比 | `/compare/guangsu-vs-muguang/` | 光速云对比暮光加速 | commercial_comparison | brand_matrix | 1336 | 2600 | 3 |
| 03.2C | 机场品牌对比 | `/compare/guangsu-vs-xingdaomeng/` | 光速云对比星岛梦 | commercial_comparison | brand_matrix | 1370 | 3030 | 3 |
| 03.2D | 机场品牌对比 | `/compare/guangsu-vs-weifeng/` | 光速云对比微风网络 | commercial_comparison | brand_matrix | 1424 | 3118 | 3 |
| 03.2E | 机场品牌对比 | `/compare/guangsu-vs-xiaoming/` | 光速云对比小明Cloud | commercial_comparison | brand_matrix | 1552 | 3218 | 3 |
| 03.2F | 机场品牌对比 | `/compare/exclusive-client-vs-third-party/` | 自研客户端vs第三方订阅 | commercial_comparison | brand_matrix | 1657 | 3460 | 3 |
| 04.1 | VPN 与加速器 | `/vpn/vpn-recommend/` | VPN 推荐 | commercial_investigation | client_matrix | 1824 | 3550 | 3 |
| 04.2 | VPN 与加速器 | `/vpn/free-vpn/` | 免费 VPN | informational_risk | risk_checklist | 2145 | 3330 | 3 |
| 04.3 | VPN 与加速器 | `/vpn/mobile-vpn/` | 手机 VPN | informational_and_commercial | client_matrix | 1836 | 3286 | 3 |
| 04.5 | VPN 与加速器 | `/vpn/windows-vpn/` | Windows VPN | informational_and_howto | client_matrix | 1833 | 3352 | 3 |
| 04.6 | VPN 与加速器 | `/vpn/vpn-comparison/` | VPN 评测 | commercial_comparison | client_matrix | 1700 | 3246 | 3 |
| 04.7 | VPN 与加速器 | `/vpn/game-accelerator/` | 游戏加速器 | informational_and_commercial | client_matrix | 2092 | 3211 | 3 |
| 04.8 | VPN 与加速器 | `/vpn/vpn-vs-proxy/` | VPN 和代理的区别 | informational_definition | client_matrix | 1964 | 3075 | 3 |
| 04.9 | VPN 与加速器 | `/vpn/vpn-connection-failed/` | VPN 连接失败 | informational_troubleshooting | diagnostic_flow | 2026 | 3133 | 3 |
| 04.10 | VPN 与加速器 | `/vpn/vpn-slow/` | VPN 速度慢 | informational_troubleshooting | diagnostic_flow | 1805 | 2937 | 3 |
| 05.8A | 客户端软件 | `/clients/windows/` | Windows 代理客户端 | informational_and_software | client_matrix | 1526 | 3002 | 3 |
| 05.8B | 客户端软件 | `/clients/android/` | 安卓代理客户端 | informational_and_software | client_matrix | 1565 | 2920 | 3 |
| 05.8C | 客户端软件 | `/clients/ios/` | iOS 代理软件 | informational_and_software | client_matrix | 1846 | 3353 | 3 |
| 05.8D | 客户端软件 | `/clients/macos/` | macOS 代理软件 | informational_and_software | client_matrix | 1432 | 3035 | 3 |
| 05.8E | 客户端软件 | `/clients/linux/` | Linux 代理客户端 | informational_and_software | client_matrix | 1413 | 2812 | 3 |
| 05.8F | 客户端软件 | `/clients/openwrt/` | OpenWrt 代理插件 | informational_and_software | client_matrix | 1846 | 3139 | 3 |
| 06.1 | AI 与流媒体 | `/services/chatgpt/` | ChatGPT 机场 | informational_and_commercial | brand_matrix | 1964 | 3708 | 3 |
| 06.2 | AI 与流媒体 | `/services/claude/` | Claude 机场 | informational_and_commercial | brand_matrix | 1854 | 3576 | 3 |
| 06.3 | AI 与流媒体 | `/services/gemini/` | Gemini 机场 | informational_and_commercial | brand_matrix | 1928 | 3672 | 3 |
| 06.4 | AI 与流媒体 | `/services/ai-env-check/` | AI 工具无法访问 | informational_troubleshooting | diagnostic_flow | 1971 | 3127 | 3 |
| 06.5 | AI 与流媒体 | `/services/netflix-unlock/` | Netflix 解锁 | informational_and_commercial | brand_matrix | 1905 | 3621 | 3 |
| 06.6 | AI 与流媒体 | `/services/youtube-buffering/` | YouTube 加速 | informational_troubleshooting | diagnostic_flow | 1787 | 2713 | 3 |
| 06.7A | AI 与流媒体 | `/services/disney-plus/` | Disney+ 解锁 | informational_troubleshooting | brand_matrix | 1517 | 3196 | 3 |
| 06.7B | AI 与流媒体 | `/services/tiktok-connection/` | TikTok 网络连接 | informational_troubleshooting | brand_matrix | 1697 | 3438 | 3 |
| 06.7C | AI 与流媒体 | `/services/spotify-connection/` | Spotify 连接问题 | informational_troubleshooting | brand_matrix | 1492 | 3174 | 3 |
| 06.8 | AI 与流媒体 | `/services/streaming-check/` | 流媒体解锁测试 | informational_methodology | brand_matrix | 2008 | 3817 | 3 |
| 07.1 | 线路与节点 | `/network/iepl/` | IEPL | informational_technical | brand_matrix | 2028 | 3792 | 3 |
| 07.2 | 线路与节点 | `/network/iplc/` | IPLC | informational_technical | brand_matrix | 1638 | 3340 | 3 |
| 07.3B | 线路与节点 | `/network/bgp/` | BGP 网络 | informational_technical | brand_matrix | 1871 | 3234 | 3 |
| 07.3C | 线路与节点 | `/network/relay-transit/` | 网络中转 | informational_technical | brand_matrix | 1806 | 3211 | 3 |
| 07.3 | 线路与节点 | `/network/hk-nodes/` | 香港节点 | informational_technical | brand_matrix | 1486 | 3231 | 3 |
| 07.5B | 线路与节点 | `/network/us-nodes/` | 美国节点 | informational_technical | brand_matrix | 1793 | 3568 | 3 |
| 07.5C | 线路与节点 | `/network/native-ip/` | 原生 IP | informational_technical | network_lab | 2061 | 2740 | 3 |
| 07.7 | 线路与节点 | `/network/node-multiplier/` | 节点倍率 | informational_calculation | network_lab | 1336 | 2031 | 3 |
| 07.6 | 线路与节点 | `/network/latency-jitter-loss/` | 低延迟节点 | informational_technical | network_lab | 1327 | 2056 | 3 |
| 07.8 | 线路与节点 | `/network/evening-peak/` | 机场测速 | informational_methodology | network_lab | 1661 | 2394 | 3 |
| 07.9 | 线路与节点 | `/network/dns-principle/` | DNS 解析原理 | informational_technical | network_lab | 1895 | 2597 | 3 |
| 08.1 | 使用教程 | `/guides/airport-subscription/` | 机场订阅教程 | informational_howto | client_matrix | 2200 | 2664 | 3 |
| 08.3 | 使用教程 | `/guides/client-install/` | 客户端安装教程 | informational_howto | client_matrix | 1360 | 1780 | 3 |
| 08.2 | 使用教程 | `/guides/clash-config/` | Clash 配置教程 | informational_howto | client_matrix | 1246 | 1664 | 3 |
| 08.2B | 使用教程 | `/guides/shadowrocket-guide/` | Shadowrocket 使用教程 | informational_howto | client_matrix | 1410 | 1851 | 3 |
| 08.2C | 使用教程 | `/guides/v2rayn-guide/` | v2rayN 教程 | informational_howto | client_matrix | 1310 | 1680 | 3 |
| 08.5 | 使用教程 | `/guides/routing-rules/` | Clash 分流规则 | informational_howto | network_lab | 1531 | 2042 | 3 |
| 08.6 | 使用教程 | `/guides/tun-mode/` | TUN 模式 | informational_howto | client_matrix | 1589 | 2099 | 3 |
| 08.7 | 使用教程 | `/guides/dns-config/` | Clash DNS 配置 | informational_howto | network_lab | 1056 | 1600 | 3 |
| 08.7B | 使用教程 | `/guides/system-proxy/` | 系统代理设置 | informational_howto | diagnostic_flow | 1127 | 1538 | 3 |
| 08.8 | 使用教程 | `/guides/multi-device/` | 机场多设备使用 | informational_howto | client_matrix | 1212 | 1646 | 3 |
| 08.9 | 使用教程 | `/guides/subscription-backup/` | 配置文件备份 | informational_howto | client_matrix | 1646 | 2139 | 3 |
| 09.1 | 故障排查 | `/troubleshooting/node-timeout/all-nodes-timeout/` | 节点全部超时 | informational_troubleshooting | diagnostic_flow | 2183 | 2785 | 3 |
| 09.1B | 故障排查 | `/troubleshooting/node-timeout/partial-timeout/` | 部分节点超时 | informational_troubleshooting | diagnostic_flow | 1629 | 2030 | 3 |
| 09.2 | 故障排查 | `/troubleshooting/subscription/update-failed/` | 订阅更新失败 | informational_troubleshooting | diagnostic_flow | 1693 | 2093 | 3 |
| 09.6 | 故障排查 | `/troubleshooting/connected-no-internet/` | 连接成功但无法访问网络 | informational_troubleshooting | diagnostic_flow | 1745 | 2160 | 3 |
| 09.4 | 故障排查 | `/troubleshooting/dns/resolution-failure/` | DNS 解析错误 | informational_troubleshooting | diagnostic_flow | 1305 | 1785 | 3 |
| 09.5 | 故障排查 | `/troubleshooting/client-crash-launch/` | 客户端无法启动 | informational_troubleshooting | diagnostic_flow | 1580 | 1985 | 3 |
| 09.6B | 故障排查 | `/troubleshooting/tun-mode-failure/` | TUN 模式异常 | informational_troubleshooting | diagnostic_flow | 1186 | 1665 | 3 |
| 09.8 | 故障排查 | `/troubleshooting/system-proxy-conflict/` | 系统代理冲突 | informational_troubleshooting | diagnostic_flow | 1248 | 1711 | 3 |
| 09.7 | 故障排查 | `/troubleshooting/slow-speed-evening-peak/` | 机场速度慢 | informational_troubleshooting | diagnostic_flow | 1595 | 1999 | 3 |
| 09.7B | 故障排查 | `/troubleshooting/mobile-works-pc-fails/` | 手机能连电脑不能连 | informational_troubleshooting | diagnostic_flow | 1800 | 2240 | 3 |
| 09.9 | 故障排查 | `/troubleshooting/quota-exhausted-expired/` | 机场流量耗尽 | informational_troubleshooting | diagnostic_flow | 1369 | 1760 | 3 |
| 10.1 | 风险与替代 | `/risk/runaway-risk/` | 机场跑路 | informational_risk | risk_checklist | 1873 | 3002 | 3 |
| 10.2 | 风险与替代 | `/risk/avoid-pitfalls/` | 机场避坑 | informational_and_commercial | risk_checklist | 1634 | 2712 | 3 |
| 10.6 | 风险与替代 | `/risk/shutdown/` | 机场停运 | informational_risk | risk_checklist | 1496 | 2606 | 3 |
| 10.3 | 风险与替代 | `/risk/alternatives/` | 机场替代 | commercial_investigation | brand_matrix | 1654 | 3357 | 3 |
| 10.5A | 风险与替代 | `/risk/annual-plan-risk/` | 年付套餐风险 | informational_risk | risk_checklist | 1577 | 2696 | 3 |
| 10.5B | 风险与替代 | `/risk/free-node-risk/` | 免费节点风险 | informational_risk | risk_checklist | 1698 | 2838 | 3 |
| 10.5C | 风险与替代 | `/risk/client-download-security/` | 客户端下载安全 | informational_security | risk_checklist | 1452 | 2533 | 3 |
| 10.5/10.7 | 风险与替代 | `/risk/subscription-leak/` | 机场安全吗 | informational_security | risk_checklist | 1924 | 3066 | 3 |
| 10.4 | 风险与替代 | `/risk/refund-issues/` | 机场退款 | informational_and_support | risk_checklist | 1613 | 2742 | 3 |

### 补充索引：对比主枢纽 & 24 个客户端/内核实体页面（均已完成模板与 FAQPage 升级）

| 类型 | URL | 名称 | 渲染总汉字 (totalMainCjk) | Schema 块 |
|---|---|---|---:|---:|
| 对比主枢纽 | `/compare/` | 服务商横向对比实验室 | 1678 | 2 |
| 客户端软件 | `/clients/clash-verge/` | Clash Verge Rev | 980 | 3 |
| 代理内核 | `/clients/mihomo/` | Mihomo (原 Clash.Meta) | 1018 | 3 |
| 客户端软件 | `/clients/v2rayn/` | v2rayN | 1009 | 3 |
| 客户端软件 | `/clients/v2rayng/` | v2rayNG | 1008 | 3 |
| 客户端软件 | `/clients/shadowrocket/` | Shadowrocket（小火箭） | 1161 | 3 |
| 代理内核与官方客户端家族 | `/clients/sing-box/` | sing-box（含 SFA / SFI / SFM） | 1042 | 3 |
| 客户端软件 | `/clients/flclash/` | FlClash | 950 | 3 |
| 客户端软件 | `/clients/hiddify/` | Hiddify | 995 | 3 |
| 客户端软件 | `/clients/karing/` | Karing | 993 | 3 |
| 客户端软件 | `/clients/clash-nyanpasu/` | Clash Nyanpasu | 947 | 3 |
| 客户端软件 | `/clients/clash-mi/` | Clash Mi | 974 | 3 |
| 客户端软件 | `/clients/stash/` | Stash | 971 | 3 |
| 客户端软件 | `/clients/quantumult-x/` | Quantumult X（圈 X） | 1027 | 3 |
| 客户端软件 | `/clients/surge/` | Surge（Surge 5 / Surge Mac） | 1035 | 3 |
| 客户端软件 | `/clients/clash-meta-android/` | Clash Meta for Android | 927 | 3 |
| 客户端软件 | `/clients/nekobox/` | NekoBox for Android | 963 | 3 |
| 客户端软件 | `/clients/mihomo-party/` | Mihomo Party | 972 | 3 |
| 客户端软件 | `/clients/v2raya/` | v2rayA | 939 | 3 |
| 软路由客户端插件 | `/clients/openclash/` | OpenClash | 995 | 3 |
| 软路由客户端插件 | `/clients/passwall2/` | PassWall2 | 958 | 3 |
| 软路由客户端插件 | `/clients/nikki/` | Nikki | 948 | 3 |
| 软路由客户端插件 | `/clients/homeproxy/` | HomeProxy | 919 | 3 |
| 客户端软件 | `/clients/streisand/` | Streisand | 967 | 3 |
| 轻量级历史客户端 | `/clients/potatso/` | Potatso / OneClick | 942 | 3 |
