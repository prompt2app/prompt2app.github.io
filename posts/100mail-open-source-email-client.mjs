export default {
 "cat": "opensource",
 "order": 2,
 "date": "2026-12-30",
 "image": "/img/100mail-light.webp",
 "title": "QQ、163、Gmail 邮箱太多？用 100mail 放进一个收件箱",
 "desc": "免费开源的 Mac 和 Windows 邮件客户端，附授权码登录的步骤和常用快捷键。",
 "note": "100mail（百邮）采用 AGPL-3.0 许可证，免费，目前是预览版。",
 "cta": [
  "下载 100mail",
  "https://prompt2app.cn/apps/100mail/"
 ],
 "body": "<figure><img src=\"/img/100mail-light.webp\" alt=\"100mail 的统一收件箱，几个邮箱的邮件排在一起\" loading=\"lazy\"><figcaption>100mail 的统一收件箱，几个邮箱的邮件排在一起</figcaption></figure>\n<p>工作用一个邮箱，注册网站用 QQ 邮箱，国外服务又用 Gmail，每天要开好几个网页。100mail（百邮）把它们放进同一个收件箱，支持 Mac 和 Windows，免费开源。</p>\n<h2>能加哪些邮箱</h2><p>QQ、163、Gmail、iCloud、Outlook 等都可以。所有邮件排在一起看，也能只看某一个账号。</p>\n<h2>为什么填了密码却登录失败</h2><p>QQ、163 这类邮箱，在第三方软件里要用「授权码」登录，不能用平时的密码。大致步骤：</p><ol><li>在网页上登录邮箱，进入设置里关于账号或 IMAP、SMTP 的页面。</li><li>开启 IMAP/SMTP 服务，按提示验证。</li><li>复制生成的授权码，填进 100mail。</li></ol><p>100mail 的添加账号页有获取授权码的入口和说明。授权码等于一把钥匙，不要发给别人；不用了，可以在网页邮箱里停用。</p>\n<h2>用键盘处理邮件更快</h2><div class=\"tb\"><table><tr><th>按键</th><th>作用</th></tr><tr><td>j / k</td><td>下一封 / 上一封</td></tr><tr><td>e</td><td>归档</td></tr><tr><td>r</td><td>回复</td></tr><tr><td>c</td><td>写新邮件</td></tr><tr><td>h</td><td>稍后提醒</td></tr><tr><td>!</td><td>拦截发件人</td></tr></table></div><p>常用的单键可以在设置里改。搜索支持 from:、subject:、has:attachments 这类写法。</p>\n<figure><img src=\"/img/100mail-dark.webp\" alt=\"深色界面，可以跟随系统，也可以手动切换\" loading=\"lazy\"><figcaption>深色界面，可以跟随系统，也可以手动切换</figcaption></figure>\n\n<h2>邮件存在哪里</h2><p>邮件保存在你自己的电脑上。收发直接连接你的邮箱服务商，不会发给我们。源码公开在 GitHub，可以自己检查。</p><p>它还带一个命令行工具，可以让 Claude Code 等 AI 助手查看、搜索和发送邮件。这个功能默认关闭，而且只能访问你勾选的账号。打开之前请想清楚：AI 会读到这些邮件的内容。</p>\n<h2>下载前先看这几条</h2><ul><li>目前是预览版，重要邮件建议同时保留网页邮箱。</li><li>Mac 需要 macOS 11 以上和 Apple 芯片，Intel 版 Mac 暂时用不了。</li><li>Windows 需要 Windows 10 或 11，64 位。</li><li>没有手机版。</li></ul>"
};
