---
title: "系统代理设置教程与端口管理：混合端口 7897/10808、浏览器接管及终端 CLI 代理配置"
description: "详述 Windows/macOS 系统代理（System Proxy）工作机制、常见混合监听端口标准（7897/7890/10808）、浏览器插件冲突排除以及不靠 TUN 模式给终端命令行临时挂载代理的精确命令。"
h1: "系统代理设置、混合端口管理及终端环境变量配置全解"
quickAnswer: "「系统代理（System Proxy）」相当于代理软件向操作系统登记的一块“全局引导牌”（比如 `127.0.0.1:7897`），告诉浏览器按此出口发包，几乎零底层系统侵入且稳定性高。使用时牢记三条铁律：**1）同时只激活一款客户端的系统代理，避免端口 `7897`/`10808` 打架抢占；2）确保 Chrome/Edge 的代理扩展（如 SwitchyOmega）不乱锁死已停用的老端口；3）PowerShell / Terminal / Git 命令行不吃系统代理，除了开 TUN 外更轻快的做法是直接在终端窗口赋值 `http_proxy` / `https_proxy` 环境变量！** 任何时候关闭软件前请正常右键「退出」以免遗留断网。"
categoryLabel: "端口与代理"
subTopic: "系统代理设置"
pubDate: "2026-11-27"
updatedDate: "2026-11-27"
author: "链接排障桌面工程组"
reviewer: "商业合规与数据审校组"
sources: ["clients/clash-verge/windows", "guides/v2rayn-guide", "troubleshooting/system-proxy-conflict"]
tags: ["系统代理设置", "HTTP代理端口", "终端设置代理", "7897端口冲突"]
audienceLevel: "novice"
schemaType: "HowTo"
order: 9
faqs:
  - question: "常见的代理端口（如 `7890`、`7897`、`10808`、`10809`）到底是什么意思？改了这个数字会提升网速吗？"
    answer: "它们只是软件在自己本机 `127.0.0.1` 上开的一个虚拟网络接收信箱门牌号，**对境外网络速率本身没有任何哪怕 0.01% 的加成影响**！业界惯例一般老版 Clash 系常用 `7890`，Clash Verge Rev 现多用 **混合端口 `7897`（一个端口同时接管 HTTP 与 SOCKS5 请求，极方便）**，v2rayN 默认 SOCKS `10808` / HTTP `10809`。唯有当某个端口在电脑里被别的旧软件或者 WSL 占用报 `bind failed` 错误时，进设置随便顺手改个 `7899` 之类空端口号就能恢复正常！"
  - question: "怎么用命令行一眼查清现在是不是有流氓僵尸进程死死霸占着我的 7897 代理端口导致软件报错？"
    answer: "非常简单！打开终端执行以下定位命令：**Windows CMD**：`netstat -ano | findstr 7897`，最右边一列数字就是占据者的进程编号 PID，记下后去任务管理器按 PID 查找或 `taskkill /F /PID 编号` 即可终结残留旧核心；**macOS / Linux Terminal**：运行 `lsof -i :7897`，一眼看清是谁死占用着那个端口。"
  - question: "不想开全机的 TUN 虚拟网卡，怎么最快让我的终端里 `git clone` / `curl` / `pip` / `npm` 走上代理拉国外仓库？"
    answer: "直接把客户端顶部小菜单栏带的「复制终端代理命令」复制贴入当前终端即可（以混合端口 7897 为例）：PowerShell 执行 `$env:HTTP_PROXY=\"http://127.0.0.1:7897\"; $env:HTTPS_PROXY=\"http://127.0.0.1:7897\"`；macOS/Linux Bash/Zsh 执行 `export http_proxy=http://127.0.0.1:7897 https_proxy=http://127.0.0.1:7897`。只在当前这一个终端标签页有效，关窗即消，丝毫不动全身骨，极其干净专业！"
  - question: "如果我在局域网想把这台电脑的代理端口分享给同一个 Wi-Fi 下面的 Switch、PS5 或另一台无客户端电脑连，要怎么改？"
    answer: "去客户端设置开关打开 **「允许局域网连接（Allow LAN）」**——它的作用是让软件的监听地址从单机闭环 `127.0.0.1` 放宽成 `0.0.0.0`（监听这台主机的全网卡 IP，例如 `192.168.1.50`）。随后在其他设备手动填写 HTTP 代理服务器为 `192.168.1.50`、端口 `7897`，并检查 Windows Defender 防火墙放行该应用内网通信即可实现零配置共享（切记别把 Allow LAN 暴露进未受保护公共开放 Wi-Fi！）。"
relatedLinks:
  - label: "系统代理残留与关闭代理后全面断网紧急修复"
    href: "/troubleshooting/system-proxy-conflict/"
  - label: "已连接但浏览器就是打不开网页综合排障"
    href: "/troubleshooting/connected-no-internet/"
  - label: "TUN 模式开启指引（无需手动敲环境变量）"
    href: "/guides/tun-mode/"
  - label: "Windows 客户端选型比较与默认端口列表"
    href: "/clients/windows/"
---

## 系统代理背后的三方关系：客户端 ➔ OS 注册表 ➔ 浏览器与插件

很多人被系统代理绕晕，只是因为没看见它其实横跨了三个独立位置：
1. **代理客户端核心（如 `mihomo.exe`）** 在本地开启监听端口（比如 `127.0.0.1:7897`）；
2. **客户端开启“系统代理”开关** 时，自动改写 Windows/macOS 系统设置里面的代理地址指针；
3. **浏览器（Chrome/Edge/Safari）** 发网页请求时去读系统那个代理指针——**但如果浏览器里你之前另外装过 `SwitchyOmega / ZeroOmega` 插件并且切换在非“系统代理”的自定义配置上，插件就会强行压过系统设置导致页面死活报错 `ERR_PROXY_CONNECTION_FAILED`！**

---

## 各主流客户端默认端口对照与环境快捷复制命令

| 客户端软件 | 默认主监听端口类型 | Windows PowerShell 终端临时变量命令 | macOS / Linux Zsh/Bash 终端命令 |
|---|---|---|---|
| **Clash Verge Rev / FlClash** | 混合（HTTP+SOCKS）默认 **`7897`**（旧系多 **`7890`**） | `$env:HTTPS_PROXY="http://127.0.0.1:7897"` | `export https_proxy=http://127.0.0.1:7897` |
| **v2rayN** | 混合 **`10808`** / **`10809`**（查底栏提示） | `$env:HTTPS_PROXY="http://127.0.0.1:10808"` | `export https_proxy=http://127.0.0.1:10808` |
| **Shadowrocket（局域网共享开启时）** | 局域网端口常示为 **`1082`** | 同 Wi-Fi 设备设置 HTTP 代理填手机局域网 IP + `1082` | 注意确保仅在自家受信任内网局域网打开 Allow LAN |

---

## 端口冲突、代理残留断网的三分钟排查动作（参照页首诊断流）

一旦出现浏览器报 `代理服务器连接失败（ERR_PROXY_CONNECTION_FAILED）`、软件一开启即报红字端口被占或者直接整个电脑断网，依照以下四条一分钟收工：
1. **先手关系统代理救网**：Win10/11 按快捷键 `Win + I` →「网络和 Internet」→「代理」→ 把手动设置代理下的 **「使用代理服务器」滑块直接切到“关（Off）”**，浏览器国内网页瞬间满血畅通；
2. **排查并解绑多余插件扩展**：检查右上角浏览器扩展栏，把无关或过时的代理切换扩展禁用或者点回「[系统代理]」；
3. **结束后台未退净的残留核心**：用上文提到的 `netstat -ano | findstr 7897` 查出残留僵死 PID 并清理，养成以后关机或休眠换网之前先正规点击客户端菜单 「**退出**」 的习惯（深度清理技巧看 [系统代理冲突全集](/troubleshooting/system-proxy-conflict/)）；
4. **验证真连接直连测试**：一切恢复后，在终端按配置好环境运行 `curl -I --proxy http://127.0.0.1:7897 https://www.google.com/generate_204`，稳定输出 `HTTP/1.1 204 No Content` 代表全链路顺畅通过！
