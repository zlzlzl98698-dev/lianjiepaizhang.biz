## 一、代理客户端是什么：严格区分客户端、内核、协议与服务商

很多新手在搜索软件或排障时容易产生混淆，把“下载了 Clash Verge”误以为就可以直接上网。在网络架构中，必须严格区分以下四个完全不同的技术层级：

1. **客户端软件（Client GUI）**：负责提供图形界面、订阅导入、节点切换按钮与系统代理开关的应用程序（例如 `Clash Verge Rev`、`v2rayN`、`Shadowrocket`、`FlClash`、`Karing`）。**所有开源第三方客户端本身都不含任何节点，无法单独翻墙或加速**。
2. **代理内核（Proxy Core）**：在软件后台真正执行加密解密、Fake-IP DNS 解析与分流路由转发的引擎（主要是 **`Mihomo`（原 Clash.Meta）**、**`sing-box`** 与 **`Xray-core`**）。
3. **网络协议（Protocol）**：客户端与服务端之间约定的通信报文封装规范（如 `VLESS`、`VMess`、`Trojan`、`Shadowsocks`、`Hysteria2`、`TUIC`、`AnyTLS`）。
4. **机场服务商（Provider）**：负责租赁机房、搭建跨境专线并向付费用户下发订阅链接的服务商（见[32 家机场品牌库](/brands/)）。

---

## 二、官方专属客户端 vs 第三方通用客户端对比

根据本站整理《第三方代理客户端》资料与 32 家品牌档案，客户端生态明确分化为两条路线：

| 对比维度 | 第三方通用开源/商业客户端 | 机场官方自研专属客户端 |
|---|---|---|
| **代表实例** | Clash Verge Rev、v2rayN、Shadowrocket、FlClash、Hiddify、Karing | 飞猫云、隐形人、Firefly、SOGO云、闪跃、全球云、灵猫网络（及光速云/梯子云自研端） |
| **使用方式** | 复制机场订阅 URL 导入后更新节点 | 下载官方 App 后用官网账号密码直接登录 |
| **跨平台与软路由支持** | **极强**：可自由接入 OpenWrt（OpenClash/PassWall2/Nikki）与 Linux 服务器 | **受限**：只能安装服务商提供的对应端 App，通常不支持第三方路由插件 |
| **分流与规则自由度** | 支持自定义 GeoSite、AI 定向策略组、本地脚本覆写 | 仅支持内置简化路由模式（智能分流/全局） |
| **迁移成本** | 极低：更换机场时保留软件直接替换订阅即可 | 较高：更换服务商需卸载并重新熟悉新软件 |

---

## 三、全平台操作系统 × 客户端兼容性对照矩阵

以下信息严格依据项目内《第三方代理客户端》资料与官方维护状态核实整理，覆盖桌面端、移动端与软路由六大环境：

| 操作系统 | 首选主流推荐客户端 | 备选与进阶客户端 | 本平台安装关键注意事项 |
|---|---|---|---|
| **Windows** | [Clash Verge Rev](/clients/clash-verge/)、[v2rayN](/clients/v2rayn/)、[FlClash](/clients/flclash/) | [Clash Nyanpasu](/clients/clash-nyanpasu/)、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/)、[Clash Mi](/clients/clash-mi/) | Clash Verge 需 WebView2 且开启 TUN 须先安装服务模式；v2rayN 需 .NET 8 运行时；Mihomo Party 维护状态需单独核实 |
| **macOS** | [Clash Verge Rev](/clients/clash-verge/)、[FlClash](/clients/flclash/)、[Surge Mac](/clients/surge/) | [Clash Nyanpasu](/clients/clash-nyanpasu/)、[v2rayN](/clients/v2rayn/)、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/)、[SFM](/clients/sing-box/) | **必须区分 Apple Silicon (arm64) 与 Intel (x64) 架构**；首次打开未公证开源软件需在隐私与安全性点击“仍要打开” |
| **Android** | [v2rayNG](/clients/v2rayng/)、[FlClash](/clients/flclash/)、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/) | [Clash Meta for Android](/clients/clash-meta-android/)、[sing-box (SFA)](/clients/sing-box/) | 手机多为 `arm64-v8a`；国产系统必须设后台无限制省电；**NekoBox 官方警告切勿使用 Google Play 第三方接管版** |
| **iOS / iPadOS** | [Shadowrocket](/clients/shadowrocket/)（付费）、[Karing](/clients/karing/)（免费） | [Stash](/clients/stash/)、[Quantumult X](/clients/quantumult-x/)、[Surge 5](/clients/surge/)、[Hiddify](/clients/hiddify/)、[Clash Mi](/clients/clash-mi/)、[Streisand](/clients/streisand/) | Shadowrocket/Stash/QX 需外区 App Store 付费购买；**严禁将共享 Apple ID 登录进系统 iCloud**；Potatso/OneClick 仅适传统旧协议 |
| **Linux** | [Clash Verge Rev](/clients/clash-verge/)、[FlClash](/clients/flclash/)、[v2rayA](/clients/v2raya/) | [v2rayN](/clients/v2rayn/)、[Clash Nyanpasu](/clients/clash-nyanpasu/)、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/)、[sing-box](/clients/sing-box/) | 分别对应 `.deb`（Debian/Ubuntu）、`.rpm`（Fedora/RHEL）与 `.AppImage`；无桌面服务器或 NAS 首选 **v2rayA** WebUI |
| **OpenWrt 软路由** | [OpenClash](/clients/openclash/)、[PassWall2](/clients/passwall2/) | [Nikki](/clients/nikki/)、[HomeProxy](/clients/homeproxy/)、[v2rayA](/clients/v2raya/) | 核对固件版本、CPU 架构与防火墙（fw3/fw4）；**Nikki 明确要求 OpenWrt 24.10+**；同一路由切勿同时启用两个代理插件 |

---

## 四、五大核心软件与内核专题导览

### 1. Clash Verge Rev 与 Mihomo 内核
已停更的 `Clash for Windows` 不再支持最新 `VLESS-Reality` 与 `Hysteria2` 协议且存在历史安全漏洞。[Clash Verge Rev](/clients/clash-verge/) 是社区接力维护的桌面主力，内置 [Mihomo](/clients/mihomo/)（即原 Clash.Meta）内核，支持通过“服务模式”稳定启用 TUN 虚拟网卡，支持 Script/YAML 覆写扩展。

### 2. v2rayN 与 v2rayNG
由 2dust 长期维护的经典开源生态。[v2rayN](/clients/v2rayn/) 在 7.x 后已支持跨平台（Windows/macOS/Linux），允许用户自由切换 `Xray-core`、`sing-box` 与 `Mihomo` 核心；[v2rayNG](/clients/v2rayng/) 则是 Android 上内存占用最低、后台最省电的选择之一（注：导入仅提供 Clash YAML 的机场时需用转换格式或改用 FlClash）。

### 3. Shadowrocket（小火箭）与苹果进阶矩阵
[Shadowrocket](/clients/shadowrocket/) 兼容几乎全部机场通用订阅和主流协议，是 iPhone 新手最稳妥的付费选择；进阶用户可按需求对比全原生 Clash 语义的 [Stash](/clients/stash/)、主打重写脚本的 [Quantumult X](/clients/quantumult-x/) 或具备网络抓包能力的 [Surge](/clients/surge/)；不愿付费则可选 [Karing](/clients/karing/) 或 [Streisand](/clients/streisand/)。

### 4. sing-box 全家桶与跨平台新锐
[sing-box](/clients/sing-box/) 以极低内存消耗与严谨的 JSON 规则体系成为新一代底座，不仅官方提供 SFA/SFI/SFM 全平台应用，还衍生出适合新手跨五平台使用的 [Hiddify](/clients/hiddify/) 与 [Karing](/clients/karing/)。

---

## 五、官方安全获取、订阅导入与高频配置错误预防

1. **严格核验官方获取来源（防木马供应链投毒）**：
   - 开源客户端没有任何官方中文收费网站！搜索结果前排的“clashverge官网”“v2rayn中文网”多为高仿挂马站点。请仅通过各详情页登记的官方 GitHub Releases 仓库或外区官方 App Store 获取。
   - 再次提示：**切勿从 Google Play 下载已遭第三方接管的 NekoBox**；亦勿从网盘下载陌生人打包的“集成节点绿色版”。
2. **订阅导入基础规范**：
   - 先关闭本地失效代理开关再点击更新订阅，避免回环超时；
   - 确认所复制的订阅类型（Clash YAML vs Base64 通用）与当前客户端内核匹配；
   - 日常模式务必设为 **Rule（规则分流）**，不要长期停留在 Global 全局模式。
3. **遇到启动报错与 TUN 异常的快速跳转**：
   - Windows 无法双击打开或内核报错 → [客户端无法启动与闪退修复](/troubleshooting/client-crash-launch/)；
   - TUN 开关点不开或开启后全机断网 → [TUN 模式与虚拟网卡异常排查](/troubleshooting/tun-mode-failure/)；
   - 订阅拉取提示 HTTP 403/404 → [订阅更新失败修复指南](/troubleshooting/subscription/update-failed/)。
