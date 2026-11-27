## 一、新手首次使用完整路径总览（从零到稳定连接）

无论您使用 Windows、macOS、Android 还是 iPhone，初次部署跨境代理服务的核心路径永远只有固定的五个阶段。切忌跳过前序准备盲目修改高级 DNS 或覆写脚本：

1. **使用前准备**：确认设备系统版本与芯片架构（x64 vs arm64）、核对设备系统时间已启用自动同步、并确认手头服务商属于「开放第三方订阅」还是「官方专属客户端」。
2. **安装正版客户端**：仅从项目官方 GitHub Releases 或外区官方 App Store 获取安装包（见[客户端安全下载指南](/guides/client-install/)）。
3. **获取并导入订阅**：在服务商官网复制对应格式订阅地址，在**关闭本地旧代理**的状态下导入客户端。
4. **设置分流模式并开启代理**：将工作模式设为 **Rule（规则分流）**，开启「系统代理」或按需开启「TUN 模式」。
5. **结果验证与备份**：测试海外网页连通性、检查客户端「连接面板」是否按规则分流国内直连，并做好配置备份与备用防失联记录。

---

## 二、四大主流操作系统配置路线速览

不同系统平台的权限模型与下载渠道差异很大，本页梳理核心操作路线；点击对应链接可直达带完整截图步骤的[三级专项教程](/clients/)：

### 1. Windows 10 / 11 配置路线
- **软件选择**：新手首选 [Clash Verge Rev](/clients/clash-verge/windows/)（Mihomo 内核），多协议/单节点玩家选 [v2rayN](/clients/v2rayn/) 或 [FlClash](/clients/flclash/)。
- **关键前置**：确认系统已含 WebView2（Clash Verge）或 .NET 8 Desktop Runtime（v2rayN）。
- **核心操作**：订阅页粘贴 Clash URL → 代理页切为 `Rule` → 设置页打开 `系统代理`（如需让终端 `git/curl` 也走代理，先点击安装 `Service Mode 服务模式` 再开启 `TUN`）。

### 2. Android 安卓配置路线
- **软件选择**：通用 Base64 订阅首选 [v2rayNG](/clients/v2rayng/)；Clash YAML 订阅首选 [FlClash](/clients/flclash/)；全格式懒人选 [Hiddify](/clients/hiddify/) 或 [Karing](/clients/karing/)（**严禁从 Google Play 安装同名 NekoBox**）。
- **关键保活**：导入订阅并启动开关后，务必进入系统设置把该客户端电池策略改为 **无限制**，并在多任务后台锁定防止锁屏断流。

### 3. iPhone / iPad (iOS) 配置路线
- **软件选择**：外区 App Store 买断优选 [Shadowrocket](/guides/shadowrocket-guide/) 或 Stash；免费合法备选 [Karing](/clients/karing/) 或 [Streisand](/clients/streisand/)。
- **安全红线**：借用或使用外区 Apple ID 时**只能登录 App Store 商店，绝不能登录手机主设置里的 iCloud**。
- **核心开关**：打开小火箭首页务必把「全局路由」设为 **配置（Config）**，避免误选全局代理耗光国内流量。

### 4. macOS 苹果电脑配置路线
- **架构核对**：左上角 `关于本机` 区分 Apple Silicon（M1–M4 下载 `arm64`）与 Intel（下载 `x64`）。
- **首次放行**：开源软件拖拽进应用程序后若提示未公证，前往「系统设置 → 隐私与安全性」点击「仍要打开」，开启 TUN 时输入开机密码授权。

---

## 三、核心配置概念一图读懂（不抄全文、直击关键差异）

### 1. 代理模式：`Rule` vs `Global` vs `Direct`
- **Rule（规则分流 · 日常唯一推荐）**：国内域名与大陆 IP 走 `DIRECT` 直连不耗流量，海外网站、AI 与流媒体走对应节点策略组。
- **Global（全局代理 · 仅作临时排障）**：全电脑所有流量强制绕道海外节点，会导致微信/淘宝/国内网盘降速且迅速耗尽流量。
- **Direct（全局直连）**：完全不经过代理节点转发，用于对照排查。详见 [分流规则说明](/guides/routing-rules/)。

### 2. 系统代理 vs TUN 虚拟网卡模式
- **系统代理**：在 `127.0.0.1:7897`（或 `10808`）监听本地端口，浏览器按设置接入，但命令行终端与部分桌面客户端不读取系统代理。
- **TUN 模式**：在内核态建立虚拟网卡接管全系统三层流量，彻底解决 CLI/游戏/桌面 App 无法走代理的问题。但注意**开启 TUN 时务必关闭其他加速器，并保证 YAML 内 `dns.enable` 为 `true`**。详见 [TUN 模式配置教程](/guides/tun-mode/)。

### 3. DNS 配置（Fake-IP vs Redir-Host）与 AI 策略组
- 日常使用保留订阅默认的 **Fake-IP** 即可提速；若公司内网 VPN、NAS 域名或 Docker 出现网段冲突（`198.18.0.0/16`），可在设置切换为 **Redir-Host** 或将内网域加入 `fake-ip-filter`。详见 [DNS 配置教程](/guides/dns-config/)。
- 使用 ChatGPT/Gemini 时，建议在「代理」页面单独找到 `OpenAI / AI` 策略组，将其手动指向日本、新加坡或美国节点，不要跟着主组停留在香港。详见 [Clash 配置进阶教程](/guides/clash-config/)。

---

## 四、订阅更新、多设备同步与配置验证检查法

1. **订阅更新原则**：自动更新周期设为 `12–24 小时`；若原有节点全失效导致更新超时，先**关闭系统代理与 TUN 开关**再点更新。
2. **多设备协同**：确认所属机场支持的在线 IP 数量与订阅开放性，不要在公开场合分享截图暴露包含 Token 的订阅链接。详见 [多设备指南](/guides/multi-device/) 与 [配置备份指南](/guides/subscription-backup/)。
3. **三步验证配置已真正生效**：
   - **看延迟**：真连接/URL 测试出现绿色或橙色毫秒数字（非全部 `-1/Timeout`）。
   - **看分流**：打开国内视频站时连接面板显示 `DIRECT`，打开海外网站时显示对应节点名称。
   - **看稳定性**：确认电脑托盘退出客户端后浏览器仍能正常访问国内网页（无残留系统代理死锁）。

如操作过程中遇到任何报错，可直接进入 [故障排查中心](/troubleshooting/) 或 [五步交互式诊断台](/diagnostics/) 快速定位。
