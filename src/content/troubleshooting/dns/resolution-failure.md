---
title: "代理 DNS 解析错误与污染排查：修复 ERR_NAME_NOT_RESOLVED 与 Fake-IP 断网故障"
description: "浏览器反复弹出 ERR_NAME_NOT_RESOLVED / DNS_PROBE_FINISHED_NXDOMAIN、开 Fake-IP 连不上公司内网系统或出现 DNS 泄漏？用 nslookup 与 4 步核心验证快速排查修复。"
h1: "DNS 解析错误与代理 DNS 污染排障指南：定位命令、浏览器设置与缓存清理"
quickAnswer: "浏览器弹出 `ERR_NAME_NOT_RESOLVED` 或 `DNS_PROBE_FINISHED_NXDOMAIN`，以及明明开了代理部分海外或企业内网网站却死活找不到服务器 IP，九成是由以下四类 DNS 故障触发：**1）桌面浏览器开启了自带「安全 DNS (DoH)」绕过软件抢答失败**；**2）Clash/Mihomo 内置 `default-nameserver` 误填入纯国外 IP 引发“无代理先查 DNS 的死锁循环”**；**3）开着 `Fake-IP (198.18.x.x)` 却没在 `fake-ip-filter` 放行公司内网域/NAS 后缀**；**4）本地系统与浏览器遗留了旧污染缓存没刷新**。按以下命令行与设置步步清理立刻生效。"
categoryLabel: "故障排查"
subTopic: "DNS 错误"
pubDate: "2026-11-27"
updatedDate: "2026-11-27"
author: "链接排障底层协议组"
reviewer: "商业合规与数据审校组"
sources: ["network/dns-principle 机制", "guides/dns-config 标准模板", "troubleshooting/connected-no-internet"]
tags: ["DNS错误", "DNS解析失败", "ERR_NAME_NOT_RESOLVED", "Fake-IP打不开内网"]
audienceLevel: "intermediate"
schemaType: "HowTo"
order: 5
faqs:
  - question: "为什么开着代理一会正常、一会弹出 `DNS_PROBE_FINISHED_NXDOMAIN` 或 `ERR_NAME_NOT_RESOLVED`，连国内某些网页也偶尔报？"
    answer: "首先排查两个最快见效的位置：1）进 Chrome / Edge 浏览器设置 →「隐私、搜索和服务 / 安全性」→ 把 **「使用安全 DNS（Use secure DNS）」直接关掉！** 浏览器自己开着 DoH 极其容易在代理切换或节点瞬断的间隙走本地失败卡死整个浏览器的域名解析器；2）检查你的客户端（如 Clash Verge Rev）配置里的 `default-nameserver` 和国内 `nameserver` 是否误写了国外连不上的 `8.8.8.8` / `1.1.1.1`——如果国内连不上纯海外 DNS，你每次解析百度或机场自己的入口域名都会直接超时报 NXDOMAIN！"
  - question: "打开 TUN 模式 + Fake-IP 后外网都丝滑极了，但是公司的 OA、GitLab、学校内网或者家里 NAS 域名瞬间全打不开怎么修？"
    answer: "因为没把你公司内部私有域名写进 **`fake-ip-filter`** 放行白名单里！开着 Fake-IP 时所有没被跳过的域名都会被拦截发一个假的 `198.18.0.x` 地址出去，海外机场节点根本进不到你公司内网机房！解决办法：利用 Clash Verge Rev 的扩展覆写，把公司的私有根域名（例 `'+.corp.company.com'`、`'*.local'`、`'*.lan'`）加进 `dns.fake-ip-filter`（并把规则走 `DIRECT`），或者临时将 `enhanced-mode` 换回 `redir-host` 立即恢复真实内网解析！"
  - question: "用 `nslookup` 在电脑命令提示符查某个国外被墙网站，为什么它返回了一个明显是乱写的国内或奇葩 IP，不是说明代理根本没帮我修 DNS 吗？"
    answer: "要看清楚你是用的「只开系统代理」还是「开启 TUN」！如果仅仅打开了“系统代理（System Proxy）”，Windows 默认命令提示符的 `nslookup` 会老老实实问你家光猫路由器（运营商明文 UDP 53 接口）要结果，必然撞上传统污染返回假 IP——这不代表你电脑上的 Chrome 浏览器也中招（浏览器是带着完整域名原封不动交给 `127.0.0.1:7897` 代理端口去远端解析的，浏览器根本不怕系统里的 `nslookup` 被污染！）。只有打开 `TUN + dns-hijack` 后，终端的 DNS 请求才会也被代理内核接管转成 `198.18.x.x` 或干净地址。"
  - question: "怎么防止开了高隐私 AI（如 Gemini / Claude）后发生静默本地 DNS 泄漏而被踢出地区报错？"
    answer: "务必确保在配置文件中把国外非国内名单域名（例如 `geolocation-!cn`）指派走**带代理节点转发的远程 DoH 或由远端节点直解（Fake-IP 下自动带去远端节点由落地机自己解！）**，同时绝不把 `8.8.8.8` 之类国外服务器硬塞在会直接从你本地物理宽带发出去的直连引导栏上；并保持本地计算机禁用未经代理托管的原生 IPv6 接口！具体可直接套用标准模板 /guides/dns-config/。"
relatedLinks:
  - label: "实战模板：可直接套用的稳妥 Clash DNS & Fake-IP 配置"
    href: "/guides/dns-config/"
  - label: "底层知识：DNS 防污染与 Fake-IP 机制原理解析"
    href: "/network/dns-principle/"
  - label: "已连接上却打不开网页综合排障"
    href: "/troubleshooting/connected-no-internet/"
  - label: "TUN 虚拟网卡异常修复（含 dns-hijack 失败）"
    href: "/troubleshooting/tun-mode-failure/"
---

## 三种典型 DNS 异常场景快速对应排查表

当屏幕上出现解析相关报错时，先根据故障波及的“网页对象”直接定性：

| 故障报错具体表现 | 真实背后的错误发生机制 | 最迅速针对性修复动作 |
|---|---|---|
| **所有或绝大多数海内外网站偶尔集体弹窗：`ERR_NAME_NOT_RESOLVED`** | 1）浏览器自带安全 DNS 抢答超时；<br>2）代理端 `default-nameserver` 或 `nameserver` 误配死国外不可达 DNS（例直连填了 8.8.8.8）引发查询阻断；<br>3）开启 TUN 模式时配置漏了 `dns.enable: true` 或 53 端口被别的插件死占 | 1）**关闭 Chrome/Edge 内置安全 DNS**；<br>2）核查配置引导与直连 DNS 为 `223.5.5.5` / `119.29.29.29`；<br>3）刷新系统及浏览器旧缓存 |
| **海外谷歌正常，一打开微信文件传输、公司内网、NAS、校园网验证页报错找不到** | 开启了 `Fake-IP` 后未在 `fake-ip-filter` 跳过私有内网或国内系统探测后缀，错拿了假 IP `198.18.0.x` 送出去 | 进覆写补充 `fake-ip-filter` 放行公司及局域网域（`+.company.com` / `*.lan`），或切回 **`redir-host`** 真实解析模式 |
| **国内域名全部快得飞起，唯独特定外网（如 AI/流媒体）报错地域错乱、打不开或命中“送中”污染IP** | 1）海外域名发生了 **DNS 泄漏**，在本地国内宽带下先问了一遍被污染或拿错了国内 CDN 地址；<br>2）`proxy-server-nameserver` / `nameserver-policy` 配置混乱 | 确保非国内流量在 `Fake-IP` 下交由远端节点解析，或明确挂靠加密节点拉取境外 DoH；关停本地泄露的未托管 IPv6 |

---

## 必备排障与刷新缓存命令工具箱

修改或更正 DNS 配置后，**极多人经常忘掉“清掉旧残留脏缓存”这一步，于是误以为刚改的正确配置没效果**！按照各自平台一键冲洗并复测：

### 1. Windows 刷新清理缓存与重置网络 DNS 栈

```powershell
# 清理本机操作系统 DNS 解析缓存在内存中的旧错误或污染地址
ipconfig /flushdns

# 验证某域名的当前本机默认系统解析状态（注意：仅开系统代理时这里走本地路由器 DNS；开了 TUN 会显示 198.18.x.x）
nslookup github.com
```

### 2. macOS 与 Linux 清理本机解析缓存

```bash
# macOS (Sonoma / Sequoia / Ventura 通用刷新指令)
sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder

# Linux (使用 systemd-resolved 发行版如 Ubuntu 22.04/24.04)
sudo resolvectl flush-caches
```

### 3. 清除 Chrome / Microsoft Edge 浏览器内置独立 DNS 缓存

桌面现代浏览器在内存里还藏着一套独立于 Windows 系统之外的二级缓存！
- 在浏览器地址栏敲入 **`chrome://net-internals/#dns`**（Edge 输 **`edge://net-internals/#dns`**），点击画面中的 **`Clear host cache`** 按钮；
- 紧接着左侧点选 **`Sockets`** → 点击 **`Flush socket pools`**，彻底断开僵死的错误旧连接通道！

如果确认浏览器及配置表都已经全按 [标准 DNS 配置模板](/guides/dns-config/) 对齐且缓存也清完，依然全站完全转圈无响应，则需结合排查是不是 [TUN 虚拟网卡冲突](/troubleshooting/tun-mode-failure/) 或整个出口网络遭到阻断拦截（转 [全部节点超时指南](/troubleshooting/node-timeout/all-nodes-timeout/)）。
