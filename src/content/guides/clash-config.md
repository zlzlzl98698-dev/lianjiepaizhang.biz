---
title: "Clash 配置教程：Clash Verge Rev 与 Mihomo 模式、策略组与全球覆写脚本完全指南"
description: "手把手掌握 Clash Verge Rev / FlClash 配置核心：Rule/Global/Direct 三大代理模式差异、Select vs URL-Test vs Fallback 策略组用法及如何用本地 Script/Merge 覆写避免订阅刷新被冲掉。"
h1: "Clash 配置教程：模式切换、策略组逻辑与覆写模板进阶（Clash Verge Rev / Mihomo）"
quickAnswer: "配置 Clash 系现代客户端（**Clash Verge Rev / FlClash / Stash / OpenClash**）只需吃透三个核心机制：1）**工作模式一律常驻 `Rule（规则分流）`**（仅测试排障或公网 Wi-Fi 隐私加密才切 Global，绝不把微信网盘拉去海外转圈）；2）分流组别盲选 `Load-Balance`，日常主力可用 `Select` 手选或 `Fallback` 自动容灾，**AI 对话分组固定锁死单节点禁跳 IP**；3）**千万别直接硬改服务商下发的主配置 YAML 文件**（每次更新订阅都会被全量覆盖！）——应使用 Clash Verge Rev 内建的 **全局扩展覆写（Script/Merge）** 追加自己的自定义内网直连和正则排高倍率规则。"
categoryLabel: "Clash 配置"
subTopic: "Clash 配置教程"
pubDate: "2026-11-27"
updatedDate: "2026-11-27"
author: "链接排障客户端教程组"
reviewer: "商业合规与数据审校组"
sources: ["Mihomo 官方文档规范", "clients/clash-verge/windows 实操", "guides/routing-rules"]
tags: ["Clash配置", "Clash配置教程", "Clash Verge Rev", "Clash规则配置"]
audienceLevel: "novice"
schemaType: "HowTo"
order: 3
faqs:
  - question: "每次改完节点或者添加了一条内网公司的域名直连规则，一点击「更新订阅」怎么全被洗回原样白改了？"
    answer: "因为你改的是机场后端下发缓存下来的临时订阅文件本身——只要刷新订阅，客户端就会从机场官网拉回来一份全新覆盖旧文件！**正确做法是使用 Clash Verge Rev 左侧「订阅（Profiles）」页面的「全局扩展配置（Merge / Script）」**（或者单个订阅右键进入的专属覆写模块），把自己的增量规则和脚本单独放在覆写层里！这样不管服务商怎么更新节点列表，你的私人自定义分流永远自动无缝注入生效。"
  - question: "Clash 主界面的「Rule 规则 / Global 全局 / Direct 直连」三种模式到底什么情况下该切换？"
    answer: "99.9% 的日常时间请纹丝不动放在 **`Rule（规则模式）`**！在这个模式下所有国内外知名网站、App 和内网地址毫秒自动区分路由。只有两种特殊时候会暂时改一下：1）怀疑自己节点规则文件漏写了某个极其偏门的境外科研站打不开，切到 **`Global（全局模式，并注意去对应 GLOBAL 分组选定具体节点而非留成 DIRECT！）`** 做 10 秒对照排查；2）人在国外酒店连公共不加密 Wi-Fi 需要连国内服务顺便加密本地传输通道。"
  - question: "打开了 `Global（全局模式）` 之后还是上不了外网，甚至提示全部直连？"
    answer: "极其经典的 Clash 新手乌龙！切换到 `Global（全局）` 模式后，很多人以为软件自动找个香港节点连上了——实际上右侧节点列表顶部会多出来一个叫 **`GLOBAL`** 的专门总组，它初始出厂默认选中的是 **`DIRECT`（直连）**！你必须点进 `GLOBAL` 这组里手动选定一个有效海外节点，全局模式才真正走代理。"
  - question: "我的策略组里面看到有 `Select`、`URL-Test`、`Fallback`、`Load-Balance`，平时各自用在什么地方合适？"
    answer: "对应不同性格的业务需求：**`Select（手动选）`** 适合看 Netflix 或聊 Claude/ChatGPT，选好某台稳节点就死死稳在那里不乱换；**`Fallback（故障转移）`** 最适合写代码和重要远程办公——按从上到下排序优先挂第一台稳定香港节点，**唯有它彻底挂了断联才跳到第二台**，平时不瞎切换；**`URL-Test`** 隔一段时间选一次最便宜低毫秒点，适合日常无登陆敏感型随便浏览；**`Load-Balance`** 每条连接四处分发不同出口 IP，登录账户极易风控踢下线，普通人基本关闭不用！"
relatedLinks:
  - label: "Clash Verge Rev Windows 详尽图文安装与服务配置"
    href: "/clients/clash-verge/windows/"
  - label: "分流规则（Rule）写作与正则排高倍率实例"
    href: "/guides/routing-rules/"
  - label: "Fake-IP 与 DNS 配置实战模板"
    href: "/guides/dns-config/"
  - label: "Clash Verge 常见报错与闪退快速修复"
    href: "/clients/clash-verge/common-errors/"
---

## 三层入门到进阶架构（按学习深度渐进）

### 🟢 新手必会层：5 分钟改好三个核心按钮即平稳运行

1. **订阅激活后第一眼确认 `Rule` 模式**：去主界「代理（Proxies）」顶部确认为「规则（Rule）」而非「直连」或「全局」。
2. **手动把 `香港 01` 往后拨几号**：如果发现常用节点偶发卡顿，进主力策略组手动点一下序号偏后点的香港或新加坡低负载节点（别停在最拥堵第一行）。
3. **打开「系统代理」+ 配好「自动更新间隔」**：去「订阅」右键设置该配置每 `720` 或 `1440` 分钟自动刷新一次更新列表，平时开机自启开「系统代理」足矣。

### 🟡 进阶核心层：配置「覆写脚本（Override Script）」永久锁定个性化规则

当你想在所有节点上强制加入自己的两条小定制（例如：`company-oa.cn` 强制直连、或者自动禁止自动组挑进 `[2x]` 高倍率节点），直接改原文件刷新就丢。使用 **Clash Verge Rev 全局扩展脚本（JS Script）** 的轻量无痛写法如下：

```javascript
// Clash Verge Rev 全局扩展脚本精简安全示例
function main(config) {
  if (!config.rules) config.rules = [];
  // 在现有规则最顶端优先插入自定义内网/私有直连规则（避免走代理或 Fake-IP 冲突）
  const customRules = [
    "DOMAIN-SUFFIX,oa.company.internal,DIRECT",
    "IP-CIDR,192.168.0.0/16,DIRECT,no-resolve"
  ];
  config.rules = [...customRules, ...config.rules];
  return config;
}
```
*(要点：脚本只做最小增量追加 `rules` 数组，彻底保留服务商精心维护好的复杂节点集群和代理组结构，最不易破坏配置导致报错！)*

### 🔵 技术深入层：启用 Service Mode TUN、域名嗅探 `Sniffer` 与原生内核热升级

- **开启终端命令行及全应用接管**：去「设置 → Clash 设置 → 服务模式（Service Mode）」安装系统服务并看到图标亮绿后，激活主面板 「**TUN 模式**」 开关（详看 [TUN 虚拟网卡实战教学](/guides/tun-mode/)）。
- **启用 `Sniffer` 修复少数纯 IP 直连 App 不走规则问题**：如遇部分手机游戏或局域网应用直接使用硬编码 IP 地址绕过了域名查询，确保 Mihomo 配置下开启 `sniffer: { enable: true, parse-pure-ip: true }`，让内核凭 TLS SNI 头抓出目标真实域名精确路由。
- **定期稳健升级客户端与 Mihomo 内核**：尽量在原软件内置更新提醒且确认新版本未爆发大面积 Bug 时平稳推进；如遇升级后莫名报错崩溃，参照 [Clash 常见报错排查](/clients/clash-verge/common-errors/) 回滚核对脚本字段兼容。
