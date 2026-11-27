---
title: "TUN 模式全面教程：什么是虚拟网卡模式？如何安装服务权限并避免驱动路由冲突"
description: "一文彻底搞懂为什么浏览器开代理通网、CMD终端 Git/Curl/Docker/UWP 应用却依然报错？手把手教你在 Windows/macOS/Linux 安全开启 Clash Verge / v2rayN TUN 模式及冲突排除。"
h1: "TUN 虚拟网卡模式完全教程：工作原理、权限服务配置与防断网冲突指南"
quickAnswer: "「TUN（网络隧道虚拟网卡）模式」通过在操作系统底层虚拟出一块与真实物理网卡并排的软件网卡（如 Windows 的 `Wintun`、macOS 的 `utun`），强制接管设备上的**所有进程 TCP 与 UDP 流量**（包括那些死活不读 Windows 系统 HTTP 代理设置的高冷命令行 `git/curl/docker/npm`、游戏和桌面客户端）。但高权限伴随两大常见坑：1）在 **Clash Verge Rev** 必须先去设置里成功安装开启 **`Service Mode（服务模式）`（出现绿地球图标）**，否则 TUN 拨开立刻弹回失效；2）**开 TUN 时严禁电脑里同时运行任何网游加速器或公司 VPN**，多网卡打架路由表冲突必全网瘫痪！"
categoryLabel: "TUN 模式"
subTopic: "TUN 模式"
pubDate: "2026-11-27"
updatedDate: "2026-11-27"
author: "链接排障核心系统组"
reviewer: "商业合规与数据审校组"
sources: ["Mihomo/sing-box TUN 文档", "clients/clash-verge/windows", "troubleshooting/tun-mode-failure"]
tags: ["TUN模式", "Clash TUN", "TUN模式无法启动", "虚拟网卡代理"]
audienceLevel: "intermediate"
schemaType: "HowTo"
order: 7
faqs:
  - question: "如果我平时只用 Chrome / Edge 浏览器上外网，到底需不需要长期打开 TUN 模式？"
    answer: "完全不需要，甚至不推荐普通纯粹网页用户长期硬开着 TUN！仅开普通的「**系统代理（System Proxy）**」对系统稳定性干涉最小、不会和任何国内客户端或者企业连接起冲突、且省去系统级虚拟网卡数据包封装转发开销。**只有下面这几种人有明确必要切开 TUN**：1）终端开发用 Git/Curl/Docker/Python SDK 需要全局终端直连感不想敲代理环境变量；2）使用了死不走系统代理的桌面软件或 UWP（微软商店 App）以及游戏大厅匹配校验 UDP；3）排查浏览器内个别扩展乱抢端口想要直接底层统一拦截接管。"
  - question: "在 Windows 的 Clash Verge Rev 主页把「TUN 模式」往右拨开，结果不到一秒它自己弹回关闭状态、甚至右下角弹窗报错 Permission Denied 怎么办？"
    answer: "99% 是因为还没有授予底层内核操作 Windows 网络虚拟网卡接口的系统管理员服务权限！解决动作只需 20 秒：点击软件左侧 **「设置（Settings）」** → 下拉找到 **「Clash 设置 / 系统设置」中的 `服务模式（Service Mode）`** → 点击右侧齿轮/安装按钮（Windows 会弹出管理员 UAC 授权提示框点“是”），看到 **服务模式右边变成绿色地球或「已安装运行中」图标**之后，再切回主页拨动 TUN 开关瞬间稳稳亮绿锁定！（若使用 v2rayN 则直接右键管理员权限启动再勾底部 Enable Tun）。"
  - question: "打开 TUN 模式以后，虽然命令行终端和外网能连，但公司内部系统域名或者本机局域网共享 NAS 突然访问不了了怎么修？"
    answer: "极其典型的 **TUN + Fake-IP 内网直连未跳脱碰撞**！开 TUN 的前提往往伴随启用 `Fake-IP` 来解决内核捕获纯 IP 数据包无法回推原域名的大难题；但如果没在配置文件里的 **`fake-ip-filter`** 放行公司内部私有域后缀（例如 `*.company.local`、`*.lan`），DNS 会把内网系统解析成一个 `198.18.x.x` 假地址扔去境外机场节点，肯定找不到！把内网域名加进滤表或者加清 `IP-CIDR,192.168.0.0/16,DIRECT` 即可恢复！详见 /guides/dns-config/。"
  - question: "打开 Clash Verge TUN 模式之后连百度和所有国内网页瞬间一齐全部彻底打不开（DNS 转圈断网）是什么原因？"
    answer: "四大典型诱因排查：1）电脑此时开着其他游戏加速器（UU/雷神）或者 Docker / 企业 VPN 产生了路由死锁环回——先关掉所有其他虚拟网卡软件；2）配置文件里面 **漏写了或配置错了 `dns.enable: true` 与 `dns-hijack: ['any:53']`**，使得原本通过 TUN 劫持过来的普通 DNS 请求找不到内建 DNS 引擎处理直接失联；3）在 Linux/Mac/Windows 上 `tun.stack` 协议栈（`gvisor` vs `system` vs `mixed`）跟当前防毒防火墙驱动打架（在 Clash Verge 高级 TUN 设置里把 `stack` 尝试换切为 **`mixed`** 或 `gvisor` 往往立好）；4）极端防火墙杀软直接阻断了虚拟网卡 `Wintun` 接口流量。"
relatedLinks:
  - label: "TUN 虚拟网卡报错、打架与全面断网专项修复"
    href: "/troubleshooting/tun-mode-failure/"
  - label: "DNS 与 Fake-IP 配置配套修正清单"
    href: "/guides/dns-config/"
  - label: "System Proxy 系统代理与终端变量轻量平替"
    href: "/guides/system-proxy/"
  - label: "VPN 与代理架构到底哪层不一样？"
    href: "/vpn/vpn-vs-proxy/"
---

## 三句话看清「系统代理」与「TUN 模式」的本质差异

- **系统代理（System Proxy）**：软件在本地监听一个端口（比如 `127.0.0.1:7897`），再礼貌地给 Windows/Mac 登记一句“谁想出国请主动往 7897 端口发包”。**听话的软件（Chrome/Edge/Firefox）会走，不听话的软件（命令行终端、微软商店 UWP、Python、各种游戏工具、桌面 Electron 某些无代理支持工具）根本不理它，继续裸连出去超时报错。**
- **TUN 模式（虚拟网卡全局强接管）**：直接借助系统驱动权限创建一块真实可见的“虚拟网卡”并在操作系统底层路由表接管全部默认外流（同时把 `dns-hijack` 挂起拦下一切 DNS）。**哪怕软件再不听话再高冷，数据包想离开电脑硬件网卡之前都必定一刀切落进 Mihomo/sing-box 引擎内部，经过智能 Rule 规则和 Sniffer 分流后再决定放行直连还是走代理节点！**

---

## 开启并调优 TUN 模式的完整标准化工程步骤

### 1. 授权后台底层驱动（以最流行的 Clash Verge Rev 为例）

1. 确保本地电脑没有开着任何其它游戏加速器或者旧版本第三方代理，将客户端完整安装于纯英文目录；
2. 点击软件左侧 **「设置」→ 找到 `服务模式（Service Mode）` → 点安装（Install）** 并通过系统管理员弹窗确认，直到状态点亮为正常运行（若报错安装失败，检查杀毒卫士如火绒/360 是否强行阻拦了服务注册）；
3. 核对右侧 「**TUN 模式设置**」 内部关键基础字段：
   ```yaml
   tun:
     enable: true
     stack: mixed          # 建议 mixed 或 gvisor：兼顾速度与避免 Windows 部分安全防火墙拦截 system 栈
     auto-route: true      # 自动配置全局系统底层路由劫持
     auto-detect-interface: true # 自动绑定真实物理主出口网卡，极端关键！防止流量走入自己内建死循环！
     dns-hijack:
       - "any:53"          # 劫持全设备向外部发出的传统明文 DNS 查询交由核心统一分流防泄漏
   ```
4. **必须同时确认 `dns.enable: true` 已启用且匹配合理解析分流**！绝对不能开着 TUN 模式却把内置 DNS 模块禁用掉，否则系统 DNS 失去接管出口会立即全网转圈。

### 2. macOS 与 Linux 下的特殊权限注意

- **macOS**：首次开启系统级 `utun` 挂载同样需用户输入系统登录开机密码授权后台 helper 组件（注意部分极严格企业管控工作 Mac 可能在 MDM 策略下限制系统网络扩展挂载，此时退而用传统系统代理 + 终端手动 export 代理环境变量更稳）；
- **Linux**：桌面版可同样走服务授权开启，如果运行的是自定义二进制 Mihomo/sing-box，需为二进制执行文件赋予网卡操作权限（如 `sudo setcap cap_net_admin,cap_net_bind_service=+ep /usr/local/bin/mihomo`）并注意放行本机 Docker 网桥（`172.16.0.0/12`）与宿主机通讯不被 TUN 劫走死锁。

---

## 开启 TUN 后依然遇到问题？对照三分钟应急排除法

1. **一开 TUN 整个电脑彻底上不了网（包含国内站点）**：立刻把主页 TUN 开关拉回关停，确认是否恢复网路；然后排查上述核心配置的 `dns.enable`、`auto-detect-interface: true`、以及是否开着加速器抢驱冲突（直接参见 [TUN 模式异常专项修复](/troubleshooting/tun-mode-failure/)）；
2. **国内网和百度通了，某些外网域名或内网服务死活打不开**：八成落在 DNS 环节与 `Fake-IP` 规则名单设置不齐，对照下一篇 [Fake-IP 与 DNS 配置模板](/guides/dns-config/) 加进内网放行名单即愈！
3. **不想开 TUN 这么重，只要临时给 PowerShell 或 Bash 拉一次 `git clone`**：记住其实不用折腾虚拟网卡，直接在终端里临时粘贴一句 `set https_proxy=http://127.0.0.1:7897`（具体详见 [系统代理与终端变量管理指南](/guides/system-proxy/)）一样极其丝滑清爽。
