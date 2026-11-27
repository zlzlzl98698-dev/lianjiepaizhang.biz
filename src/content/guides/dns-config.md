---
title: "Clash DNS 与 Fake-IP 配置教程：防泄漏、修复内网域名失效及稳妥配置范本"
description: "手把手教你配置 Mihomo / Clash Verge Rev 的 DNS 规则与 Fake-IP 白名单：解决打开 TUN/Fake-IP 后公司内网 OA、路由器管理域名及国内服务失效问题，告别 DNS 泄漏与解析超时。"
h1: "Fake-IP 与代理 DNS 实战配置教程：稳妥配置文件范本与内网冲突修复"
quickAnswer: "一份稳妥不掉链的代理 DNS 配置必须兼顾三个核心目标：**1）国内域名直发阿里云/腾讯加密 DoH，保障秒级极速不绕路；2）境外域名使用可信 DoH 或随加密节点在远端解析，防止污染及泄漏；3）在开启高性能 `Fake-IP (198.18.0.1/16)` 模式时，务必配置完整的 `fake-ip-filter` 跳过名单**，放行企业内网后缀（`.lan` / `.local` / 公司私有域）、Windows 联网状态检查域以及国内生态服务（微信/腾讯会议/校时 NTP）。若只求彻底省心且极高内网兼容度，改回 `redir-host` 模式亦同样清晰稳定。"
categoryLabel: "DNS 配置"
subTopic: "DNS 配置教程"
pubDate: "2026-11-27"
updatedDate: "2026-11-27"
author: "链接排障核心系统组"
reviewer: "商业合规与数据审校组"
sources: ["Mihomo 官方 DNS 规范", "network/dns-principle 原理", "troubleshooting/dns/resolution-failure"]
tags: ["DNS配置", "Clash DNS", "Fake-IP教程", "DNS解析问题", "内网域名无法访问"]
audienceLevel: "technical"
schemaType: "HowTo"
order: 8
faqs:
  - question: "机场自带下发的默认订阅配置文件里一般已经配好 DNS 了吗？我什么时候才需要自己去改它？"
    answer: "绝大多数现代主流开放订阅品牌下发到 Clash Verge Rev 的默认配置里**已经自带了标准稳妥的 DNS 区块**，普通日常看网页、视频不用手痒去乱改！只有遇到下面三种特定情况时你才需要借助覆写（Script/Merge）来定制 DNS：1）打开 TUN + Fake-IP 后发现**打不开公司内网系统、NAS（如 `.local` / 私有域）或路由器管理界面**；2）某些国内宽带环境下机场默认塞入的某个外国安全 DoH 地址连接极其卡顿需要换源或调顺优先级；3）运行高敏感 AI（Gemini/Claude）前发现本机发生了直连 DNS 泄漏需要精准分流兜底。"
  - question: "我在开启 `Fake-IP` 后用 `nslookup` 或者 `ping google.com` 测出来返回的全是 `198.18.0.x` 地址，这是我的代理中毒了吗？"
    answer: "完全不是中毒！恰恰相反，看到 `198.18.0.x` 说明你的 Clash/Mihomo `Fake-IP` 模式正在 **100% 正常工作运转**！`198.18.0.0/15` 是 IANA 官方划定的基准测试专用保留网段，不会被任何真实互联网网站占用。Mihomo 内核给你塞进这个假 IP 仅仅是为了骗本地操作系统别等远方 DNS 解析、立刻把请求包发进内核，内核拿到请求后再把真实域名顺着节点打包到境外由远端去解析真正地址，大大缩短了首包延迟！"
  - question: "如果我在公司开企业内网 VPN 或者连家里私有 NAS 域名的域名，不想进 `198.18.0.x`，怎么配置跳过最快？"
    answer: "在配置里的 `dns.fake-ip-filter` 列表中追加你需要保留“真实返回 IP”的精确域名或后缀通配符（例如 `\"+.internal.company.com\"`、`\"*.lan\"`、`\"*.local\"`），只要匹配上这条过滤清单的查询，内核就不会回给你假地址 `198.18.0.x`，而是踏踏实实按内网或直连 DNS 去问回来真实的 `192.168.x.x` 或 `10.x.x.x` 地址！具体可照搬下文范本追加覆写。"
  - question: "Chrome / Edge 浏览器里的“安全 DNS”开着好，还是关闭交由 Clash 内核统一处理好？"
    answer: "**明确建议关闭浏览器自带的安全 DNS（Use secure DNS）**！如果浏览器独自私下跑 DoH，它查询的结果不会经过客户端的 `Fake-IP` 与内核分流表，甚至有可能抢答成无效地址或与客户端代理端选出的不同区 CDN 产生严重碰撞；统一关闭并交由底层代理核心的 `dns` 模块协调是最干净毫无争议的配置方案。"
relatedLinks:
  - label: "底层剖析：Fake-IP 与 Redir-Host 机制工作原理"
    href: "/network/dns-principle/"
  - label: "DNS 解析错误与无法上网完整排查步骤"
    href: "/troubleshooting/dns/resolution-failure/"
  - label: "TUN 虚拟网卡配置与防环路指南"
    href: "/guides/tun-mode/"
  - label: "Clash Verge Rev 全局 Script 覆写入门"
    href: "/guides/clash-config/"
---

## 一份经过大量环境验证的 Mihomo 稳妥 `dns` 核心配置参考范本

如果你正在使用 [Clash Verge Rev](/clients/clash-verge/) 等 Mihomo 核心前端自行定制配置，下面这段配置范本融合了「防污染、防死锁、内网穿透放行、Fake-IP 加速与真实国内外加密分离」五项最佳工程实践：

```yaml
dns:
  enable: true
  listen: 0.0.0.0:1053
  ipv6: false                  # 如非明确需要 IPv6 建议先关，防大量软件/Netflix/Gemini IPv6 直连泄漏报错
  enhanced-mode: fake-ip       # 如极度依赖本地真实解析或内网极其复杂无法一一列举时，可临时改为 redir-host
  fake-ip-range: 198.18.0.1/16

  # 1. 核心关键：跳过 Fake-IP 返回真实 IP 的名单（必须含常见连通检测、校时、本地网与公司内网后缀）
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "*.arpa"
    - "time.*.com"
    - "ntp.*.com"
    - "+.msftconnecttest.com"
    - "+.msftncsi.com"
    - "localhost.ptlogin2.qq.com"
    - "+.srv.nintendo.net"
    - "+.stun.*.*"
    - "+.battlenet.com.cn"
    # ↓ 如需放行公司内网办公 OA 或自家 NAS 私有域名，在此追加（支持 +.company.cn）

  # 2. 用于解析机场节点服务器域名本身的最底层干净引导 DNS（必须是纯国内高稳 IP，严禁写国外 DoH 死循环！）
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29

  # 3. 常规默认与国内直连走高稳阿里/腾讯 DoH
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query

  # 4. 境外域名策略分流 / 安全加密外网查址池（配合 proxy-server-nameserver 使用避免回环）
  proxy-server-nameserver:
    - https://dns.alidns.com/dns-query
  nameserver-policy:
    "geosite:cn,private":
      - https://dns.alidns.com/dns-query
      - https://doh.pub/dns-query
    "geosite:geolocation-!cn":
      - "https://dns.cloudflare.com/dns-query#🚀 节点选择"
```

*(核心工程注解：请注意上面 **`default-nameserver` 与 `proxy-server-nameserver` 的绝对意义**——在客户端刚开机还没拨通海外节点时，它必须先把机场中转服务器的域名翻译成 IP 地址！如果那里写了一个必须挂代理才能打开的国外 Google `8.8.8.8`，就变成了“没有代理连不上 DNS，连不上 DNS 又拨不通代理”的死锁死局！所以引导层必须保留纯正 `223.5.5.5` 等极速物理可达节点。)*

---

## 改完配置文件却没生效？记得做完这两收尾动作

1. **在客户端内刷新/重载配置核心**：点选配置修改并保存后，在 Clash Verge Rev 菜单执行一次重启或重载配置让新表加载进内存；
2. **彻底冲洗操作系统和浏览器的旧 DNS 缓存**：很多时候其实配置早就改对了，只是 Windows 或者 Chrome 内存里还攥着五分钟前报错的那条污染脏结果！
   - Windows 管理员命令：`ipconfig /flushdns`
   - macOS 终端命令：`sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder`
   - Chrome/Edge 清理：地址栏输入 `chrome://net-internals/#dns` 点击「**Clear host cache**」。

如果按上述调整完依然报错 `ERR_NAME_NOT_RESOLVED` 或出现域名根本解不开故障，立刻跳转查看专项诊断指引：[DNS 解析错误排查全流程](/troubleshooting/dns/resolution-failure/)。
