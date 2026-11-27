---
title: "代理分流规则（Rule）说明与策略组编写：规则优先级、AI 锁区与常见冲突排查"
description: "彻底讲懂 Clash / Mihomo / sing-box 客户端分流规则是如何由上到下逐行匹配的！手把手教写精细域名绑定（AI走美新、国内直连、防高倍率自动踩坑）与排除错误规则顺序。"
h1: "代理分流规则（Rule）与策略组配置全解：匹配优先级、实战代码及碰撞排雷"
quickAnswer: "「为什么明明写进了规则里要走直连或者指定走美国，结果一看连接记录还是跑歪了？」原因几乎全出在 **“规则由上至下首命中即退出（First Match Wins）”** 原则上！在 Clash (Mihomo) 与各类规则引擎里，**最精确的个体规则（`PROCESS-NAME` / `DOMAIN`）必须排在最上方，泛域名后缀（`DOMAIN-SUFFIX` / `GEOIP`）放在中间，而兜底匹配规则（`MATCH`）只能呆在最后一行！** 借助第三方开放订阅客户端，只需用覆写追加几十字节精准规则，即可实现「国内百兆直连 + 港线极速查码 + 日/新/美稳定锁死 ChatGPT/Claude」的完美共存。"
categoryLabel: "分流策略"
subTopic: "Clash 分流规则"
pubDate: "2026-11-27"
updatedDate: "2026-11-27"
author: "链接排障规则架构组"
reviewer: "商业合规与数据审校组"
sources: ["Mihomo/sing-box 规则语法文档", "guides/clash-config 覆写模板", "services/claude 锁区规则"]
tags: ["Clash分流规则", "规则模式", "代理分流", "策略组怎么配置"]
audienceLevel: "intermediate"
schemaType: "TechArticle"
order: 6
faqs:
  - question: "为什么我按网上教程加了一条某公司内网直连规则在配置文件最底部，却根本没生效依然走了国外代理？"
    answer: "因为配置清单里早就有一条大范围的 `GEOIP,CN,DIRECT` 或者兜底的 **`MATCH,节点选择`** 规则横在半路截胡了！代理内核读规则就像看流水线安检口：**从第 1 行按顺序往下逐行对照，一旦命中了某条符合特征的规则立刻掉头按指令转发并直接结束检查，后面的所有行哪怕写得再具体永远不会再看一眼！** 因此任何自定义规则（尤其自定义直连/特殊指定某地区）必须**插在全局规则清单的最顶端**！"
  - question: "规则里经常看到 `DOMAIN`、`DOMAIN-SUFFIX`、`DOMAIN-KEYWORD`、`IP-CIDR` 还有带 `no-resolve` 参数，它们有什么区别和坑？"
    answer: "按照匹配精粒度区分：`DOMAIN` 必须一字不差（例 `DOMAIN,api.github.com`）；`DOMAIN-SUFFIX` 匹配主域及全部子域最常用（例 `DOMAIN-SUFFIX,openai.com` 自动覆盖 `chat.openai.com` 等）；`DOMAIN-KEYWORD` 只要网址带着那个词就中（需谨防误伤大量国内网址，如写 `google` 可能误中带有 google 字眼的统计接口）。最关键参数是 **`no-resolve`**：凡是你在匹配 IP 段规则（`IP-CIDR` / `GEOIP`）时，一定要尽量加上 `,no-resolve`！否则哪怕请求是一个域名，客户端为了算清它符合哪个 IP 规则不得不先做一次强制本地 DNS 查询，瞬间极易引发国内 DNS 泄漏或者卡顿降速（且与 Fake-IP 配合时更须注意避免不必要的阻塞）。"
  - question: "在看 `Clash` 客户端“策略组（Proxy Groups）”时，`select`、`url-test`、`fallback` 怎么搭配日常和 AI 最聪明？"
    answer: "日常高频黄金三件套配置法：1）主外网默认组 `🚀 节点选择` 设成 **`select`（手选）** 或里头嵌进一个专门低耗稳健的 **`fallback`（故障转移组）**（香港备多点自动抗断线）；2）专门的 `🤖 OpenAI / Claude` 分组必须死设为 **`select`（手选固定）**，组里只包含日本、新加坡或美国节点，排除一切香港节点和自动乱跳策略；3）所有基于测速筛选节点的组务必把高倍率后缀（如 `2x|3x|5x`）用正则过滤排外避免自动跳入吃流量大户！"
  - question: "为什么我已经给 `netflix.com` 和 `disneyplus.com` 写对了节点规则，但在客户端打开那些软件时还是报错跨区或连不上？"
    answer: "两大高发遗漏：**第一**，大型流媒体与 AI 应用在背后调用了几十个 CDN 图片流及 API 鉴权附属域（比如奈飞实际发流量靠 `nflxvideo.net`，Disney+ 登录全靠 `bamgrid.com`），只写一个官网主域名肯定分流不齐导致同页面发出自相矛盾的两个 IP；**第二**，电脑/手机桌面原生客户端发包时可能走特定 UDP、或者在没有开 TUN 模式下压根没被系统代理接住。推荐直接引用社区成熟更新完善的 `Rule-Providers / SRS (GeoSite)` 规则集替代自己盲猜单条零散域名！"
relatedLinks:
  - label: "Clash 配置与无痛 Script 覆写模板"
    href: "/guides/clash-config/"
  - label: "DNS 与 Fake-IP 冲突防跳过名单配置"
    href: "/guides/dns-config/"
  - label: "Claude / ChatGPT 固定节点规则防封实战"
    href: "/services/claude/"
  - label: "节点倍率扣除与自动正则排高倍"
    href: "/network/node-multiplier/"
---

## 理解分流发动机：为什么你的所有流量都能毫秒之间“各走各的”？

如果把没有配分流规则的纯全局 VPN 比喻成“所有车不论去上海还是去纽约统一先上跨太平洋航班兜圈子”，那么基于规则树（Rule Engine）的 **Mihomo / sing-box / Shadowrocket** 就是一座极其敏捷的高速公路智能立交桥。

当浏览器发出任何请求包，引擎只在几微秒内照着下面这条严格序列做一次从上向下的“安检闯关”：
1. **精确应用名 / 内网局域网拦截（最顶端）**：进程是否为微信/网盘直连进程？目标是否 `192.168.x.x` 局域网与公司内网后缀？中了直接放行 `DIRECT`；
2. **专用高敏/特殊策略应用组（上层）**：是不是去往 `OpenAI / Claude / Gemini / Netflix`？中了直接精准派往预设的干净新加坡/日本/美国锁区策略组；
3. **知名境外媒体与技术栈库（中层 `RULE-SET` / `DOMAIN-SUFFIX`）**：是否属于 GitHub、Google、YouTube、维基百科？中了统一交由主代理组（香港低延迟极速组）；
4. **国内大白名单兜底放行（中下层 `RULE-SET cn` + `GEOIP,CN,DIRECT,no-resolve`）**：所有剩下没见过、但确定属于中国内地服务器段或国内域名，全走本地千兆直连通道；
5. **最后一行绝对兜底指令（`MATCH, 🐟 漏网之鱼`）**：连上面几十万条库都没认出来的小众极冷门陌生国外新网站，最终全部按这个出口处理（常指向主代理保证不掉链，但切记别写到规则前面抢权！）。

---

## 常见规则写法范例及各自精准用法

```yaml
rules:
  # 1. 进程名称拦截（桌面端仅特定工具用。例：强制某国内下载软件无条件不走代理免偷流量）
  - PROCESS-NAME,baidunetdisk.exe,DIRECT
  - PROCESS-NAME,Thunder.exe,DIRECT

  # 2. 精确单域名与泛子域名（优先用于公司内网放行，或定向分流 AI / 流媒体）
  - DOMAIN,oa.internal.corp,DIRECT
  - DOMAIN-SUFFIX,anthropic.com,🤖 Claude固定美国
  - DOMAIN-SUFFIX,claude.ai,🤖 Claude固定美国
  - DOMAIN-SUFFIX,openai.com,🤖 ChatGPT固定新日
  - DOMAIN-SUFFIX,chatgpt.com,🤖 ChatGPT固定新日

  # 3. 规则集与国家 IP 库（推荐采用 Mihomo 新一代编译态 .mrs 或 .srs 规则集内存占用极低）
  - GEOSITE,cn,DIRECT
  - GEOIP,LAN,DIRECT,no-resolve
  - GEOIP,CN,DIRECT,no-resolve

  # 4. 必须居于全表最末一行的终极兜底规则！
  - MATCH,🚀 默认代理选择
```

---

## 新手配置分流规则最易掉入的四大翻车暗坑

1. **把服务商原本的订阅全部删光自己瞎抄网上过期 2020 老旧规则列表**：老旧列表缺少海量新建科技与 AI 域，甚至还在使用停更新规则 CDN 地址导致下载超时启动失败！保留正规开放订阅品牌提供的现代规则基础，仅仅利用「Script/Merge 覆写」在最上面插入一两条个人定制才是稳健做法（详见 [Clash 覆写教程](/guides/clash-config/)）。
2. **忘记过滤自动测速里的 `[2x]`、`[3x]` 高倍率节点**：导致你开着规则模式正常看剧时不知不觉被低了 1ms 的高倍落地机迅速耗尽包月配额，务必检查自动分组策略排外设置（见 [倍率计算与剔除](/network/node-multiplier/)）。
3. **开了 `Fake-IP` 后发现写 `IP-CIDR` 匹配某些海外服务反而对不上**：在 Fake-IP 模式下本机拿到的全是假内网 IP段，除非加配合理 `Sniffer` 域名嗅探或者改靠 **`DOMAIN-SUFFIX` 域名级规则** 去抓特征才永远精准命中！
4. **忘记为国内直连域名免除过代理查 DNS（防止微信打开慢如牛）**：注意配齐分流解析链路，确保国内域名直走低延时国内暗号且外网域名归远程防污染解析（参见 [Fake-IP 与 DNS 配置实战指南](/guides/dns-config/)）。
