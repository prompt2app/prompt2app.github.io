export default { cat: "opensource", order: 3, date: "2026-12-30", image: "/img/card-ppdesk.webp",
  title: "PPDesk：免费开源的远程桌面，手机也能控制电脑",
  desc: "画面点对点直连，不用注册账号，也可以自己搭服务器。支持 Mac、Windows，安卓手机可以控制电脑。",
  note: "PPDesk（PP远程）采用 AGPL-3.0 许可证，免费、无广告。", cta: ["下载 PPDesk", "https://prompt2app.cn/apps/ppdesk/"],
  body: `<figure><img src="/img/ppdesk-main.webp" alt="PPDesk 远程桌面主界面，显示本机的设备 ID 和验证码"></figure>
<p>PPDesk（PP远程）是一款免费开源的远程桌面软件，可以替代 UU 远程、向日葵的日常远程协助。把本机的设备 ID 和验证码发给对方，对方输入后就能看到并操作你的电脑。源码在 <a href="https://github.com/prompt2app/ppdesk">GitHub</a>。</p>
<h2>画面点对点直连</h2>
<p>能直连时，画面在两台电脑之间点对点传输，服务器只转发连接信息。验证码只在两台电脑之间核对，服务器也看不到。双方网络无法直连时，会改走服务器中转。</p>
<h2>能做什么</h2>
<ul><li>切换显示器，选流畅、均衡或高清画质，工具栏实时显示延迟。</li><li>同步剪贴板，把文件拖进窗口就能发送。</li><li>对方的 Windows 电脑锁屏后，也能远程输密码解锁（需要先在被控电脑上启用）。</li><li>隐私屏：远程时遮住对方的屏幕，并停用那边的键盘和鼠标（需要先在被控电脑上允许）。</li><li>安卓手机可以控制电脑，支持触控板操作和双指缩放。安卓版目前是预览版。</li></ul>
<figure><img src="/img/ppdesk-auth.webp" alt="PPDesk 连接时输入对方提供的验证码" loading="lazy"><figcaption>连接时输入对方提供的验证码</figcaption></figure>
<h2>免费服务器的限制</h2>
<p>默认连接官方的免费服务器，所有人共用。能直连的连接不限人数；需要中转的，同时最多 20 个，满了要稍后再试。经常使用或给团队用，建议自己搭一台：1 核 1G 的 Linux 云服务器就够，运行一条命令就能装好。</p>
<h2>系统要求</h2>
<p>macOS 12.3 及以上（Apple 芯片或 Intel），Windows 10 / 11 64 位，安卓 ARM64（只能控制别的电脑）。推荐下载 Rust 版，电脑端安装包约 7 MB。</p>` };
