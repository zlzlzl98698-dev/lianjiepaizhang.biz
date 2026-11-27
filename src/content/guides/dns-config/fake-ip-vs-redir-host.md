---
title: "Mihomo DNS 模式抉择：Fake-IP 与 Redir-Host 原理解析、优劣对照及防泄露配置"
description: "彻底讲清楚 Clash Verge Rev / Mihomo 内核中最让人困惑的 Fake-IP（198.18.0.1）与 Redir-Host 两种 DNS 工作模式本质区别，解决开启代理后 DNS 解析缓慢、游戏报错、Docker/WSL 内网 DNS 泄露及死锁故障。"
h1: "Fake-IP 还是 Redir-Host？Mihomo / Clash DNS 工作原理与防 DNS 泄露完整指南"
quickAnswer: "在 Clash / Mihomo 内核的 DNS 模式设置中，Fake-IP 与 Redir-Host 决定了“本机软件发起联网请求时先查真 IP 还是先给假地址再由服务器远端解析”：1) Fake-IP 模式极其省时间（本地不耗时间等真 IP，立刻回返 `198.18.0.x` 保留地址让浏览握手与远端 DNS 并行启动，首包加载极快且彻底防止本地运营商抢答污染，但会破坏依赖真实 IP 判断的内网软件/部分网游与 Docker/WSL 容器互连，且关闭软件瞬间若浏览器缓存着 `198.18` 假 IP 会出现几十秒暂不可用）；2) Redir-Host 模式本地会真实解析拿到准确 IP 后再做 GeoIP 分流判定，软件兼容性与排障直观度高，代价是需要本地加密 DNS（DoH/DoT）撑起干净解析防泄露。普通桌面+AI 用户推荐开启「Fake-IP 配合完善的 `fake-ip-filter` 过滤列表」；深度内网开发、软路由、打游戏或复杂排障环境可评估切换 Redir-Host 并配好加密上游 DNS。"
categoryLabel: "DNS 原理与排障"
subTopic: "Fake-IP 与 Redir-Host 区别"
primaryKeyword: "Fake-IP和Redir-Host区别"
searchIntent: "informational_analysis"
parentTopicLabel: "DNS 配置与泄露排查"
parentTopicHref: "/guides/dns-config/"
relatedBrands: ["guangsu", "xingdaomeng", "yifan"]
pubDate: "2026-11-27"
updatedDate: "2026-11-27"
author: "链接排障核心协议组"
reviewer: "网络协议与客户端审校组"
sources: ["Mihomo (Clash.Meta) DNS 官方技术文档", "RFC 2544 / RFC 6890 198.18.0.0/15 保留测试段说明", "站点 DNS 泄露与死锁工单库"]
tags: ["Fake-IP和Redir-Host区别", "Mihomo DNS配置", "DNS防泄露", "198.18.0.1", "Clash DNS异常"]
audienceLevel: "technical"
schemaType: "Article"
order: 1
faqs:
  - question: "为什么我在终端 `ping google.com` 返回了一个奇怪的 `198.18.0.25` IP，延迟还只有 1ms？"
    answer: "这说明你的代理客户端正在运行 **Fake-IP（虚拟假 IP）模式**！`198.18.0.0/15` 是 IANA 标准保留的私有基准测试网段，Mihomo 从这个池子里顺手发了一个假地址骗过本机 Windows/macOS 协议栈（所以 ping 假 IP 当然永远是本地响应 `<1ms`，完全不代表机场实际延迟！），而真正的 `google.com` 域名已经通过加密隧道直接丢给海外机场服务器去做远端解析和建连了。"
  - question: "既然 Fake-IP 速度又快又彻底防本地污染，为什么有时候打开网易云音乐、游戏或者刚关掉 Clash 后网页打不开？"
    answer: "两大著名副作用就源自假 IP 池！第一，部分国内软件、P2P 下载器、网络打印机或局域网时间校对（NTP）必须拿到物理真 IP 才能通信，拿到了 `198.18.0.x` 会当场懵圈报错（必须通过配置详尽的 `fake-ip-filter` 名单让它们改回真解析）；第二，当你刚刚点击“退出 Clash Verge Rev”那一秒，Chrome 浏览器内存或 Windows DNS 缓存里依然死死记着“baidu.com = 198.18.0.12”，但此时后台虚拟网卡和假 IP 池已被拆掉，导致关掉梯子后 30 秒到几分钟内全网断连，刷新 DNS 缓存（`ipconfig /flushdns`）或重启浏览器才能恢复。"
  - question: "什么是 Redir-Host 模式的「DNS 污染 / DNS 泄露」隐患？"
    answer: "选择 Redir-Host 时，Clash 必须先在本机真实问一遍上游 DNS “这个域名真正对应哪个 IP”。如果你没有配置国内+海外干净的 DoH/DoT 加密通道（比如 `dns.nameserver` 误写了未经加密的普通 UDP 53 `8.8.8.8`），向国外发出去的明文 DNS 查询包立刻会被本地网络抢答返回一个虚假错误的污染 IP，不仅可能直接连不上，在 `dnsleaktest.com` 一测还会暴露你的本机国内运营商真实身份位置（即 DNS 泄露，极易招来 AI 与流媒体风控拦截）。"
  - question: "为什么自己乱加了一段网上抄的 `dns:` YAML 覆盖后，突然全盘节点一个也连不上变成死锁？"
    answer: "最经典的「鸡生蛋死锁」：你在 `nameserver` 里只写了海外域名式 DoH 服务器 `https://dns.google/dns-query`，却忘了配 **`proxy-server-nameserver`**（专门用于解析机场节点域名本身的直连国内 DNS，如 `223.5.5.5`）！结果就是：Clash 要连机场节点域名得先问 `dns.google` → 问 `dns.google` 需要先通过机场节点连出去 → 连出去又不知道机场节点域名 IP 是啥！彻底死循环卡死！详情与急救方法可同步参阅 Common Errors 章节。"
  - question: "怎么用 10 秒钟检测我现在的客户端到底有没有发生 DNS 泄露？"
    answer: "确保打开 TUN 模式或系统代理后，在浏览器访问第三方公开探测站 `https://dnsleaktest.com/` 点选 **Extended Test**。如果最终列出来的 DNS 服务器清一色属于海外运营商（或者 Cloudflare/Google/机场落地区当地节点），没有混入你当前所在省份的中国电信/移动/联通本地服务器记录，即表明零 DNS 泄露。"
relatedLinks:
  - label: "DNS 配置与泄露排查主专题"
    href: "/guides/dns-config/"
  - label: "DNS 解析异常与无法打开网页排查教程"
    href: "/troubleshooting/dns/resolution-failure/"
  - label: "Clash 分流规则（国内直连 + AI 独立分流）"
    href: "/guides/routing-rules/ai-and-china-direct/"
  - label: "Clash Verge Rev 报错处理与配置还原"
    href: "/clients/clash-verge/common-errors/"
---

## 一、底层数据流对照：一次网址请求背后的两条路

当你打开浏览器敲下回车访问 `chatgpt.com` 时，操作系统和 Clash / Mihomo 内核必须在“真正建立 TCP 连接”之前完成一件事——把域名变成 IP。`Fake-IP` 与 `Redir-Host` 的本质差异，全在这张时序流对比表里：

| 机制核心对比维度 | `enhanced-mode: fake-ip` *(现代默认首选)* | `enhanced-mode: redir-host` *(传统真实返回)* |
|---|---|---|
| **收到域名请求瞬间返回啥** | 不联网查真身！0.1 毫秒内直接从保留池里抓一个假地址（`198.18.0.x`）甩回给电脑软件 | 必须先阻塞等待 Clash DNS 模块拿着加密请求向真实上游查询出海外真正公网 IP 后再交回给软件 |
| **首屏加载时间（RTT 消耗）** | **少消耗 1 轮本地 DNS 等待延迟**（直接以域名载荷走隧道让远程落地去查），网页响应极快 | 需要等本地向国内/境外 DoH 完成一次来回解析（哪怕命中缓存后极快，首次陌生域名仍有开销） |
| **域名保留完整度** | **100% 保留原始域名送往规则引擎**，完美命中精细的 `Domain` 分流和机场远端真实解封 IP | 客户端可能因软件事先发起独立探测导致仅拿到 IP 而丢失部分原始域名特征，极其依赖 `GEOIP` 数据准度 |
| **防 DNS 泄露与污染能力** | **极高**：海外域名根本不从你本地发真实 DNS 解析包去外网 | 高度依赖你配置文件中 `nameserver` / `fallback` 与 `respect-rules` 的精密配合，写错直接泄露本地 ISP 归属 |
| **工程兼容性与副作用** | **有已知坑**：破坏依赖真 IP 的游戏大厅/内网/NTP 校时、且关闭软件一分钟内旧浏览器可能缓存在 `198.18` 报错 | **兼容性高、直观**：`ping` 得到真延迟/真 IP，关掉软件后不残留假地址死区 |

---

## 二、为什么推荐普通用户守住 `Fake-IP`（但必须配齐 `fake-ip-filter`）？

几乎所有现代大型开放订阅机场（例如 [光速云](/reviews/guangsu/)、[一翻云](/reviews/yifan/)、[星岛梦](/reviews/xingdaomeng/)）下发的 Clash Meta/Mihomo 预设默认首选 **`fake-ip`**，核心原因是：
1. **彻底断绝浏览器与桌面软件在不知不觉中向本地 ISP 泄露“我要访问哪家海外站”的 DNS 明文包**；
2. **绝不给 `GeoIP` 库误判断留漏洞**，确保像 OpenAI、Gemini 这类严厉校验地区和 DNS 归属的服务 100% 由目标远端节点在境外落地现场完成就近解析。

**解决它仅存缺点的关键防线只有一个字段——`fake-ip-filter`（跳过假地址白名单）**：  
凡是遇到下面三类服务，务必让内核跳过返回 `198.18.0.x` 而还给它真实 IP 查寻：
- **局域网与路由器管理域名**（`*.lan`, `*.local`, `router.asus.com`, `miwifi.com`）；
- **系统时间同步（NTP）与国内连通探针**（`time.*.gov`, `ntp.*.com`, `+.msftconnecttest.com`, `connectivitycheck.gstatic.com`）；
- **国内大厂高频游戏与音乐客户端**（如网易云音乐、腾讯微信/QQ、Switch/PlayStation 联机认证域、STUN 服务器 `+stun.*`）。

---

## 三、标准零死锁 `dns:` 安全模板（直接可用于全局扩展查漏）

无论是排查已有配置文件，还是准备在 Clash Verge Rev 里编写自定义 DNS 覆盖，下面这段最小正确结构**同时兼顾了防死锁 + 防海外污染 + 国内域名高速本地解析**：

```yaml
dns:
  enable: true
  listen: 0.0.0.0:1053
  ipv6: false # 除非确认自家宽带与机场全链路纯熟适配 IPv6，否则保持 false 防超时
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16

  # 1. 绝防死锁字段：专门用纯国内高速 DNS 解析「机场节点服务器域名本身」
  proxy-server-nameserver:
    - https://dns.alidns.com/dns-query
    - 223.5.5.5

  # 2. 日常分流默认解析器 & 国内域名直连解析器（保证打开国内站点丝毫不绕路）
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query

  # 3. 极关键开关：强制海外域名通过「节点内部/境外加密查询」，禁止发往国内运营商！
  respect-rules: true
  nameserver-policy:
    "geosite:cn,private":
      - https://dns.alidns.com/dns-query
    "geosite:geolocation-!cn":
      - "https://1.1.1.1/dns-query#PROXY" # 挂在代理节点外查 DoH
      - "https://dns.google/dns-query#PROXY"

  # 4. 关键过滤放行（保系统校时、P2P/语音 STUN 与内网正常）
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "+.stun.*.*"
    - "+.ntp.*"
    - "*.msftconnecttest.com"
    - "*.msftncsi.com"
    - "localhost.ptlogin2.qq.com"
```

---

## 四、什么场景干脆切换为 `Redir-Host`？

尽管 `Fake-IP` 优势明显，但在以下三类典型场景下，强烈建议进入软件设置或配置里暂改用 **`Redir-Host`**（确保同时保留上面第 `3` 步里的加密 `nameserver-policy` 防泄露规则）：
1. **正在排查复杂的后端微服务器、Docker 桥接、内网 K8s 域名解析故障**（在终端看到真实的 `172.x` 或真实远端 IP 更利于 `dig`/`nslookup` 定位）；
2. **使用部分极其老旧的传统桌面软件或游戏反作弊程序**，它们底层会强行检测 `198.18.0.0/15` 并将其当成劫持木马直接闪退报错；
3. **习惯频繁反复关掉开开软件切换直连测速的工作流**：防止每次关掉软件浏览器依然记住 `198.18` 缓存报错几十秒。

遇到任何“节点延迟绿灯，但浏览器却提示 `ERR_NAME_NOT_RESOLVED` 或 DNS 错误”疑难问题，可随时对照本站 [DNS 解析异常专项排查手册](/troubleshooting/dns/resolution-failure/) 逐一排除。
