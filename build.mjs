// 生成 docs/（GitHub Pages 直接发布这个目录）。加文章：在 posts/ 放一个 .mjs，然后运行 node build.mjs。
import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
const SITE = "https://prompt2app.github.io", CN = "https://prompt2app.cn";
const GOOGLE = "W3INZsBD55RJv1gZVE4FTwDIX4RVGmTihpIWwXg6KD0"; // Search Console 的验证标记，不要删
const BING = "0E467D5438F2F8B9B086B3A1BA8CB274"; // 必应站长后台的验证标记，不要删
const CATS = { case: "案例", guide: "教程", opensource: "开源软件" };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const posts = (await Promise.all(readdirSync("posts").filter((f) => f.endsWith(".mjs")).map(async (f) => ({ slug: f.slice(0, -4), ...(await import(`./posts/${f}`)).default }))))
  .sort((a, b) => b.date.localeCompare(a.date) || a.order - b.order);
const page = ({ title, desc, path, body, cat = "", image = "/img/og.png", ld, noindex }) => `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex,follow">\n' : ""}${GOOGLE && path === "/" ? `<meta name="google-site-verification" content="${GOOGLE}">\n<meta name="msvalidate.01" content="${BING}">\n` : ""}<link rel="canonical" href="${SITE}${path}">
<meta property="og:type" content="${ld ? "article" : "website"}">
<meta property="og:site_name" content="Prompt2App 资讯">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${SITE}${image}">
<link rel="icon" href="/img/favicon.png">
<link rel="alternate" type="application/rss+xml" title="Prompt2App 资讯" href="/feed.xml">
<link rel="stylesheet" href="/style.css">
${ld ? `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>\n` : ""}</head>
<body>
<header><div class="w"><a class="logo" href="/"><img src="/img/favicon.png" alt="" width="28" height="28">Prompt2App 资讯</a><nav><a href="/"${path === "/" ? ' class="on"' : ""}>全部</a>${Object.entries(CATS).map(([k, v]) => `<a href="/${k}/"${cat === k ? ' class="on"' : ""}>${v}</a>`).join("")}</nav><a class="btn" href="${CN}/">去官网<span> prompt2app.cn</span></a></div></header>
${body}
<footer><a href="${CN}/">Prompt2App 官网</a><a href="${CN}/cases/">案例</a><a href="${CN}/tutorials/">视频教程</a><a href="https://github.com/prompt2app">GitHub</a><a href="/feed.xml">RSS</a></footer>
</body>
</html>
`;
const out = (p, s) => { const d = `docs${p.slice(0, p.lastIndexOf("/"))}`; mkdirSync(d, { recursive: true }); writeFileSync(`docs${p}`, s); };
const list = (ps) => `<div class="list">${ps.map((p) => `<a class="it" href="/${p.slug}/"><img src="${p.image}" alt=""><div><h2>${esc(p.title)}</h2><p>${esc(p.desc)}</p><div class="m">${CATS[p.cat]}，${p.date}</div></div></a>`).join("\n")}</div>`;
out("/index.html", page({ title: "Prompt2App 资讯：一句话做软件的案例、教程和开源软件", desc: "Prompt2App 官方资讯：用一句话生成软件、网站和业务系统的真实案例与教程，以及我们免费开源的软件。官网 prompt2app.cn。", path: "/", body: `<div class="w"><h1>Prompt2App 资讯</h1><p class="sub">用一句话做软件的真实案例、教程，和我们开源的免费软件。</p>${list(posts)}</div>` }));
for (const [k, v] of Object.entries(CATS)) out(`/${k}/index.html`, page({ title: `${v} - Prompt2App 资讯`, desc: `Prompt2App ${v}文章列表。`, path: `/${k}/`, cat: k, noindex: true, body: `<div class="w"><h1>${v}</h1><p class="sub">Prompt2App 资讯</p>${list(posts.filter((p) => p.cat === k))}</div>` }));
for (const p of posts) out(`/${p.slug}/index.html`, page({ title: `${p.title} - Prompt2App`, desc: p.desc, path: `/${p.slug}/`, cat: p.cat, image: p.image,
  ld: { "@context": "https://schema.org", "@type": "Article", headline: p.title, description: p.desc, image: SITE + p.image, datePublished: p.date, dateModified: p.updated || p.date, inLanguage: "zh-CN", mainEntityOfPage: `${SITE}/${p.slug}/`, author: { "@type": "Organization", name: "Prompt2App", url: `${CN}/` }, publisher: { "@type": "Organization", name: "Prompt2App", url: `${CN}/`, logo: { "@type": "ImageObject", url: `${SITE}/img/favicon.png` } } },
  body: `<article class="art"><h1>${esc(p.title)}</h1><div class="m">${CATS[p.cat]}，${p.date}</div>${p.body}<div class="end"><span>${p.note}</span><a class="btn" href="${p.cta[1]}">${p.cta[0]}</a></div></article>` }));
out("/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["/", ...posts.map((p) => `/${p.slug}/`)].map((u, i) => `  <url><loc>${SITE}${u}</loc><lastmod>${i ? posts[i - 1].updated || posts[i - 1].date : posts[0].date}</lastmod></url>`).join("\n")}\n</urlset>\n`);
out("/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
out("/feed.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>Prompt2App 资讯</title><link>${SITE}/</link><description>一句话做软件的案例、教程和开源软件</description><language>zh-CN</language>\n${posts.map((p) => `<item><title>${esc(p.title)}</title><link>${SITE}/${p.slug}/</link><guid>${SITE}/${p.slug}/</guid><pubDate>${new Date(p.date + "T00:00:00Z").toUTCString()}</pubDate><description>${esc(p.desc)}</description></item>`).join("\n")}\n</channel></rss>\n`);
writeFileSync("docs/.nojekyll", "");
console.log(`${posts.length} 篇文章`);
