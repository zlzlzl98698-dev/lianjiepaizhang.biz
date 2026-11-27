---
title: "Clash / Mihomo 分流规则实战：国内直连防漏流、OpenAI 日美分流与 Gemini 独立组配置"
description: "结合实库 2026-08-19 实测分化规律（港区 OpenAI 仅 App、新马解锁 Gemini、新台 YT 偶发送中），手把手给出可直接贴入 Clash Verge Rev 全局扩展的精细分流规则实战模板。"
h1: "Clash Verge Rev / Mihomo 分流规则实战：一篇搞定国内直连、ChatGPT 分区与 Gemini 独立路由"
quickAnswer: "拿回机场订阅后只挂一个“全局或者全部塞进自动最低延迟组”是最粗糙的用法——自动选优通常会死锁延迟最低的香港 20ms 节点，结果导致 ChatGPT 网页端被香港地区封锁报错、Gemini 直接拒绝服务，或者刷国内网盘不小心绕道港澳把宝贵流量一天跑光。标准生产级 Mihomo/Clash 分流模板需要把流量切分成至少四个独立跑道：1) 国内站/网银/局域网匹配 `GEOSITE,cn` 与 `GEOIP,CN,DIRECT` 走本地千兆直连；2) OpenAI/Claude 规则流指向锁定日本/新加坡/美国的 `Fallback` 稳定组（避开香港）；3) Google Gemini (`gemini.google.com` 等域名) 单指到实测过风控的新加坡或马来西亚独立组；4) 其余普通海外浏览走高速港台日本组。"
categoryLabel: "分流配置实战"
subTopic: "AI 与国内直连规则"
primaryKeyword: "Clash分流规则配置"
searchIntent: "informational_how_to"
parentTopicLabel: "分流规则说明与进阶配置"
parentTopicHref: "/guides/routing-rules/"
relatedBrands: ["guangsu", "xingdaomeng", "weitu", "yifan"]
pubDate: "2026-11-27"
updatedDate: "2026-11-27"
author: "链接排障规则工程组"
reviewer: "网络协议与客户端审校组"
sources: ["Mihomo Rule-Providers 与 GeoSite 语法标准", "2026-08-19 光速云 70 节点解锁分化实证", "Clash Verge Rev Global Merge 语法"]
tags: ["Clash分流规则配置", "ChatGPT分流规则", "Gemini分流", "国内直连规则", "Mihomo脚本"]
audienceLevel: "intermediate"
schemaType: "HowTo"
order: 1
faqs:
  - question: "机场下发的自带订阅配置里面通常不是已经有分流规则了吗？为什么还要自己加扩展规则？"
    answer: "多数机场下发的基础 YAML 只做了一个笼统的「国内直连 vs 国外代理」，好一点的多建一个泛用的 `OpenAI` 分组。然而 AI 平台风控政策极其细分——拿本站 2026-08-19 实测原图举例：同一订阅下日本节点解锁了 ChatGPT，但对 Gemini 却报错失败，反倒是新加坡、马来西亚节点稳稳解锁了 Gemini！靠机场默认的一刀切自动组根本无法兼顾「同一台电脑一边用 Claude/ChatGPT 走日本、一边在旁开浏览器用 Gemini 走新加坡」，必须通过自定义规则拆出独立通道。"
  - question: "写规则时，把规则加在 `rules:` 列表最前面和最后面有什么天壤之别？"
    answer: "Clash / Mihomo 规则引擎执行严格 **「自上而下，命中即止（First Match Wins）」** 原则！假如机场原本在列表第 50 行写了 `GEOSITE,google,香港自动组`，而你把 `DOMAIN-SUFFIX,gemini.google.com,新加坡Gemini组` 错追加到了整个列表最末尾（第 500 行），那么每次访问 Gemini 在第 50 行就会先被泛 Google 规则截胡发去香港然后直接报错！因此个人自定义业务分流**永远要插在规则数组的最顶部（`prepend-rules`）**！"
  - question: "我写了很多域名规则却还是发现某款桌面 AI 客户端（比如 Cursor 或官方 ChatGPT Mac App）报错，怎么查漏网的域名？"
    answer: "打开 Clash Verge Rev 左侧菜单的 **「连接（Connections）」** 页面，先筛选或清空旧记录，再去点一下那个报错的软件！实时列表里会清清楚楚印出它刚才发起请求的真实域名（例如 `api.githubcopilot.com`、`oaiusercontent.com`、`aisandbox-pa.googleapis.com`）以及它刚才到底命中了哪一条规则走向了哪个地区节点！对照把漏网域名补进自定义 `prepend-rules` 顶部即可药到病除。"
  - question: "国内网站走 `DIRECT` 后需要写专门的 `MATCH` 兜底规则吗？"
    answer: "必须写，而且 `MATCH,🚀 节点选择`（或海外总兜底组）永远是整张规则表的**最后一行（底线捕获）**，不能提前出现。所有前面没命中的未知新域名全部交由底线兜底规则转发。注意千万别在最后写 `MATCH,DIRECT`（否则未收录冷门海外小站全部打不开了）。"
  - question: "为什么有些国内开发站点或者学校内网虽然明明匹配了直连，开启代理时依然打不开？"
    answer: "大概率是两个隐形干扰：第一，浏览器开着安全 DNS（DoH）越过了 Clash 内核规则直接查到污染结果；第二，局域网/公司内网使用了特殊的私有域后缀（比如 `.local`、`.internal` 或 `10.x.x.x` 段）。在顶部 `prepend-rules` 加上 `IP-CIDR,10.0.0.0/8,DIRECT,no-resolve` 与 `IP-CIDR,192.168.0.0/16,DIRECT,no-resolve` 确保内网网段绝对不绕道。"
relatedLinks:
  - label: "分流规则说明与进阶技巧主专题"
    href: "/guides/routing-rules/"
  - label: "Clash Fallback 稳定切换组配置规范"
    href: "/recommend/stable/fallback-auto-switch/"
  - label: "Fake-IP 与 Redir-Host DNS 机制深度抉择"
    href: "/guides/dns-config/fake-ip-vs-redir-host/"
  - label: "支持开放订阅分流代表评测：光速云"
    href: "/reviews/guangsu/"
---

## 一、从实战痛点出发：为什么“全部默认规则”应付不了现代多 AI 工作流？

买好一个支持 Clash / Mihomo 开放订阅的主力机场（如 [光速云](/reviews/guangsu/)、[星岛梦](/reviews/xingdaomeng/)、[唯兔云](/reviews/weitu/)、[一翻云](/reviews/yifan/)）后，如果只按默认设置全走自带“自动选择”，几分钟后就会遇上极度分裂的体验：
- 延迟最低被选中的往往是 `香港 01 (22ms)` → 打开 GitHub 和普通新闻飞快，但一开 **ChatGPT Web 端立刻弹区受限**，开 **Gemini 直接不可用**；
- 一气之下手动把整个系统切去 `新加坡 01` → 好了，Gemini 秒开，结果看 **YouTube 时触发新加坡部分节点“送中（CN）”**，且平时拉代码延迟比香港慢了三倍！

彻底破解这种“按了葫芦浮起瓢”僵局的唯一标准工程方案，是在客户端配置 **精细业务级前置分流规则（Top-Priority Business Routing）**。

---

## 二、生产级 Clash Verge Rev 全局扩展（Merge）分流实战模板

在 **Clash Verge Rev** 中，强烈反对直接去手工编辑机场远程配置文件（因为下次更新订阅立刻覆盖清零）。请进入左侧 **「订阅」 → 右击「全局扩展配置（Global Extension Merge）」→ 编辑 YAML**：

*(注意下方代码使用 `prepend-rules:` 语法——Clash Verge Rev 会自动将这段规则精准插在原机场所有规则的最顶端，保证优先级压过泛用匹配！同时请将目标策略组名如 `日本/美区AI组` 修改为你订阅中真实存在的策略组或你自定义的 `fallback` 组名。)*

```yaml
# ==========================================
# 全局扩展配置（Global Merge）精简生产范例
# 原则：高精准私有与 AI 域名置于最前 (prepend-rules)
# ==========================================

prepend-rules:
  # 1. 绝对保底的本地局域网与公司内网直连（防止内网 OA/NAS 绕路死机）
  - IP-CIDR,127.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,172.16.0.0/12,DIRECT,no-resolve
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - DOMAIN-SUFFIX,local,DIRECT

  # 2. Gemini 专属跑道：锁定实测明确过风控的新加坡 / 马来西亚 / 美区稳定节点
  #    （切忌和普通 Google 搜索混进香港或台湾组！）
  - DOMAIN-SUFFIX,gemini.google.com,🇸🇬 新加坡AI组
  - DOMAIN-SUFFIX,bard.google.com,🇸🇬 新加坡AI组
  - DOMAIN-SUFFIX,generativelanguage.googleapis.com,🇸🇬 新加坡AI组
  - DOMAIN-SUFFIX,aistudio.google.com,🇸🇬 新加坡AI组
  - DOMAIN-SUFFIX,proactivebackend-pa.googleapis.com,🇸🇬 新加坡AI组
  - DOMAIN-KEYWORD,alkalimakersuite,🇸🇬 新加坡AI组

  # 3. OpenAI (ChatGPT) & Anthropic (Claude) 独立洁净组（建议设为 Fallback 不乱跳 IP）
  - DOMAIN-SUFFIX,openai.com,🇯🇵 日本AI稳定组
  - DOMAIN-SUFFIX,chatgpt.com,🇯🇵 日本AI稳定组
  - DOMAIN-SUFFIX,oaistatic.com,🇯🇵 日本AI稳定组
  - DOMAIN-SUFFIX,oaiusercontent.com,🇯🇵 日本AI稳定组
  - DOMAIN-SUFFIX,auth0.com,🇯🇵 日本AI稳定组
  - DOMAIN-SUFFIX,anthropic.com,🇯🇵 日本AI稳定组
  - DOMAIN-SUFFIX,claude.ai,🇯🇵 日本AI稳定组

  # 4. Steam / Epic 国内 CDN 游戏下载强制省流直连（不偷吃机场每月配额）
  - DOMAIN-SUFFIX,steamcontent.com,DIRECT
  - DOMAIN-SUFFIX,dl.steam.clngaa.com,DIRECT
  - DOMAIN-SUFFIX,xz.pphimalayanrt.com,DIRECT
  - PROCESS-NAME,steam.exe,DIRECT

  # 5. 代码仓库与开发镜像：高吞吐低延迟直接走香港主力组
  - DOMAIN-SUFFIX,github.com,🇭🇰 香港极速组
  - DOMAIN-SUFFIX,githubusercontent.com,🇭🇰 香港极速组
  - DOMAIN-SUFFIX,npmjs.org,🇭🇰 香港极速组
  - DOMAIN-SUFFIX,docker.io,🇭🇰 香港极速组
```

### 几个核心规则修饰符的工程讲究
1. **为什么 `IP-CIDR` 结尾要加上 `,no-resolve`？**：当软件触发域名访问时，如果规则表靠前位置遇到一条不带 `no-resolve` 的 `IP-CIDR`，Clash 会被迫当场先发起一次阻塞 DNS 解析去查询这个域名对应的真实 IP 才能判断中没中 IP 段，瞬间拖慢网页首屏打开速度！内网和已知国内 IP 段务必加上 `no-resolve`，纯域名规则放在最上面先拦截匹配。
2. **为什么一定要把 Gemini 跟普通 `GEOSITE,google` 拆开？**：看懂前文对 [光速云 2026-08-19 实测矩阵](/reviews/guangsu/) 的拆解你就秒懂——同一批服务器里，香港看 YouTube 和拉 Gmail 飞快，却偏偏被 Google 屏蔽了 Gemini 访问。只有把 `gemini.google.com` 等特定子域拆放在规则最顶部指往新加坡，你才能实现“搜索 Gmail 走香港秒开、右侧标签页聊 Gemini 走新加坡不报错”的同时无感并发！
3. **验证无 `Script` 冲突崩溃**：使用 `Merge` 合并完点击右侧保存后，切回「订阅」确保选中且左上角无红叉；若曾因为策略组中文名字跟机场下发的名字不同导致 `Core Error`（例如机场里根本没有叫 `🇸🇬 新加坡AI组` 这个名字），参见 [Clash Verge Rev Common Errors 修复指南](/clients/clash-verge/common-errors/)。

---

## 三、如何确认规则真的生效且没有国内流量漏跑？

保存完毕切换为 **`Rule`（规则模式）** 后，花一分钟进入客户端左侧 「**连接（Connections）**」 实时监控界面按以下三项自检：
- 浏览器访问国内电商网站或 B 站：`Rule` 列清晰显示 `Match / GeoSite:cn` 并且出口显示 **`DIRECT`**，说明走本地宽带不花机场一字节流量；
- 打开 `chatgpt.com`：连接日志显示命中你前插的 `DomainSuffix(chatgpt.com)` 且目标节点锁定在日本组；
- 打开 `gemini.google.com`：日志显示命中顶部规则走向新加坡组。一旦有任何报错界面，第一时间顺着日志查看漏出的伴生辅助域名并补充到 `prepend-rules` 里面去即可彻底治本。
