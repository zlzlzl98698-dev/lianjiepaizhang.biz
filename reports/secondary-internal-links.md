# 二级专题内部链接体系验证报告（Secondary Internal Links）

> 全站经 `node scripts/audit-internal-links.mjs` 扫描全部 **175 个静态 HTML 页面**，**死链/空链接数量：0**。

## 二级专题标准内链网络结构

1. **向上溯源（Upward）**：面包屑（Breadcrumb） + 顶部「上级专题」标签返回对应一级枢纽（`/recommend/` 等）。
2. **水平协同（Sibling Cross-Links）**：每个二级页面右侧栏「下一步排查与关联阅读」及文末 `TopicClusterMap` 卡片精确关联 2–3 个上下游相关二级专题（例：`/recommend/stable/` → `/network/iepl/`；`/troubleshooting/node-timeout/all-nodes-timeout/` → `/risk/runaway-risk/`）。
3. **向下承接（Downward）**：直接关联已发布教程及实体页（`/clients/*`、`/brands/*`、`/clients/clash-verge/*`），以及合规商业入口（集中来自 `affiliate-links.ts` 并全量附带 `rel="nofollow sponsored noopener"`）。

## 各二级专题具体上下游内链对照（抽样全量列表）

| 来源二级 URL | 本页独立内部链接数 | 上级主题 | 关键横向延伸去向及用途 |
|---|---:|---|---|
| `/recommend/ranking/` | 31 | `/recommend/` | `/recommend/stable/`（侧重 IEPL/IPLC 专线、丢包与晚高峰...）；`/recommend/reliable/`（看长期运营年限、退款规则与冲突透明度...）；`/pricing/plan-comparison/`（剥离营销包装，核算真实每 GB 单价...） |
| `/recommend/reliable/` | 26 | `/recommend/` | `/risk/avoid-pitfalls/`（识别夸大宣传、不可退款陷阱与专属端锁定...）；`/recommend/after-sales/`（核查工单、在线客服与文档完整度...）；`/recommend/stable/`（面向办公与开发的低丢包候选清单...） |
| `/recommend/stable/` | 26 | `/recommend/` | `/network/hk-nodes/`（亚太主力低延迟落地表现与同区数量要求...）；`/recommend/backup/`（通过不限时流量包建立零断流容灾备份...）；`/brands/guangsu/`（查看 62-70 节点及 2026-08-1...） |
| `/recommend/easy-to-use/` | 32 | `/recommend/` | `/recommend/beginner/`（首次购买防踩坑步骤与月付试用路径...）；`/recommend/client-usability/`（覆盖 32 家品牌客户端开放度标注...）；`/guides/client-install/`（规避搜索假冒木马下载站...） |
| `/recommend/beginner/` | 30 | `/recommend/` | `/recommend/easy-to-use/`（挑选带小白客户端或一键导入的品牌...）；`/pricing/coupons/`（下单前核实可用新人优惠码（如 AMM）...）；`/guides/airport-subscription/`（从复制链接到网页验证的四步指引...） |
| `/recommend/value/` | 23 | `/recommend/` | `/recommend/2026/`（回到综合场景决策矩阵...）；`/compare/guangsu-vs-xiaoming/`（对比主流 IEPL 专线与极低单价方案的资料...）；`/pricing/multiplier-explained/`（防止高倍率落地消耗虚高流量...） |
| `/recommend/2026/` | 31 | `/recommend/` | `/recommend/stable/`（重点筛选 IEPL/IPLC 与多节点冗余品...）；`/services/ai-env-check/`（选节点前核查 OpenAI/Claude/G...）；`/brands/guangsu/`（查看 2020 年运营品牌的多批实测与套餐细...） |
| `/recommend/veteran/` | 21 | `/recommend/` | `/recommend/reliable/`（核对年份之外的透明证据与退款底线...）；`/risk/shutdown/`（查看历史收录品牌验证机制...） |
| `/recommend/multi-device/` | 21 | `/recommend/` | `/pricing/high-traffic/`（多设备并发必须匹配足够月流量池...）；`/guides/multi-device/`（配置备份与防订阅泄露指南...） |
| `/recommend/backup/` | 24 | `/recommend/` | `/pricing/unlimited-time/`（对比一次性流量价格、有效期与清零条款...）；`/risk/alternatives/`（当主力品牌出现服务异常时无缝切换...） |
| `/recommend/after-sales/` | 18 | `/recommend/` | `/recommend/reliable/`（售后仅是靠谱度一环，需结合运行年份与透明度...）；`/diagnostics/`（联系客服前 80% 客户端配置错误可自行秒修...） |
| `/recommend/client-usability/` | 29 | `/recommend/` | `/recommend/easy-to-use/`（选定软件形式后筛选具体品牌...）；`/risk/client-download-security/`（防假官网下载木马客户端...） |
| `/pricing/cheap/` | 22 | `/pricing/` | `/pricing/monthly/`（单次实付最低且随时可退订切换...）；`/risk/annual-plan-risk/`（防止图便宜一次性锁死全年资金...）；`/compare/guangsu-vs-xiaoming/`（对比 IEPL 常规价与 ¥5/月超大流量档...） |
| `/pricing/one-yuan/` | 21 | `/pricing/` | `/risk/free-node-risk/`（白嫖和超低价公共池常见的流量嗅探与污染风险...）；`/pricing/cheap/`（按真实人民币门槛从低到高比对...）；`/risk/avoid-pitfalls/`（识破“不限速不限流量永久1元”违背物理成本的...） |
| `/pricing/monthly/` | 22 | `/pricing/` | `/pricing/annual/`（何时值得考虑季付/年付降低月均支出...）；`/risk/annual-plan-risk/`（超过 1 个月预付周期前的风险核对...）；`/pricing/unlimited-time/`（低频用户比连续月付更省钱的选项...） |
| `/pricing/unlimited-time/` | 21 | `/pricing/` | `/recommend/backup/`（将不限时流量包设为 Clash 第二防线...）；`/guides/routing-rules/`（避免百度网盘/微信/更新流量走代理消耗额度...） |
| `/pricing/value-plans/` | 19 | `/pricing/` | `/recommend/value/`（结合稳定性、售后与客户端开放度综合选品牌...）；`/pricing/coupons/`（叠加可用折扣降低长期续费单价...） |
| `/pricing/annual/` | 19 | `/pricing/` | `/risk/annual-plan-risk/`（评估资金敞口与老牌运营历史...）；`/pricing/monthly/`（首次试用应优先短周期支付...） |
| `/pricing/high-traffic/` | 21 | `/pricing/` | `/pricing/multiplier-explained/`（大流量档位若遇高倍率冷门落地同样快速见底...）；`/troubleshooting/quota-exhausted-expired/`（排查客户端后台异常跑量...） |
| `/pricing/multi-device/` | 19 | `/pricing/` | `/recommend/multi-device/`（按“不限设备”标注筛选品牌...）；`/risk/subscription-leak/`（避免订阅在公共场合外泄触发滥用锁号...） |
| `/pricing/multiplier-explained/` | 21 | `/pricing/` | `/network/node-multiplier/`（从服务器带宽采购角度理解为何存在多倍扣费...）；`/pricing/value-plans/`（按折算后实际单价对比品牌...） |
| `/pricing/coupons/` | 19 | `/pricing/` | `/pricing/plan-comparison/`（先看原价与周期折算，再叠加优惠码...）；`/pricing/refund-rules/`（使用优惠码下单是否影响退换条件...） |
| `/pricing/plan-comparison/` | 19 | `/pricing/` | `/brands/`（点击任意品牌查看全档位完整价目表...）；`/pricing/value-plans/`（剔除低性价比档位聚焦主力区间...） |
| `/pricing/refund-rules/` | 21 | `/pricing/` | `/risk/refund-issues/`（购买后遇到服务异常时的实际处理建议...）；`/pricing/monthly/`（买前控制风险比买后申请退款有效十倍...） |
| `/compare/guangsu-vs-feimao/` | 18 | `/compare/` | `/compare/guangsu-vs-xingdaomeng/`（同属带测速图支持第三方订阅品牌对比...）；`/compare/`（查看全部 6 组核心对照报告...） |
| `/compare/guangsu-vs-muguang/` | 12 | `/compare/` | `/recommend/reliable/`（如何看待无实测图片品牌的采信边界...）；`/network/bgp/`（了解暮光加速标注的 BGP 架构特征...） |
| `/compare/guangsu-vs-xingdaomeng/` | 19 | `/compare/` | `/pricing/unlimited-time/`（两家均提供一次性不限时档位...）；`/pricing/coupons/`（对比折扣条件与排除规则...） |
| `/compare/guangsu-vs-weifeng/` | 17 | `/compare/` | `/pricing/plan-comparison/`（横向比对实际入门成本...）；`/risk/avoid-pitfalls/`（遇到跨文档价格冲突如何向官方结算页二次核对...） |
| `/compare/guangsu-vs-xiaoming/` | 20 | `/compare/` | `/pricing/cheap/`（评估 ¥5–¥16 低单价档位的真实限速风险...）；`/risk/runaway-risk/`（低价超售服务商常见的晚高峰卡顿与持续性判断...） |
| `/compare/exclusive-client-vs-third-party/` | 23 | `/compare/` | `/recommend/client-usability/`（看 32 家品牌各自支持哪种软件模式...）；`/risk/client-download-security/`（验证官方安装包与防假冒站...） |
| `/vpn/vpn-recommend/` | 23 | `/vpn/` | `/vpn/vpn-vs-proxy/`（OSI 网络层差异与伪装传输对比...）；`/recommend/2026/`（适合高并发与高频规则分流的替代方案...）；`/vpn/free-vpn/`（揭示免费 VPN 常见的日志记录与带宽限制...） |
| `/vpn/free-vpn/` | 11 | `/vpn/` | `/risk/free-node-risk/`（进一步核查订阅泄露和住宅代理劫持隐患...）；`/pricing/monthly/`（以可控小额月付换取独享账户与加密通道...） |
| `/vpn/mobile-vpn/` | 19 | `/vpn/` | `/clients/android/`（直接对比所有活跃安卓开源前端...）；`/clients/ios/`（Shadowrocket、Stash、Kar...） |
| `/vpn/windows-vpn/` | 24 | `/vpn/` | `/guides/tun-mode/`（让终端命令行与桌面客户端共享统一出站...）；`/troubleshooting/system-proxy-conflict/`（解决退出软件后浏览器无网络故障...） |
| `/vpn/vpn-comparison/` | 25 | `/vpn/` | `/network/iepl/`（了解商业代理服务跨国骨干速率的来源...）；`/vpn/vpn-recommend/`（确定自己究竟该用传统 VPN 还是规则代理...） |
| `/vpn/game-accelerator/` | 12 | `/vpn/` | `/network/latency-jitter-loss/`（游戏真正怕的不是高 20ms Ping 而是...）；`/troubleshooting/tun-mode-failure/`（开启 TUN 驱动与游戏加速器同时运行时的路...） |
| `/vpn/vpn-vs-proxy/` | 15 | `/vpn/` | `/vpn/vpn-comparison/`（将技术差异落到具体桌面/移动客户端选型...）；`/clients/mihomo/`（查看支持双栈 TUN 的现代代理核心...） |
| `/vpn/vpn-connection-failed/` | 13 | `/vpn/` | `/vpn/vpn-slow/`（连上后龟速或频繁卡死排查...）；`/diagnostics/`（30 秒定位阻断点...） |
| `/vpn/vpn-slow/` | 11 | `/vpn/` | `/vpn/vpn-connection-failed/`（彻底断开或握手不过的诊断方法...）；`/network/iepl/`（从物理链路根源避免公网跨境拥塞...） |
| `/clients/windows/` | 23 | `/clients/` | `/clients/clash-verge/`（查看完整协议、内核参数与常见问题索引...）；`/troubleshooting/client-crash-launch/`（处理 WebView2 缺失、端口占用与杀毒...） |
| `/clients/android/` | 17 | `/clients/` | `/clients/v2rayng/`（获取官方 GitHub 仓库与常见报错清单...）；`/clients/flclash/`（多端界面统一的 Flutter 新秀方案...） |
| `/clients/ios/` | 18 | `/clients/` | `/clients/shadowrocket/`（查看支持协议、常见问题与升级建议...）；`/clients/stash/`（适合深度规则复写与策略调试的高阶方案...） |
| `/clients/macos/` | 21 | `/clients/` | `/guides/client-install/`（掌握四大系统安全验证与安装包校验方法...）；`/guides/tun-mode/`（解决 macOS 终端 Terminal 无...） |
| `/clients/linux/` | 16 | `/clients/` | `/clients/sing-box/`（Linux 服务守护与统一配置结构首选核心之...）；`/clients/mihomo/`（命令行服务部署与 RESTful API 控...） |
| `/clients/openwrt/` | 14 | `/clients/` | `/guides/dns-config/`（软路由下 DNS 环回与广告插件（AdGua...）；`/recommend/multi-device/`（确保机场套餐支持路由集中转发模式...） |
| `/services/chatgpt/` | 19 | `/services/` | `/services/claude/`（对比 Anthropic 比 OpenAI ...）；`/network/native-ip/`（理解为什么机房共享 IP 容易触发人机验证与...） |
| `/services/claude/` | 22 | `/services/` | `/services/gemini/`（三大主力 AI 对落地国家/IP 的不同要求...）；`/network/native-ip/`（看懂 ASN 类型对 AI 风控的决定性影响...） |
| `/services/gemini/` | 18 | `/services/` | `/services/ai-env-check/`（系统排查节点、DNS、系统代理与账号关联区...）；`/troubleshooting/dns/resolution-failure/`（避免 Google 域名仍由国内 DNS 抢...） |
| `/services/ai-env-check/` | 14 | `/services/` | `/services/streaming-check/`（进一步核验节点解锁工具原理与局限性...）；`/troubleshooting/connected-no-internet/`（若是全站打不开而非单一 AI，转此排障流程...） |
| `/services/netflix-unlock/` | 19 | `/services/` | `/services/disney-plus/`（跨区版权与账号付费地区校验差异...）；`/services/youtube-buffering/`（4K/8K 播放器带宽要求高于文字 AI...） |
| `/services/youtube-buffering/` | 10 | `/services/` | `/network/evening-peak/`（单线程带宽对高码率视频加载的关键作用...）；`/services/netflix-unlock/`（结合流媒体多平台选择合适落地地区...） |
| `/services/disney-plus/` | 20 | `/services/` | `/services/tiktok-connection/`（同属对多端环境与 DNS/SIM 敏感的平台...）；`/services/netflix-unlock/`（同步排查主流影视订阅共用地区...） |
| `/services/tiktok-connection/` | 20 | `/services/` | `/network/native-ip/`（区分日常刷视频与跨境电商运营的 IP 需求等...）；`/services/spotify-connection/`（另一个对账户注册地与 14 天 IP 校验严...） |
| `/services/spotify-connection/` | 19 | `/services/` | `/guides/routing-rules/`（让日常听歌与区域切换互不冲突...）；`/services/netflix-unlock/`（同属账号与节点区域强绑定的订阅服务...） |
| `/services/streaming-check/` | 21 | `/services/` | `/services/ai-env-check/`（排查除节点之外的本地代理与浏览器隐患...）；`/brands/guangsu/`（查看完整真图作为读图参照样本...） |
| `/network/iepl/` | 20 | `/network/` | `/network/iplc/`（深入比较专线标准与常规运营商隧道差异...）；`/recommend/stable/`（直达数据库内标注 IEPL/IPLC 的候选...） |
| `/network/iplc/` | 21 | `/network/` | `/network/iepl/`（对比 Ethernet 封装型专线的进化差异...）；`/network/bgp/`（专线入口前的三网接入调度怎么配合工作...） |
| `/network/bgp/` | 13 | `/network/` | `/network/relay-transit/`（单线入口中转 vs BGP 多线入口对比...）；`/troubleshooting/mobile-works-pc-fails/`（常见跨运营商出口兼容排障...） |
| `/network/relay-transit/` | 15 | `/network/` | `/network/iepl/`（从公网隧道进一步升级到物理私网内线...）；`/network/hk-nodes/`（看不同地区落地机距离对多跳转发的影响...） |
| `/network/hk-nodes/` | 19 | `/network/` | `/network/latency-jitter-loss/`（避免误将高延迟低丢包与假低 Ping 混淆...）；`/services/youtube-buffering/`（辨识部分新加坡/台湾节点出现的 CN 送中现...） |
| `/network/us-nodes/` | 21 | `/network/` | `/network/hk-nodes/`（对比亚太近距极速节点定位差异...）；`/network/native-ip/`（跨区业务更关心 IP 归属洁净度而非仅看 R...） |
| `/network/native-ip/` | 9 | `/network/` | `/services/streaming-check/`（结合实测解锁图看懂真解锁结果...）；`/services/claude/`（实操高敏感服务的节点筛选...） |
| `/network/node-multiplier/` | 7 | `/network/` | `/pricing/multiplier-explained/`（直接对比各大品牌的扣费规则与资费公式...）；`/troubleshooting/quota-exhausted-expired/`（排查异常高扣费来源...） |
| `/network/latency-jitter-loss/` | 8 | `/network/` | `/network/evening-peak/`（补充理解低延迟之外的持续带宽指标...）；`/vpn/game-accelerator/`（低抖动对实时联机交互的意义...） |
| `/network/evening-peak/` | 10 | `/network/` | `/recommend/stable/`（选择晚高峰抗压冗余度更高的专线服务商...）；`/services/youtube-buffering/`（将单线程带宽映射到实际高码率视频体验...） |
| `/network/dns-principle/` | 8 | `/network/` | `/guides/dns-config/`（直接复制可验证的安全 DNS 配置块...）；`/troubleshooting/connected-no-internet/`（多数“连上无网”正是 DNS 环节失灵所致...） |
| `/guides/airport-subscription/` | 8 | `/guides/` | `/guides/client-install/`（先装对安全正版软件再导入订阅...）；`/guides/subscription-backup/`（避免订阅官网域名临时切换后失联...） |
| `/guides/client-install/` | 8 | `/guides/` | `/risk/client-download-security/`（防范搜索引擎伪造官网投放窃密木马...）；`/guides/airport-subscription/`（装好客户端后的下一步配置流程...） |
| `/guides/clash-config/` | 9 | `/guides/` | `/guides/dns-config/`（进阶修正内网冲突与防泄露...）；`/clients/mihomo/`（深入查看新版本内置规则库特性...） |
| `/guides/shadowrocket-guide/` | 9 | `/guides/` | `/guides/airport-subscription/`（核实订阅导入与自动更新间隔推荐设置...）；`/troubleshooting/mobile-works-pc-fails/`（排查网络环境变化导致的连接异常...） |
| `/guides/v2rayn-guide/` | 9 | `/guides/` | `/clients/sing-box/`（了解 v2rayN TUN 模式默认调用的 ...）；`/troubleshooting/client-crash-launch/`（处理 Missing .NET 8 Runt...） |
| `/guides/routing-rules/` | 8 | `/guides/` | `/guides/clash-config/`（利用覆写脚本稳定扩展而不会被订阅覆盖...）；`/guides/dns-config/`（分流的第一步其实是准确的域名与 DNS 决策...） |
| `/guides/tun-mode/` | 8 | `/guides/` | `/troubleshooting/tun-mode-failure/`（开启 TUN 后整个电脑或特定软件断网修复...）；`/vpn/vpn-vs-proxy/`（理解 TUN 如何让代理软件实现网络层全接管...） |
| `/guides/dns-config/` | 9 | `/guides/` | `/network/dns-principle/`（从机制底层彻底理解 Fake-IP 为何能降...）；`/troubleshooting/dns/resolution-failure/`（针对 ERR_NAME_NOT_RESOLV...） |
| `/guides/system-proxy/` | 8 | `/guides/` | `/troubleshooting/system-proxy-conflict/`（强退或蓝屏后遗留代理地址的一键清理步骤...）；`/troubleshooting/connected-no-internet/`（端口没对齐是最常见隐因之一...） |
| `/guides/multi-device/` | 19 | `/guides/` | `/recommend/multi-device/`（确认你的服务商是否允许不限设备或软路由集中拨...）；`/risk/subscription-leak/`（切忌用公共在线订阅转换或公开 Git 仓库存...） |
| `/guides/subscription-backup/` | 8 | `/guides/` | `/troubleshooting/subscription/update-failed/`（面板维护或入口切换时的正确更新姿势...）；`/recommend/backup/`（真正可靠的备份是另一套独立线路订阅...） |
| `/troubleshooting/node-timeout/all-nodes-timeout/` | 11 | `/troubleshooting/` | `/troubleshooting/node-timeout/partial-timeout/`（只有部分地区红字、其余能用的处理策略...）；`/risk/runaway-risk/`（双网络全超时且官网失联时的应急判定...） |
| `/troubleshooting/node-timeout/partial-timeout/` | 9 | `/troubleshooting/` | `/troubleshooting/node-timeout/all-nodes-timeout/`（若列表一个不剩全红，立即切至全节点排障流...）；`/network/latency-jitter-loss/`（别只盯着单一毫秒数挑选节点...） |
| `/troubleshooting/subscription/update-failed/` | 8 | `/troubleshooting/` | `/troubleshooting/connected-no-internet/`（订阅拉成功但还是上不了网转此处...）；`/risk/runaway-risk/`（排除服务商主体下线导致域名彻底销毁...） |
| `/troubleshooting/connected-no-internet/` | 9 | `/troubleshooting/` | `/troubleshooting/tun-mode-failure/`（若是系统代理不开只用 TUN 模式下没网转此...）；`/troubleshooting/node-timeout/all-nodes-timeout/`（若延迟也全红直接走超时流水线...） |
| `/troubleshooting/dns/resolution-failure/` | 9 | `/troubleshooting/` | `/troubleshooting/connected-no-internet/`（合并排查系统代理与路由匹配环节...）；`/troubleshooting/tun-mode-failure/`（DNS Hijack（53 端口劫持）往往依...） |
| `/troubleshooting/client-crash-launch/` | 8 | `/troubleshooting/` | `/guides/client-install/`（安装前备齐运行库与架构核查...）；`/troubleshooting/system-proxy-conflict/`（上一版闪退前若未关代理容易留下一地无法上网的...） |
| `/troubleshooting/tun-mode-failure/` | 8 | `/troubleshooting/` | `/vpn/game-accelerator/`（解释为什么游戏加速器会抢 TUN 路由表...）；`/troubleshooting/system-proxy-conflict/`（若只需网页走代理可先用系统代理替代...） |
| `/troubleshooting/system-proxy-conflict/` | 8 | `/troubleshooting/` | `/troubleshooting/connected-no-internet/`（代理端口不对齐导致的假连接...）；`/troubleshooting/client-crash-launch/`（避免异常崩溃再次留下脏代理设置...） |
| `/troubleshooting/slow-speed-evening-peak/` | 10 | `/troubleshooting/` | `/services/youtube-buffering/`（针对流媒体 4K 卡顿做视频指标核查...）；`/vpn/vpn-slow/`（适用全局商业 VPN 降速场景...） |
| `/troubleshooting/mobile-works-pc-fails/` | 11 | `/troubleshooting/` | `/troubleshooting/node-timeout/all-nodes-timeout/`（针对电脑全节点超时进入细节检查...）；`/troubleshooting/system-proxy-conflict/`（排除 Windows 桌面常见的系统代理被占...） |
| `/troubleshooting/quota-exhausted-expired/` | 9 | `/troubleshooting/` | `/guides/routing-rules/`（从根源阻断国内 BT/网盘/OS 更新误走代...）；`/network/node-multiplier/`（搞懂 100GB 用了半天就没了是不是选了高...） |
| `/risk/runaway-risk/` | 13 | `/risk/` | `/risk/alternatives/`（按预算和客户端习惯迅速找到稳妥替换服务...）；`/risk/avoid-pitfalls/`（购前避开高危低质站点常见特征...） |
| `/risk/avoid-pitfalls/` | 15 | `/risk/` | `/recommend/reliable/`（从反面避坑转向正面筛出透明品牌...）；`/pricing/refund-rules/`（买错后为什么通常退不了，必须把关在支付前...） |
| `/risk/shutdown/` | 8 | `/risk/` | `/risk/runaway-risk/`（先确认到底是不是真停运还是单端域名更新...）；`/recommend/backup/`（建立不限时备份以免核心业务受断流打击...） |
| `/risk/alternatives/` | 22 | `/risk/` | `/recommend/2026/`（查看综合人群选型建议...）；`/pricing/monthly/`（确定替代候选后低成本验证...） |
| `/risk/annual-plan-risk/` | 12 | `/risk/` | `/pricing/unlimited-time/`（永久不限时同样受制于服务商运营存续...）；`/risk/refund-issues/`（年付买错后极难追回余款的真实局面...） |
| `/risk/free-node-risk/` | 10 | `/risk/` | `/risk/subscription-leak/`（确保你的付费个人订阅不要变成别人的免费公用池...）；`/risk/client-download-security/`（附带免费节点整合包客户端往往藏有木马...） |
| `/risk/client-download-security/` | 9 | `/risk/` | `/clients/android/`（避开 Google Play 假包直接上 G...）；`/clients/ios/`（绝不在主系统设置中登录陌生分享账号...） |
| `/risk/subscription-leak/` | 11 | `/risk/` | `/guides/subscription-backup/`（本地加密保存替代公网公开文档存放订阅 URL...）；`/risk/client-download-security/`（木马客户端同样会在后台窃取你的所有订阅与 C...） |
| `/risk/refund-issues/` | 10 | `/risk/` | `/pricing/monthly/`（最小投入试错是最可靠的自我保护...）；`/recommend/after-sales/`（查看工单与实时客服渠道相对齐备的品牌列表...） |
