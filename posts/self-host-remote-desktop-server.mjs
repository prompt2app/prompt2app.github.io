export default {
 "cat": "opensource",
 "date": "2026-12-30",
 "order": 0,
 "image": "/img/card-ppdesk.webp",
 "note": "PPDesk（PP远程）是我们自己做的开源软件，采用 AGPL-3.0 许可证，免费、无广告。",
 "cta": [
  "看部署说明",
  "https://github.com/prompt2app/ppdesk/blob/main/deploy/README.md"
 ],
 "title": "PPDesk 自建服务器教程：一条命令，搭一台自己的远程桌面服务器",
 "desc": "用开源的 PPDesk 自建远程桌面服务器：选什么配置、放行哪些端口、怎么检查，以及一小时用多少流量。",
 "body": "<p>远程桌面软件大多连厂商的服务器。偶尔用没问题，给团队天天用，就会碰到排队、限速，或者公司不允许数据经过第三方。这时可以自己搭一台。下面用我们开源的 <a href=\"https://prompt2app.cn/apps/ppdesk/\">PPDesk（PP远程）</a> 走一遍。</p>\n<h2>先弄清服务器做什么</h2><p>它做两件事：</p><ul><li><b>牵线</b>：让两台电脑找到对方。只传很小的消息，几乎不占资源。</li><li><b>中转</b>：两边网络无法直连时，画面从服务器绕一下。这部分才吃带宽。</li></ul><p>能直连时，画面不经过服务器。</p>\n<h2>选什么配置</h2><table><tr><th>项目</th><th>建议</th></tr><tr><td>CPU 和内存</td><td>1 核 1G。实测在线 70 台设备，约占 30 MB 内存</td></tr><tr><td>磁盘</td><td>10 GB</td></tr><tr><td>带宽</td><td>每路中转 2–5 Mbps</td></tr><tr><td>流量</td><td>每路中转每小时 1–2 GB</td></tr><tr><td>系统</td><td>Ubuntu 20.04+、Debian 11+、CentOS 8+</td></tr><tr><td>地区</td><td>两边都在国内选国内；跨境选香港或东京</td></tr></table><p>按流量计费的机器，中转用多了账单会很可观，建议选固定带宽套餐。</p>\n<h2>第一步：放行端口</h2><p>在云服务器控制台的「安全组」或「防火墙」里放行：</p><ul><li>TCP：80、443、3478、5349</li><li>UDP：3478、49160-49999</li></ul><p>装好后连不上，最常见的原因就是这里漏了。</p>\n<h2>第二步：运行安装命令</h2><pre>curl -fsSL https://raw.githubusercontent.com/prompt2app/ppdesk/main/deploy/install.sh | sudo bash</pre><p>脚本会装 Docker、生成密钥、申请 HTTPS 证书并启动服务，最后打印一个 <code>wss://</code> 开头的地址。没有域名也可以，它会用免费的 <code>公网IP.sslip.io</code>。</p><p>这条命令用管理员权限运行网上的脚本。不放心的话，先在 <a href=\"https://github.com/prompt2app/ppdesk/blob/main/deploy/install.sh\">GitHub</a> 上看一遍内容再执行。</p>\n<h2>第三步：两台电脑都填上地址</h2><p>打开「设置 → 信令服务器地址」，填入刚才的地址并保存。显示「已连接」「已加密」就好了。两台电脑要填同一个地址，否则找不到对方。</p><figure><img src=\"/img/ppdesk-main.webp\" alt=\"PPDesk 主界面，显示本机的设备 ID 和验证码\" loading=\"lazy\"><figcaption>连上自己的服务器后，用法和原来一样</figcaption></figure>\n<h2>用之前先限制带宽</h2><p>配置文件是 <code>/opt/ppdesk/deploy/.env</code>。默认不限人数，小带宽的机器建议加上：</p><pre># 最多同时 5 路中转，直连不受影响\nMAX_RELAY_SESSIONS=5\n# 中转总带宽，单位是字节每秒，这里是 30 Mbps\nBPS_CAPACITY=3750000</pre><p>改完在 <code>/opt/ppdesk/deploy</code> 目录运行 <code>docker compose up -d</code> 生效。</p>\n<h2>容易卡住的地方</h2><ul><li><b>80、443 已被网站占用</b>：脚本会停下来，不会覆盖你的网站。部署说明里有和现有 Nginx、Caddy 共用的办法。</li><li><b>国内服务器</b>：拉 Docker 镜像可能很慢，要先配置镜像加速。用 80、443 对外提供服务，一般要求域名备案。</li><li><b>电脑上开着代理软件</b>：给服务器地址加一条直连规则。</li><li><b>升级</b>：重新运行一次安装命令，密钥和配置会保留。</li></ul>\n<h2>什么情况不用自己搭</h2><p>只是偶尔帮家人修电脑，用默认的免费服务器就够了：能直连的不限人数，需要中转的同时最多 20 个，满了稍后再试。自己搭意味着每月付服务器的钱，还要记得升级。</p>"
};
