export interface ClientDeepProfile {
  subFormat: string;
  architectureNote: string;
  installSteps: string[];
  verifyCommandTitle: string;
  snippetLang: string;
  snippet: string;
  troubleshootingNote: string;
  brandFilterTag: 'reality_hy2' | 'ss_trojan_legacy' | 'multi_proto_universal' | 'router_heavy';
  extraFaqs: { question: string; answer: string }[];
}

export const CLIENT_DEEP_PROFILES: Record<string, ClientDeepProfile> = {
  'clash-verge': {
    subFormat: 'Clash / Mihomo YAML（支持覆写 Merge / JavaScript Script 扩展）',
    architectureNote:
      'Clash Verge Rev 基于 Tauri 轻量前端驱动 Mihomo 内核，通过本地服务模式（Clash Verge Service）申请高权限虚拟网卡，避免日常桌面软件长期使用管理员权限运行带来的提权安全暴露面。',
    installSteps: [
      '从 GitHub Releases 核对发行架构：Windows 主流选用 x64-setup.exe，macOS M 系列芯片必须选 aarch64.dmg，Linux Ubuntu/Debian 安装 .deb 包。',
      '进入「设置 → Clash 内核 → 服务模式」，完成系统服务安装与激活后再打开右侧「TUN 模式」开关，切勿仅靠开启系统代理指望接管 Docker 或终端 CLI 流量。',
      '导入开放第三方订阅的服务商链接后，在「订阅设置 → 扩展配置」绑定覆写文件以统一修复 Fake-IP 与内网私有段环回问题。',
    ],
    verifyCommandTitle: 'Clash Verge Rev 推荐全局覆写（Merge）关键片段与端口核验',
    snippetLang: 'yaml',
    snippet: `# Clash Verge Rev 全局 Merge 关键防护片段
mixed-port: 7897
allow-lan: false
mode: rule
log-level: warning
dns:
  enable: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  fake-ip-filter:
    - "*.lan"
    - "+.local"
    - "time.*.com"
    - "ntp.*.com"`,
    troubleshootingNote:
      '若 Windows 打开界面白屏或图标卡死，安装官方 Microsoft Edge WebView2 Runtime 即可恢复；macOS 初次打开报已损坏可对照本区 xattr 核查指南执行隔离属性移除；7897 端口冲突时检查残留的旧版 Clash for Windows 进程。',
    brandFilterTag: 'reality_hy2',
    extraFaqs: [
      {
        question: 'Clash Verge Rev 开启 TUN 模式后为什么局域网打印机或公司内网访问不到？',
        answer:
          '通常是 Fake-IP 默认地址池或私有域名未加入 fake-ip-filter，可在全局 Merge 覆写中添加 *.lan、*.local 及企业内网后缀走 direct，同时确认关闭了不必要的多网卡路由抢占。',
      },
    ],
  },
  mihomo: {
    subFormat: 'Mihomo 原生 YAML 配置文件（兼容 SRS 二进制规则集）',
    architectureNote:
      'Mihomo（原 Clash.Meta）本身是独立后台二进制代理内核而非桌面 UI。它在吞吐并发、Sniffer TLS 域名嗅探、VLESS-Reality、Hysteria2 以及 AnyTLS 现代传输协议上构成了当前绝大多数桌面端与软路由插件的技术基座。',
    installSteps: [
      '普通用户无需单独拉取 Mihomo 二进制包，通过 Clash Verge Rev、FlClash、Clash Mi 或 OpenClash 内核更新即可安全同步最新版本。',
      '无桌面 Linux 服务器或 Headless NAS 部署时，建议配合 systemd 托管单元文件并授予 cap_net_admin 网卡能力而非直接 root 裸奔。',
      '生产配置应迁移至 rule-providers `.srs` 编译二进制规则集，避免上万条文本 GEO 规则拖慢树莓派等低功耗设备冷启动速度。',
    ],
    verifyCommandTitle: 'Linux 非 Root 运行 Mihomo 内核授权与版本核验命令',
    snippetLang: 'bash',
    snippet: `# 授予 mihomo 二进制网卡管理能力（无需全程 sudo）
sudo setcap cap_net_admin,cap_net_bind_service=+ep /usr/local/bin/mihomo
# 校验配置语法并检查内核真实版本号
mihomo -v && mihomo -t -d /etc/mihomo -f /etc/mihomo/config.yaml`,
    troubleshootingNote:
      '排错重点集中在 GeoIP/GeoSite 数据库初次下载超时导致服务卡在启动前、以及企业内网恰好使用 198.18.0.0/16 地址段引发路由碰撞；可将 fake-ip-range 调整为 198.20.0.1/16 并改用本地离线 mmdb/mrs 文件。',
    brandFilterTag: 'reality_hy2',
    extraFaqs: [
      {
        question: '怎样判断机场节点是否真的需要 Mihomo 内核才能加载？',
        answer:
          '凡订阅中包含 VLESS-Reality、Hysteria2、TUIC v5 或 AnyTLS 节点的机场，原版已停更的 Clash Premium/CFW 内核都会直接解析失败，必须运行 Mihomo 1.18+ 或 sing-box 1.9+ 核心。',
      },
    ],
  },
  v2rayn: {
    subFormat: 'Base64 / SIP002 / VLESS URI / 订阅地址（支持跨核心翻译至 sing-box 与 Xray）',
    architectureNote:
      'v2rayN 7.x 起重构为 Avalonia 跨平台框架，最大技术优势在于“单界面多核心热切换”：可针对不同机场或单节点分别指派 Xray-core、sing-box 或 Mihomo 底层进程，同时精细控制入站端口（10808 SOCKS / 10809 HTTP）。',
    installSteps: [
      'Windows 平台务必提前安装 Microsoft .NET 8.0 Desktop Runtime，解压至不含中文及空格的固定路径（例如 C:\\Tools\\v2rayN\\）。',
      '导入服务商订阅后，进入「设置 → 核心类型设置」，确认对应协议分别调用了匹配的 Xray-core 或 sing-box 核心文件（避免老核心运行 Hysteria2 报错）。',
      '使用真连接延迟测速（Real Delay）替代简单 ICMP Ping 测试；开启 TUN 前需确认以管理员权限运行并放行防火墙规则。',
    ],
    verifyCommandTitle: 'v2rayN 端口映射与系统时间偏差快速排障指令（Windows PowerShell）',
    snippetLang: 'powershell',
    snippet: `# 检查 10808/10809 监听占用与本地时间偏差（VMess/TLS 严格校验时间 < 90s）
Get-NetTCPConnection -LocalPort 10808,10809 -ErrorAction SilentlyContinue
w32tm /query /status`,
    troubleshootingNote:
      '若订阅更新提示格式异常或节点导入为空，检查服务商是否仅返回 Clash YAML 而非 Base64 节点列表——v2rayN 对 Clash YAML 原生规则组导入能力有限，此时可在配置设置启用核心适配或与 Clash Verge Rev 搭配使用。',
    brandFilterTag: 'reality_hy2',
    extraFaqs: [
      {
        question: '为什么 v2rayN 里真连接测试全部显示 -1 ms 超时，而浏览器其实还能访问？',
        answer:
          '先检查核心类型设置与系统时间同步，再查看真连接测试目标 URL 是否在本地网络或上游节点侧被临时拦截，可切换真连接探测地址后重新校验单线程吞吐表现。',
      },
    ],
  },
  v2rayng: {
    subFormat: 'Base64 节点列表 / 单个分享链接（VLESS / VMess / Trojan / SS）',
    architectureNote:
      'v2rayNG 凭借极低后台内存驻留与原生 Xray-core（搭配 hev-socks5-tunnel 构建 Android VPNService 虚网卡），在国产定制 Android ROM 严苛后台杀进程环境中表现远比部分大型跨端框架更省电耐扛。',
    installSteps: [
      '从 GitHub 2dust/v2rayNG 官方仓库下载精确匹配手机 CPU 架构的 APK（绝大多数现代安卓手机为 arm64-v8a）。',
      '导入 Base64 订阅（若机场仅输出 Clash YAML 需在订阅地址末尾附加转换参数或改用 FlClash / Karing）。',
      '在系统「电池优化」中将 v2rayNG 设为“无限制/允许后台高耗电”，多任务视图加锁常驻防锁屏断连。',
    ],
    verifyCommandTitle: 'v2rayNG 手机端 ADB 架构核验与国产 ROM 分应用代理注意事项',
    snippetLang: 'bash',
    snippet: `# 若使用电脑调试线核对手机指令集架构（确认是否下载 arm64-v8a）
adb shell getprop ro.product.cpu.abi`,
    troubleshootingNote:
      '排查移动端连通时，最常见的误操作是在「分应用代理」白名单模式里漏选了系统下载管理、Google Play Services 或浏览器，导致仅某一个 App 能连而系统校验提示无网络。',
    brandFilterTag: 'multi_proto_universal',
    extraFaqs: [
      {
        question: 'v2rayNG 为什么不能直接解析部分机场发来的 Clash 配置文件？',
        answer:
          'v2rayNG 基于 Xray 生态面向节点级 URL/Base64 订阅设计，不解析 Clash YAML 的 proxy-groups 规则树。购买服务前先在面板确认是否提供 v2ray/通用格式链接，否则需使用订阅转换。',
      },
    ],
  },
  shadowrocket: {
    subFormat: '通用 Base64 / Clash / 托管规则 .conf 全格式自适配',
    architectureNote:
      'Shadowrocket 作为 iOS/iPadOS 生态普及率最高的网络调试工具，内置自研多协议核心与 Packet Tunnel Provider 拓展。它的优势是对机场非标订阅格式容错率极高，同时支持 HTTPS 解密、DNS 覆写与连接日志逐条审计。',
    installSteps: [
      '使用非中国大陆区 Apple ID 仅登录手机「App Store」商店购买并下载原版应用（严禁把任何共享账号输入手机主「设置」里的 iCloud）。',
      '点击右上角「+ → 类型选择 Subscribe」粘贴服务商通用订阅，打开「设置 → 订阅 → 打开时更新」避免长期使用失效域名。',
      '将首页「全局路由」保持在「配置（Config）」模式，仅排查疑难污染或突发封锁时临时切至「代理（Proxy）」核验。',
    ],
    verifyCommandTitle: 'Shadowrocket iOS 故障自查四步核对流程',
    snippetLang: 'text',
    snippet: `1. 全局路由确认 -> 保持「配置」模式（避免所有国内请求绕道海外或全直连失灵）
2. 订阅时间戳核对 -> 右滑订阅行强制 Update，确保无 403/过期域名缓存
3. 系统时钟校验 -> iOS「设置 -> 通用 -> 日期与时间」启用自动设置
4. 节点连通性日志 -> 点击底部「数据 -> 代理日志」核实实际握手失败错误码`,
    troubleshootingNote:
      'iOS 端遇上“连接图标在顶部亮起但完全打不开网页”时，优先清理本地 DNS 缓存、检查是否开启了「低数据模式」限制扩展进程后台续传，或打开代理日志看是否发生 TLS 握手阻断。',
    brandFilterTag: 'multi_proto_universal',
    extraFaqs: [
      {
        question: 'Apple Silicon 芯片 Mac 电脑上也能直接安装购买过的 Shadowrocket 吗？',
        answer:
          '可以。只要同一外区 Apple ID 在 iOS App Store 购买过 Shadowrocket，在 M1/M2/M3/M4 Mac 的 App Store「已购项目」切换至 iPhone/iPad 应用标签即可直接下载运行，但规则复杂场景桌面端仍推荐 Clash Verge Rev。',
      },
    ],
  },
  'sing-box': {
    subFormat: 'sing-box 原生 JSON（1.11+ / 1.12+ 强类型结构与 .srs 规则集）',
    architectureNote:
      'sing-box 是 SagerNet 打造的现代通用代理平台引擎（对应官方客户端家族 SFA / SFI / SFM），以极高内存利用率、纯 JSON 声明式路由表及原生支持 ShadowTLS、VLESS-Reality、Hysteria2、TUIC 与 WireGuard 闻名，目前已驱动 Karing、Hiddify 与 HomeProxy 等大批客户端。',
    installSteps: [
      '使用官方客户端（Android SFA / iOS SFI / macOS SFM）或 CLI 时，需注意 sing-box 1.11 与 1.12 版本对部分旧式 outbound/DNS 字段进行了破坏性弃用升级。',
      '直接从仅提供 Clash YAML 的机场导入前，必须借助标准订阅转换生成合法 sing-box JSON 结构。',
      '执行正式上线前使用命令行校验脚本先测试配置语法合法性，消除字段过时导致的无声失败。',
    ],
    verifyCommandTitle: 'sing-box 配置文件合法性校验与规则集编译示例',
    snippetLang: 'bash',
    snippet: `# 运行配置静态检查（及早拦截 1.11/1.12 字段变更报错）
sing-box check -c /etc/sing-box/config.json
# 查看本地内核版本与支持的特性编译标志
sing-box version`,
    troubleshootingNote:
      '大多数用户运行 sing-box 报错并不是线路中断，而是网络搜索到的旧模板里含废弃的 inbound.sniff / dns_outbound 字段。不想手动追版本升级语法的普通用户建议改用带自动转换层的 Karing 或 Hiddify。',
    brandFilterTag: 'reality_hy2',
    extraFaqs: [
      {
        question: '官方 SFI / SFA 和第三方 Hiddify / Karing 同样用 sing-box，应该怎么选？',
        answer:
          '手里只有常规机场订阅链接而没有自建 JSON 生成脚本时，Karing 或 Hiddify 开箱即用得多；如果你自己维护纯净 sing-box JSON 模板或部署软路由 HomeProxy，官方 SFI/SFA 最贴近上游最新规范。',
      },
    ],
  },
  flclash: {
    subFormat: '标准 Clash / Mihomo YAML 订阅（附 WebDAV 跨端同步能力）',
    architectureNote:
      'FlClash 基于 Flutter UI 框架封装 Mihomo 核心，目标是抹平 Windows、macOS、Linux 与 Android 四大常用设备之间的交互割裂感，让跨平台普通用户不必同时记住两套完全不同的客户端设置界面。',
    installSteps: [
      '从 GitHub chen08209/FlClash Releases 下载与自己操作系统及 CPU 对应的最新正式包。',
      '导入支持第三方通用订阅的机场链接，在规则模式下点击自动测速并确认开启 TUN（桌面端若提示权限按引导授权）。',
      '通过设置内置的 WebDAV 云同步配置，在电脑和安卓手机间保持完全一致的覆写与分流策略。',
    ],
    verifyCommandTitle: 'FlClash 跨端统一使用清单（桌面 + Android）',
    snippetLang: 'text',
    snippet: `- Windows / macOS: 开启「虚拟网卡 (TUN)」模式接管全软件与浏览器
- Android 手机端: 启用「分应用代理」排除银行/本地网银并锁定省电白名单
- 订阅迁移注意点: FlClash 不直接解析复杂的 JS 链式覆写脚本，定制重写需求请用 Clash Verge Rev`,
    troubleshootingNote:
      '如果更新新版 FlClash 后遇到内核失灵或延迟全空白，常见诱因是旧版覆盖安装残留配置文件锁，彻底退出进程后重置本地 TUN 服务权限通常立即可解。',
    brandFilterTag: 'reality_hy2',
    extraFaqs: [
      {
        question: 'FlClash 适合拿来替换老款 Clash for Android 吗？',
        answer:
          '非常适合。因为旧版 Clash for Android 已停更多年且无法支持 VLESS-Reality 和 Hysteria2，升级为基于 Mihomo 的 FlClash 或 Clash Meta for Android 能立刻恢复现代机场全节点识别。',
      },
    ],
  },
  hiddify: {
    subFormat: '通用多格式自识别（Clash / sing-box / V2Ray Base64）',
    architectureNote:
      'Hiddify（hiddify-app）立足于 sing-box 引擎构建了覆盖五大平台的自动适配层。对于手里有多家服务商不同格式订阅的跨端新手，它最核心的价值在于无需手写订阅转换 URL 即可识别分流节点。',
    installSteps: [
      '首次打开务必检查「配置选项 → 地区分流（Region）」：国内用户务必选为 China，确保直连国内网站不会走代理消耗宝贵流量。',
      '通过「新配置文件 → 从剪贴板添加」导入机场通用链接，选择系统代理或管理员权限开启 TUN。',
      '验证节点连通时观察实时延迟读数与 IP 出口归属，确认符合地区分流规则。',
    ],
    verifyCommandTitle: 'Hiddify 初装地区分流防踩坑核对清单',
    snippetLang: 'text',
    snippet: `[必填设置项] 配置选项 -> 地区 = China（若保持默认 Other，国内站点将被强制拖进境外链路！）
[路由模式] 系统代理 (常规浏览器) / VPN 服务 (全系统接管需管理员权限)
[多格式导入] 支持直贴 Clash YAML 或 Base64 链接，但自定义策略组会被统一映射`,
    troubleshootingNote:
      '不少新手抱怨“开了 Hiddify 之后淘宝、微信和国内视频网站变得极慢甚至把机场每月流量迅速跑干”，99% 都是初装引导阶段没有把 Region 切换为 China 造成的误全量转发。',
    brandFilterTag: 'multi_proto_universal',
    extraFaqs: [
      {
        question: '为什么在 Hiddify 里看不到机场原本自定义的“流媒体解锁 / 游戏专线”细致分组名称？',
        answer:
          '因为 Hiddify 使用标准化内置 sing-box 分流视图重整订阅节点。如果极度依赖机场原厂细粒度的策略组切换，桌面与安卓端可对比使用 Clash Verge Rev 或 FlClash。',
      },
    ],
  },
  karing: {
    subFormat: '全格式订阅自动聚合（支持 Clash YAML / sing-box JSON / V2Ray / SS）',
    architectureNote:
      'Karing 在保持底层 sing-box 高性能转发的同时，实现了极少见的 iOS App Store 外区免费合法上架，并具备将多个不同机场订阅自动混聚到一个统一规则表内的能力。',
    installSteps: [
      'Apple 用户使用非国区 Apple ID 在 App Store 搜索并免费下载 Karing；桌面和 Android 用户从 GitHub KaringX/karing 获取对应包。',
      '在初始化向导选择正确的使用国家地区并下载内置核心分流规则库。',
      '同时添加多条主力或按量备用订阅时，利用自动测速组配置故障转移（Fallback）。',
    ],
    verifyCommandTitle: 'Karing 多机场主备混用建议配置逻辑',
    snippetLang: 'text',
    snippet: `主力月付订阅（例：光速云 / 唯兔云） -> 置顶自动测速首选分组
永久按量备用（例：光速云147元/200G / 星岛梦39元不限时） -> 设作手动/故障备用兜底
规则集检查 -> 务必确认内置 GeoSite CN 与广告屏蔽规则库已完整更新`,
    troubleshootingNote:
      'iOS 系统中如果同时安装并启用了其他同类代理配置（例如小火箭的旧 VPN 描述文件），切换前请先关闭另一方开关，且留意 iOS 扩展进程严格的 50MB 内存硬上限，不要一次塞入过度庞大的第三方远程大规则表。',
    brandFilterTag: 'multi_proto_universal',
    extraFaqs: [
      {
        question: '不想在 iOS 外区买 $2.99 的小火箭，Karing 免费版够日常稳定用吗？',
        answer:
          '对绝大部分日常看网页、刷流媒体与连接 ChatGPT/Claude 的普通用户完全够用，它甚至原生能识别机场直接发来的 Clash YAML，免去了二次格式转换烦恼。',
      },
    ],
  },
  'clash-nyanpasu': {
    subFormat: 'Clash YAML + 多内核链式覆写（支持 JavaScript / Lua / YAML 合并）',
    architectureNote:
      'Clash Nyanpasu 面向喜欢深挖桌面代理可编程性的进阶玩家：不仅兼容常规 Mihomo，还率先引入了 Rust 编写的 Clash-RS 内核选项及多段链式覆写管道。',
    installSteps: [
      '从 GitHub libnyanpasu/clash-nyanpasu 下载桌面对应架构版本，安装后首选保持在稳定度最高的 Mihomo 内核。',
      '当引入复杂 JS/Lua 链式脚本对机场原生规则进行二次改造时，每次编辑完先使用配置文件检查功能验证语法。',
      '如尝试切换至 Clash-RS 实验内核，提前排查订阅内是否含不被支持的新型协议（如 AnyTLS 或特定 Reality 参数）。',
    ],
    verifyCommandTitle: 'Clash Nyanpasu 链式覆写排障检查要点',
    snippetLang: 'yaml',
    snippet: `# 若链式脚本修改导致配置失效，优先回退至基础规则测试节点本身可用性
script-order:
  - clean-dns-override.yaml
  - custom-ai-routing.js
# 排错时依次禁用自定义脚本段落以二分定位报错点`,
    troubleshootingNote:
      '高级覆写脚本语法有微弱拼写或缩进差错就会触发整个配置文件加载中断。排障前建议先在不叠加任何外部覆写脚本的纯净状态下确认订阅自身节点可以连通。',
    brandFilterTag: 'reality_hy2',
    extraFaqs: [
      {
        question: '普通新手需要用 Clash Nyanpasu 吗，还是直接用 Clash Verge Rev？',
        answer:
          '普通日常使用者建议直接选 Clash Verge Rev；只有当你需要同时对比 Mihomo 与 Clash-RS 多内核表现或编写复杂链式 JS/Lua 覆写逻辑时，Clash Nyanpasu 才体现优势。',
      },
    ],
  },
  'clash-mi': {
    subFormat: '原生 Clash / Mihomo YAML 订阅（跨桌面与 iOS 全覆盖）',
    architectureNote:
      'Clash Mi 出自 Karing 同源技术栈生态，主打最纯正的 Mihomo YAML 解析与简洁控制面板，填补了部分 iOS 免费用户手中机场仅下发 Clash 格式而不想做格式转换的空白。',
    installSteps: [
      '桌面端按系统安装对应发行版；iOS / macOS 用户切换非国区 App Store 账号搜索 Clash Mi 免费安装。',
      '导入标准 Clash YAML 订阅链接后，在面板查看机场预设的地区策略组与测速延迟。',
      '如有多设备规则同步需求，保持核心配置文件干净精简并警惕不同覆写规则间优先级冲突。',
    ],
    verifyCommandTitle: 'Clash Mi 与 iOS 生态选型快速区分表',
    snippetLang: 'text',
    snippet: `- 手里只有 Clash YAML 订阅且想免费上车 iOS -> Clash Mi
- 需要跨协议杂烩合并（V2Ray + Clash + JSON） -> Karing
- 需要 HTTP 抓包、JS 脚本与成熟 iCloud 同步 -> Shadowrocket / Stash`,
    troubleshootingNote:
      '移动端与系统其他网络扩展冲突或部分第三方覆写字段与核心不匹配时，优先关闭覆写测试裸订阅，确认是否由于不兼容语法引起内核加载重置。',
    brandFilterTag: 'reality_hy2',
    extraFaqs: [
      {
        question: 'Clash Mi 和 Karing 都是同生态开源项目，两者最大的差异在哪里？',
        answer:
          'Karing 底层核心是 sing-box（万能格式通吃）；而 Clash Mi 底层直接使用 Mihomo（原汁原味兼容 Clash 策略组与 YAML 配置体系）。',
      },
    ],
  },
  stash: {
    subFormat: '100% 面向 Clash YAML 规则语义（支持策略组图标、覆写与 HTTP 重写）',
    architectureNote:
      'Stash 是专门面向 Apple 生态打造的商业闭源 Clash 兼容引擎，核心价值在于让电脑端配置完善的 Clash Verge Rev / Mihomo YAML 配置文件几乎无损通过 iCloud 同步至 iPhone、iPad 与 Mac。',
    installSteps: [
      '通过非国区 App Store 一次性购买授权安装，并确认设备满足 iOS 15+ 或 macOS 12+ 系统前提。',
      '直接导入与桌面端完全相同的机场 Clash 订阅链接或启用 iCloud Drive 同步自调配置文件。',
      '若启用了外部远程「覆写（Override）」规则，遇到分流意外或某些 AI 站点访问异常时先关闭覆写核实基础配置。',
    ],
    verifyCommandTitle: 'Stash 桌面-移动端一致体验核对清单',
    snippetLang: 'text',
    snippet: `1. 检查协议版本: 确认当前 Stash 版本已对齐机场使用的 Hysteria2 / VLESS-Reality 语法
2. iCloud 同步排障: 更改主配置后等待几秒再切网重连，防止旧版本覆盖新订阅节点
3. 请求重写验证: 避免叠加过重第三方广告屏蔽大脚本导致 iOS VPN 扩展内存溢出`,
    troubleshootingNote:
      'Stash 核心虽高兼容 Clash 语法，但对于部分 Mihomo 最新测试分支刚推出的极其冷门实验参数可能存在数天至数周跟进窗口期，正式购入超前沿新协议套餐前建议对照版本更新日志核验。',
    brandFilterTag: 'reality_hy2',
    extraFaqs: [
      {
        question: '用 Clash Verge Rev 配好了机场策略组，iPhone 上买 Stash 还是 Shadowrocket 更好？',
        answer:
          '如果你极度习惯 Clash YAML 的代理组视图、Icon 图标与规则覆写，Stash 的跨苹果设备迁移感受最无缝；如果更追求单软件全协议极简稳妥和低成本，$2.99 的 Shadowrocket 更主流。',
      },
    ],
  },
  'quantumult-x': {
    subFormat: 'Quantumult X 专用 Conf 配置（导入标准 Clash/V2Ray 需订阅转换或机场专用链接）',
    architectureNote:
      'Quantumult X（圈 X）长处在于精巧高效的自研网络引擎、精细到域名/正则的 Rewrite 请求重写以及强大的 MITM 调试脚本生态。但在协议跟进上与开源 Mihomo/sing-box 体系存在显著生态边界。',
    installSteps: [
      '通过外区 App Store 购入后，从服务商面板明确复制带有“Quantumult X / QX”标识的专用订阅地址（不要硬粘贴 Clash YAML）。',
      '若启用去广告或脚本功能须安装并到系统「描述文件与证书信任设置」完全信任自签 MITM 根证书。',
      '注意核对机场是否主力切到了 Hysteria2 或 AnyTLS：这类最新 UDP/伪装传输在部分传统闭源生态分支下支持受限。',
    ],
    verifyCommandTitle: 'Quantumult X 专用分流验证与 MITM 证书信任检查路径',
    snippetLang: 'text',
    snippet: `iOS 开启 MITM 常见漏步修复：
设置 -> 通用 -> VPN与设备管理 (下载/安装证书)
-> 再返回 设置 -> 通用 -> 关于本机 -> 证书信任设置 -> 手动开启「完全信任」(缺少此步所有 HTTPS 将报错！)`,
    troubleshootingNote:
      '遇“资源解析失败/无可用节点”绝大多数原因是机场仅发标准 Clash/V2Ray 订阅；而遇大量网站打不开时重点排查是否错开了过激的 Rewrite 过滤脚本或忘记信任 MITM 根证书。',
    brandFilterTag: 'ss_trojan_legacy',
    extraFaqs: [
      {
        question: '我的机场主打 VLESS-Reality 和 Hysteria2，还适合继续用 Quantumult X 吗？',
        answer:
          '需要特别核实！如果机场几乎不保留传统 Trojan / Shadowsocks / VMess 备用节点，纯粹强推 Hysteria2 或 AnyTLS，Quantumult X 极易漏掉大部分高速节点，此时建议在 iOS 改用 Shadowrocket、Stash 或 Karing。',
      },
    ],
  },
  surge: {
    subFormat: 'Surge 托管 .conf 规则集（需机场专用 Surge 订阅或合规订阅转换）',
    architectureNote:
      'Surge 面向苹果平台程序员、网络研发工程师与高端生产力用户，内置精密 HTTP/HTTPS 请求抓包与包体篡改调试器、Ponte 私有内网穿透与极其克制的低功耗网络调度内核。',
    installSteps: [
      '从 Surge 官方网站或 App Store 安装并激活与设备数量匹配的授权（iOS 与 macOS 授权方案各自计价核对）。',
      '从支持标准 Surge 托管配置的服务商后台拉取 `.conf` 订阅链接，或自行维护模块化 SGMODULE。',
      '需要接管不遵循系统 HTTP 代理设置的命令行/Docker 工具时开启 Enhanced Mode 增强虚拟网卡模式。',
    ],
    verifyCommandTitle: 'Surge 命令行脚本与调试检查习惯要点',
    snippetLang: 'ini',
    snippet: `# Surge 核心分流诊断要点
[General]
loglevel = notify
skip-proxy = 127.0.0.1, 192.168.0.0/16, 10.0.0.0/8, 172.16.0.0/12, localhost, *.local
ipv6 = false # 若本地宽带运营商分配畸形 IPv6 造成海外降速，可先强制关闭排查`,
    troubleshootingNote:
      '要注意 Surge 自家的 Snell 协议是专有协议，除了 Surge 生态极少有开源跨平台软件支持；同时多台 Mac 与手机跨端切换要提前核实授权席位限额，以免被强制注销验证。',
    brandFilterTag: 'multi_proto_universal',
    extraFaqs: [
      {
        question: '普通上网用户有必要一上来就付费购买 Surge Pro 吗？',
        answer:
          '不需要。如果不需要实时 HTTPS 抓包调试、Ponte 跨网穿透或高频网络自动化脚本重写，Clash Verge Rev + Shadowrocket 已经覆盖 99% 日常需求。',
      },
    ],
  },
  'clash-meta-android': {
    subFormat: 'Clash / Mihomo YAML 原生兼容（完整支持代理组与分应用列表）',
    architectureNote:
      'Clash Meta for Android（CMFA）作为当年经典 Clash for Android 停更后的直系 Mihomo 内核继任者，保留了安卓用户熟悉的直观代理策略组界面，并补全了对 VLESS-Reality、Hysteria2 与 TUIC 等新协议的解析能力。',
    installSteps: [
      '从 GitHub MetaCubeX/ClashMetaForAndroid 官方仓库核验签名并安装（避开搜索广告推广下载站）。',
      '导入支持第三方通用订阅的机场 YAML 链接后，手动点击执行一次自动配置文件刷新。',
      '针对 Android 13+ 系统务必允许通知权限与后台无限制运行权限，以免锁屏数分钟后连接被国产 ROM 休眠截断。',
    ],
    verifyCommandTitle: '国产定制 Android 系统（MIUI / ColorOS / Harmony）防断流三项必做设置',
    snippetLang: 'text',
    snippet: `1. 应用信息 -> 省电策略 -> 设为「无限制」
2. 应用信息 -> 自启动 / 后台弹出界面 / 常驻通知 -> 全部允许
3. 手机近期任务卡片 -> 下拉或长按加锁固定，防止一键清理内存误杀 VPN`,
    troubleshootingNote:
      '相比界面偏现代的 FlClash，CMFA 在多策略组手动切区及分应用代理名单定制上依然直观好用；注意遇到部分节点卡 0KB 时检查是否打开了非必须的过时 DNS 覆写开关。',
    brandFilterTag: 'reality_hy2',
    extraFaqs: [
      {
        question: 'Clash Meta for Android 和 v2rayNG 在安卓手机上耗电谁高谁低？',
        answer:
          'v2rayNG 基于精简 Xray 核心内存和唤醒次数略低；CMFA 胜在直接吃透机场原本的 Clash YAML 自动测速组与精美地区图标规则，两款均属活跃稳妥的一线选择。',
      },
    ],
  },
  nekobox: {
    subFormat: 'sing-box JSON / V2Ray URI / 基础 Clash YAML 兼容',
    architectureNote:
      'NekoBox for Android（MatsuriDayo 仓库）曾凭借早期引入 sing-box 引擎与链式代理功能走红，但必须客观提示其当前的核心风险边界：官方项目已提示维护资源有限，且第三方应用商店存在名称相同但控制权已转移的风险克隆包。',
    installSteps: [
      '【安全红线】绝对禁止从 Google Play 直接搜索安装名为 NekoBox 的版本！仅可核对原开源项目 GitHub (MatsuriDayo/NekoBoxForAndroid) 发布的历史签名包。',
      '如已安装老旧 NekoBox 版本并出现导入新机场 VLESS-Reality / Hysteria2 / AnyTLS 报错超时，立即停止排错尝试，直接平滑迁移至活跃维护项目。',
      '当前推荐新装替代：v2rayNG、FlClash、Hiddify、Karing 或官方 SagerNet SFA。',
    ],
    verifyCommandTitle: 'NekoBox 现役替代方案对比与安全自检 Checklist',
    snippetLang: 'text',
    snippet: `[安全核查] 已安装的应用来源是否为 Google Play？-> 若是，立刻卸载并清理本地存储后更换正规客户端！
[活跃替代路线]
- 只要轻量省电+Xray 订阅 -> 换 v2rayNG
- 想要美观跨端 Clash 规则 -> 换 FlClash / Clash Meta for Android
- 需要完整 sing-box 生态持续安全补丁 -> 换 official SFA / Hiddify / Karing`,
    troubleshootingNote:
      '鉴于跨端安全漏洞更新周期对网络代理工具至关重要，使用任何维护资源停滞的旧分支都会伴随 TLS 指纹过时与潜在解析漏洞隐患，不建议作为新入坑用户的长期主力客户端。',
    brandFilterTag: 'ss_trojan_legacy',
    extraFaqs: [
      {
        question: '为什么 Google Play 上还能搜到 NekoBox，不能直接用吗？',
        answer:
          '原作者及多方安全审计清单已明确通告：Google Play 商店内同名应用控制权已脱离原开源维护者控制（存在安全隐患），请勿在商店内盲目安装或更新。',
      },
    ],
  },
  'mihomo-party': {
    subFormat: 'Mihomo YAML（偏进阶的桌面可视化控制与覆写面）',
    architectureNote:
      'Mihomo Party 曾主打深度整合 Mihomo 参数微调面板，但按实库审校要求必须特别注明：其项目仓库发生过历史更名与维护主体变更动态，未独立交叉确认最新上游签名前不宜当作零基础用户盲目下载的第一推荐。',
    installSteps: [
      '下载任何历史教程提及的 Mihomo Party 安装包前，先核验当前最新托管仓库归属、开源提交活跃度与签名哈希一致性。',
      '新搭建 Windows / macOS / Linux 桌面代理环境时，优先选用社区透明度极高、签名链连续稳定的 Clash Verge Rev 或 FlClash。',
      '如果正在从旧版迁移且遇到原有外部覆写不生效，直接导出纯净机场订阅连接重新导入新客户端，不要强搬老配置文件夹。',
    ],
    verifyCommandTitle: '客户端官方源安全校验（Windows SHA-256 通用核验示例）',
    snippetLang: 'powershell',
    snippet: `# 安装陌生/衍生分支包前，务必比对官方 Releases 页公布的 SHA256 哈希
Get-FileHash -Algorithm SHA256 .\installer.exe`,
    troubleshootingNote:
      '很多历史搜索引擎收录的文章仍在自动引导旧版本仓库下载镜像，遇到自动更新接口 404 或下载站提示“官方加速版”时立刻中止运行。',
    brandFilterTag: 'reality_hy2',
    extraFaqs: [
      {
        question: '如果我电脑上目前装的就是 Mihomo Party，需要立刻卸载吗？',
        answer:
          '只要来源于官方可信发布渠道且运行正常不必恐慌，但遇到升级失败、TUN 报错或准备重装系统时，建议一并迁移到持续活跃度透明更高的 Clash Verge Rev。',
      },
    ],
  },
  v2raya: {
    subFormat: 'Base64 / 节点连接 / 远程订阅链接（WebUI 集中管理调度）',
    architectureNote:
      'v2rayA 基于 AGPL-3.0 协议专为无图形界面的 Linux 台式机、工作站、HomeLab 服务器、NAS 或 Docker 容器环境设计：安装后通过浏览器访问本机 2017 端口即可操作节点切换并执行底层 TProxy / Redirect 系统级透明代理。',
    installSteps: [
      '在 Ubuntu / Debian / Arch 或 Docker Compose 启动 v2rayA 守护进程及匹配的 xray-core 二进制。',
      '防火墙明确放行仅限于本机回环或局域网受信任 IP 访问管理端口 2017（绝不要把 2017 无密码暴露在公网 IP 上！）。',
      '在 WebUI 选择「大陆白名单 / GFWList」并开启透明代理或仅导出本地 SOCKS/HTTP 端口给环境变量使用。',
    ],
    verifyCommandTitle: 'Linux 服务器 Docker 部署 v2rayA 标准参考命令',
    snippetLang: 'bash',
    snippet: `# Docker 启动 v2rayA（注意 --privileged 与 host 网络用于配置 iptables/tproxy）
docker run -d \\
  --restart=always \\
  --privileged \\
  --network=host \\
  --name v2raya \\
  -v /lib/modules:/lib/modules:ro \\
  -v /etc/resolv.conf:/etc/resolv.conf \\
  -v /etc/v2raya:/etc/v2raya \\
  mzz2017/v2raya`,
    troubleshootingNote:
      '无桌面环境部署翻车最高发两点：一是宿主系统缺少 xt_TPROXY 内核模块造成透明代理无流量；二是未限制 WebUI 访问来源导致控制台被局域网或公网扫爆。',
    brandFilterTag: 'multi_proto_universal',
    extraFaqs: [
      {
        question: '在 Linux Ubuntu 桌面版里，该装 Clash Verge Rev 还是装 v2rayA？',
        answer:
          '有 GNOME/KDE 桌面环境看重图形友好和机场 YAML 规则选 Clash Verge Rev；如果是纯命令行无显示器服务器（SSH 管理）、Docker 容器或 NAS 透明网关，v2rayA 是最顺手方案。',
      },
    ],
  },
  openclash: {
    subFormat: '原生兼容标准 Clash / Mihomo YAML 订阅（自动拉取并重整防环回规则）',
    architectureNote:
      'OpenClash 是 OpenWrt 软路由生态中装机量最庞大、规则微调维度最细密的透明代理前端，驱动 Mihomo 内核实现全屋电视、游戏主机与手机免装客户端直接访问海外。其架构复杂度决定了对硬件内存（推荐 256MB+ RAM）与 dnsmasq DNS 端口协作的严苛要求。',
    installSteps: [
      '先排查当前路由剩余 Flash 闪存与可用内存是否充裕，同时**确认卸载或彻底禁用机器里其他代理插件（绝对禁止同时开启 PassWall / SSR+）**。',
      '安装相应架构的 Mihomo 内核二进制后导入开放第三方订阅的服务商 YAML 地址。',
      '初期推荐优先测试 Fake-IP 模式并核对 OpenWrt dnsmasq 转发状态，确认没有发生国内域名解析变慢或局域网 DHCP 失灵。',
    ],
    verifyCommandTitle: 'OpenWrt 软路由排障必备：DNS 监听端口冲突与内核状态 SSH 诊断',
    snippetLang: 'bash',
    snippet: `# 核查路由器剩余磁盘/内存及 53 / 7874 DNS 端口真实占用者
df -h && free -m
netstat -tulnp | grep -E "53|7874|7890"
# 核查是否误装多个冲突透明代理插件
opkg list-installed | grep -E "openclash|passwall|nikki|homeproxy"`,
    troubleshootingNote:
      '全屋突然所有网页转圈断网时，十之八九是因为“手误在同一台 OpenWrt 同时勾选启动了两个代理插件”，或 OpenClash 劫持 53 DNS 端口后下游内核又启动失败形成了全屋 DNS 解析黑洞。',
    brandFilterTag: 'router_heavy',
    extraFaqs: [
      {
        question: '硬路由只有 128MB 内存，跑 OpenClash 为什么一会就断流重启？',
        answer:
          'Mihomo 载入全量 GeoIP/GeoSite 规则树和长连接表容易吃掉 80–150MB 内存，低配小内存路由器强行装 OpenClash 会触发 OOM 强杀重启；该硬件条件更推荐精简规则的 PassWall2，或换用性能充裕的 x86/ARM64 软路由。',
      },
    ],
  },
  passwall2: {
    subFormat: 'Base64 / V2Ray / sing-box / Xray 节点与分流 Rule 组合架构',
    architectureNote:
      'PassWall2 摒弃了传统繁琐单点转发思维，深度拥抱 Xray-core 与 sing-box 分流节点组机制，对硬件内存要求相较于全功能 Clash 面板更克制，在单条/多条独立节点与轻量级软路由适配上长期保持极佳口碑。',
    installSteps: [
      '按路由器 CPU 指令集与当前防火墙架构（传统 fw3 iptables vs 现代 fw4 nftables）安装配套依赖包，避免仅装主界面而缺少协议二进制插件。',
      '填入服务商通用订阅地址并启用定期更新节点清单，首次启用先更新 GeoIP/GeoSite 规则文件（否则海外全直连或国内全代理）。',
      '利用「访问控制」按内网设备 MAC/IP 地址精准控制哪些设备走代理，把智能电视或 NAS 隔离排障。',
    ],
    verifyCommandTitle: 'PassWall2 防火墙 fw3 / fw4 环境与核心二进制完整性核验（OpenWrt SSH）',
    snippetLang: 'bash',
    snippet: `# 检查 OpenWrt 固件大版本与 nftables / fw4 支持情况
cat /etc/openwrt_release
which fw4 nft sing-box xray
# 检查当前透明代理生效规则链
nft list ruleset | head -n 40`,
    troubleshootingNote:
      '如遇添加订阅后节点可以测试通过但局域网下终端无法打通，优先检查是否忘记下载运行所需的 `xray-core` 或 `sing-box` 二进制核心组件、以及系统 DNS 防泄露模式配置是否正确。',
    brandFilterTag: 'router_heavy',
    extraFaqs: [
      {
        question: '我的机场面板只输出 Clash 订阅而没有 Base64/v2ray 链接，能直接放进 PassWall2 吗？',
        answer:
          '不能直接原生吃下 Clash YAML 的策略组树结构，但一般正规开放订阅的服务商（如光速云、星岛梦、一翻云）面板内均同时提供通用/V2Ray 或订阅转换接口；如果必须原生吃 Clash YAML，软路由应改用 OpenClash 或 Nikki。',
      },
    ],
  },
  nikki: {
    subFormat: '原生 Mihomo YAML 订阅（专为 OpenWrt 24.10+ fw4 / nftables 原生构建）',
    architectureNote:
      'Nikki 是专门针对现代 OpenWrt 架构（彻底丢弃旧 iptables 包袱、全面基于 **nftables / fw4** 与 `apk` / `opkg`）设计的轻量极速 Mihomo 透明代理面板。它把传统繁重的脚本拼装精简为直观原生防环回转发架构。',
    installSteps: [
      '【版本硬门槛】安装前务必确认路由器已刷入 **OpenWrt 24.10 及以上官方新固件**！切勿强行塞进 21.02/22.03/23.05 等旧固件。',
      '通过 GitHub nikkinikki-org/OpenWrt-nikki 安装核心 ipk/apk 与 LuCI 界面包，并确认未与其他透明代理同时启用。',
      '直接挂载开放第三方订阅机场的 YAML 配置文件，启用 TProxy 或 TUN 模式享受比传统方案更低开销的全屋分流。',
    ],
    verifyCommandTitle: '安装 Nikki 前必须先跑通的 OpenWrt 固件版本硬性检测命令',
    snippetLang: 'bash',
    snippet: `# 确认固件版本是否 >= 24.10 及 nftables TPROXY 内核支持是否就绪
grep DISTRIB_RELEASE /etc/openwrt_release
lsmod | grep -E "nft_tproxy|nf_tproxy"`,
    troubleshootingNote:
      '绝大部分 Nikki 报错都是“在老固件上强装导致 missing dependency 或防火墙无法下发规则”。如果硬件暂无法升级 24.10，回退选用成熟兼容旧版的 OpenClash 或 PassWall2 才是理智选择。',
    brandFilterTag: 'router_heavy',
    extraFaqs: [
      {
        question: '同样用 Mihomo 内核，OpenWrt 24.10+ 选 OpenClash 还是 Nikki？',
        answer:
          '追求社区历史排障文章多、极复杂自定义微调继续用 OpenClash；喜欢贴近新版 nftables/fw4 原生机制、减少脚本冗余与资源占用，Nikki 更清爽现代。',
      },
    ],
  },
  homeproxy: {
    subFormat: 'sing-box JSON 与标准化节点规则集（ImmortalWrt / OpenWrt 23.05+ 原生 LuCI）',
    architectureNote:
      'HomeProxy 由 ImmortalWrt 官方生态主导打造，把极高运行效率的 **sing-box** 与新版 OpenWrt 路由器 **fw4 / nftables** 深度绑定，界面干净利落、无臃肿依赖链，适合追求低 CPU 占用率和高吞吐的软路由极客。',
    installSteps: [
      '确保固件为 OpenWrt 23.05+ / 24.10+ 或 ImmortalWrt 等具备 fw4/nftables 完整内核模块的系统版本。',
      '如果订阅来自仅输出 Clash YAML 的服务商，使用合规本地工具或机场面板获取对应转换，避免直接硬填入 YAML 导致无法读取。',
      '首次启动配置确认路由规则库（Rule Set）成功拉取，再开启全屋客户端透明分流验证国内直连速度。',
    ],
    verifyCommandTitle: 'HomeProxy 运行日志与单进程 sing-box CPU/内存负载监控（SSH）',
    snippetLang: 'bash',
    snippet: `# 查看 HomeProxy 内核日志与内存占率
logread -e homeproxy | tail -n 30
top -n 1 | grep sing-box`,
    troubleshootingNote:
      '排错重点看两点：一是路由器初次开启时因为尚未走通代理而导致远程 `.srs` 规则集数据库下载卡死超时（可临时手动直连拉取或设定规则镜像）；二是切忌与旧版 fw3 防火墙老插件混用。',
    brandFilterTag: 'router_heavy',
    extraFaqs: [
      {
        question: 'HomeProxy 能直接支持机场给的 Clash 订阅链接吗？',
        answer:
          'HomeProxy 基于 sing-box 内核，不像 OpenClash 或 Nikki 原生吃 Clash YAML 策略组，需要服务商提供通用节点链接/sing-box 订阅，或用转换工具生成后填入。',
      },
    ],
  },
  streisand: {
    subFormat: 'VLESS / Trojan / VMess / SS 通用节点链接与 Base64 订阅（iOS 免费）',
    architectureNote:
      'Streisand 是外区 App Store 上一款免付费即可使用的轻盈 iOS 代理客户端，主打对 VLESS-Reality、Hysteria 等最新抗封锁协议的快速开箱兼容，适合尚未办理外区信用卡购入 Shadowrocket 的苹果用户当作零成本正规起步方案。',
    installSteps: [
      '切换非国区 Apple ID 登录「App Store」，核对应用全称下载正版 Streisand（避免点击名称近似的付费仿冒诱导软件）。',
      '从支持通用链接/Base64 格式的服务商面板导入订阅，并测试主要节点连通性。',
      '如果遇到服务商仅发放 Clash YAML 格式而 Streisand 不认节点，联系面板转换或同时评估免费且通吃多格式的 Karing / Clash Mi。',
    ],
    verifyCommandTitle: 'iOS 外区免费工具对照（Streisand vs Karing vs Clash Mi）',
    snippetLang: 'text',
    snippet: `仅拿 Xray/Base64 通用订阅 + 追求极简界面 -> Streisand
机场直接给 Clash YAML + 不想转换格式      -> Clash Mi
多订阅合并 + Clash/V2Ray 订阅混用          -> Karing`,
    troubleshootingNote:
      '需要注意外区 App Store 免费软件可能含高级功能订阅提醒，基础日常代理完全无需付费订阅内购；若导入后全为空白，首先排查订阅地址输出内容是否其实是 Clash YAML 格式。',
    brandFilterTag: 'reality_hy2',
    extraFaqs: [
      {
        question: 'Streisand 和 Shadowrocket（小火箭）在 iOS 上比，差在哪里？',
        answer:
          'Shadowrocket 是经过多年考验的全面规则工具（HTTPS 解密、丰富本地配置重写、兼容更多非标机场订阅），而 Streisand 胜在免费起步且跟进 Reality 协议快。',
      },
    ],
  },
  potatso: {
    subFormat: '传统 Base64 / SSR / SS / VMess / Trojan（不支持现代 VLESS-Reality 与 Hy2）',
    architectureNote:
      'Potatso（含 OneClick 等早期轻量端）属于早期苹果生态留存的传统客户端工具。在 Shadowsocks 与老式 VMess 时代曾非常流行，但如今绝大部分专线机场已经转向 VLESS-Reality、Hysteria2 或 AnyTLS 传输协议，继续沿用老软件会造成节点大量遗漏甚至全列表空白。',
    installSteps: [
      '如果你已在旧设备装有 Potatso，首先核对你计划购买的服务商是否仍大面积保留原生 Shadowsocks / Trojan 兼容池（例如光速云、极连云在测试图均保底留有兼容节点）。',
      '若导入最新现代订阅后发现节点数量少一半、或者无法拉取配置，说明订阅中包含大量其不支持的新协议节点。',
      '强烈建议顺势升级迁移至持续更新维护中的现代 iOS 客户端（免费选 Karing / Streisand / Clash Mi，付费一步到位选 Shadowrocket）。',
    ],
    verifyCommandTitle: '从 Potatso 平滑迁移至现代 iOS 客户端核查单',
    snippetLang: 'text',
    snippet: `[症状] 粘贴新订阅链接后列表少节点 / 只看得到少量香港节点 / 报协议不支持
[根因] 老引擎缺少 Xray Reality、Hysteria2、TUIC v5 与 AnyTLS 解析能力
[解法] 外区 App Store 免费装 Karing / Clash Mi，或 $2.99 购入 Shadowrocket 重导订阅即可立刻补齐全部节点`,
    troubleshootingNote:
      '绝不要把“旧软件拉不出新节点”误判成服务商跑路或机场卖假套餐，使用现代客户端对比复测即可一秒确认真实节点库数量。',
    brandFilterTag: 'ss_trojan_legacy',
    extraFaqs: [
      {
        question: '如果我实在懒得换软件，还能在 Potatso 上继续凑合用哪类机场？',
        answer:
          '只能选用依然保留基础 Shadowsocks 或传统 Trojan 节点的开放订阅品牌（如极连云、光速云部分节点），但长期看协议兼容性只会越收越窄，尽早迁移至 Shadowrocket 或 Karing 才是一劳永逸解法。',
      },
    ],
  },
};
