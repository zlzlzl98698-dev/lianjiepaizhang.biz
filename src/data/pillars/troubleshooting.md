## 一、排障总原则：现象 → 可能原因 → 检查 → 处理 → 验证 → 下一步

当网络突然连不上、节点全红或网页打不开时，**超过半数的故障并非机场服务商跑路或海外服务器全挂，而是本地设备时钟、系统代理残留、安全软件拦截或旧内核协议不匹配**。按本页结构化的六步诊断流，通常可以在 5 分钟内准确隔离出问题所在环节（本设备 vs 客户端 vs 本地网络 vs 服务商）。

---

## 二、快速故障分类与直达诊断索引

点击下表中最符合您当前屏幕表现的症状，可立即跳往对应技术排查章节或完整专题手册：

| 故障现象分类 | 高发第一怀疑对象 | 直达深入手册 |
|---|---|---|
| **全部节点超时（All Timeout）** | 系统时间误差 >90s、套餐过期/流量耗尽、旧内核不兼容 | [节点全部超时排查](/troubleshooting/node-timeout/all-nodes-timeout/) |
| **部分节点超时 / 切网失效** | 运营商 UDP QoS 限流、单组中转入口维护、IPv6 回落超时 | [部分节点超时排查](/troubleshooting/node-timeout/partial-timeout/) |
| **订阅更新失败（403 / 404 / 空列表）** | 代理回环死锁、WAF 拦截 User-Agent、Token 重置或格式不匹配 | [订阅更新失败排查](/troubleshooting/subscription/update-failed/) |
| **显示已连接但打不开任何网页** | 系统代理未开启、浏览器代理扩展抢占端口、策略组误选 Direct | [已连接无法上网排查](/troubleshooting/connected-no-internet/) |
| **客户端打不开 / 启动闪退 / 内核报错** | 缺 WebView2 / .NET 运行库、YAML 损坏、架构选错、僵尸进程锁端口 | [客户端启动闪退排查](/troubleshooting/client-crash-launch/) |
| **DNS 异常 / 内网打不开 / 部分网站失败** | DNS 污染、海外 DoH 无法直连、Fake-IP 冲突公司内网或浏览器自带安全 DNS | [DNS 解析异常排查](/troubleshooting/dns/resolution-failure/) |
| **TUN 模式无法启动或开启后全机断网** | Windows 未装服务模式、Wintun 被杀软拦截、`dns.enable: false` | [TUN 模式异常排查](/troubleshooting/tun-mode-failure/) |
| **关闭客户端后电脑彻底断网 / 端口占用** | 非正常关机残留系统代理注册表、7897/7890 端口冲突 | [系统代理与端口冲突排查](/troubleshooting/system-proxy-conflict/) |
| **网速过慢、4K 卡顿与晚高峰断线** | 误开 Global 全局、晚高峰公网拥塞、UDP 限流、省电杀后台 | [网速慢与晚高峰排查](/troubleshooting/slow-speed-evening-peak/) |
| **手机能连但电脑连接不上** | 电脑系统时钟偏差、电脑仍用已停更旧 Clash、杀毒软件拦内核 | [跨端差异排查](/troubleshooting/mobile-works-pc-fails/) |
| **流量异常耗尽 / 套餐过期 / 疑似停服** | 误用高倍率节点、订阅 Token 泄露盗刷、服务商变更面板或停运 | [账号与套餐状态排查](/troubleshooting/quota-exhausted-expired/) |

---

## 三、分场景详细排障动作手册

### 1. 节点连接超时与“所有节点无法使用”
- **可能原因**：本地系统时钟快/慢超过 90 秒造成 VMess/TLS/Reality 握手被拒绝；本地防火墙或校园网拦截；套餐流量归零；客户端仍是已停更的 Clash for Windows 无法解析 VLESS/Hy2。
- **检查步骤**：核对系统时间 → 用手机 5G 热点切换对比 → 登录官网查余量与公告。
- **处理与验证**：同步系统时间（Windows 执行 `w32tm /resync`），升级至 Mihomo/sing-box 内核客户端；刷新延迟测试出现正常绿色/橙色毫秒值即验证恢复。

### 2. 订阅更新失败与返回空内容
- **可能原因**：开着失效代理刷新订阅导致请求死循环；面板 Cloudflare 盾拒绝默认 UA（报 `HTTP 403`）；订阅地址 Token 重置或域名更换（报 `HTTP 404`）；把 Clash YAML 导入了仅支持 Base64 的 v2rayNG（更新后节点数变 0）。
- **处理与验证**：关闭系统代理与 TUN 后直连刷新；在订阅属性修改 `User-Agent` 为 `clash.meta` 或 `Shadowrocket`；确认格式与客户端匹配并检查节点列表非空。

### 3. 显示已连接但无法访问网页（或部分网站打不开）
- **可能原因**：仅测了节点延迟却没打开「系统代理」开关；Chrome/Edge 装了 SwitchyOmega 等扩展覆盖了本地代理端口；系统代理端口被残留旧配置占死；仅部分 AI/流媒体域名被策略组送去了受限地区（例如香港节点打开 ChatGPT/Gemini 失败）。
- **检查步骤**：打开客户端 「**连接（Connections）**」 面板并刷新目标网页。如果面板内完全无请求记录，100% 是本地流量未进入客户端；如果面板有请求却立刻闭环超时，检查策略组地区与 DNS。

### 4. DNS 异常、系统代理残留与 TUN 模式异常
- **DNS 修复**：关闭浏览器内置「安全 DNS（DoH）」；Windows 运行 `ipconfig /flushdns`；访问公司内网或游戏时改用 Redir-Host 或添加 `fake-ip-filter`。
- **代理残留秒恢复**：若退出客户端后浏览器提示 `ERR_PROXY_CONNECTION_FAILED`，在 Windows「设置 → 网络和 Internet → 代理」手动关闭「使用代理服务器」即可恢复。
- **TUN 启动失败**：Clash Verge Rev 必须在「设置 → 服务模式」安装并启动绿色服务状态，切勿同时运行网游加速器或公司 SSL VPN。

### 5. 手机与电脑故障差异、以及如何隔离“本地网络 vs 服务商问题”
执行**交叉隔离矩阵**即可 100% 锁定责任边界：
- **换手机 5G 热点电脑就正常** → 故障在原宽带路由器、光猫 DNS 或公司/校园防火墙；
- **手机 5G 正常但电脑无论连什么网都失败** → 故障在电脑系统时间、杀毒软件拦截或旧客户端内核；
- **手机 5G 与电脑宽带下同时全部超时，且已同步时间、官网公告失联、流量未超** → 高度指向服务商节点集群整体维护或运行异常。

---

## 四、学会读懂客户端日志与报错代码

提交工单或自我排查前，先看客户端「日志（Logs）」面板的关键词：
- `dial tcp ... i/o timeout` / `connection refused`：入口 IP 或端口不通（本地防火墙屏蔽或中转入口变动）。
- `tls: failed to verify certificate` / `EOF`：系统时间偏差、TLS 握手遭干扰或协议配置错位。
- `bind: address already in use`：本地 `7897/10808` 端口已被后台残留的 `mihomo.exe`/`xray.exe` 占用，任务管理器结束旧进程即可。
- `context deadline exceeded`：上游节点或内置 DoH DNS 请求超时。

---

## 五、何时联系服务商客服或启动服务替换

当您已经完成上述时间同步、代理关闭更新、切换手机热点测试且日志依然明确提示远端节点拒连（`connection refused` / `EOF`）时，说明问题大概率出在服务商入口或节点侧：
1. 先带着「系统版本 + 客户端版本 + 具体报错日志截图（注意脱敏隐藏订阅链接）」联系官网工单核实是否正在更换入口或节点维护。
2. 若服务商长期无人响应、工单停摆或全线超时超过 72 小时，请参考 [风险与替代专题](/risk/) 与 [服务横向对比中心](/compare/) 切换至备用方案。
