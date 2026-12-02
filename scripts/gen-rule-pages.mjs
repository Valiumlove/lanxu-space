#!/usr/bin/env node
// 为 MultiClientProxyCore 的每条规则生成一个静态页（SEO），外加索引页与 sitemap-rules.xml。
// 数据来自 MCPC 的 index/<客户端>.json（jsDelivr 优先、raw 兜底，与站点自身的加载顺序一致）。
// 产物先写临时目录、全部完成再整体换入 rules/：中途失败不留残缺页面（工作流里本步 continue-on-error）。
import { readFile, writeFile, mkdir, rm, rename, mkdtemp } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CLIENTS = ["Surge", "Mihomo", "QuantumultX", "Loon", "Shadowrocket", "Stash", "SingBox", "Egern"];
const EXT = { Surge: "list", Mihomo: "yaml", QuantumultX: "list", Loon: "list", Shadowrocket: "list", Stash: "yaml", SingBox: "json", Egern: "yaml" };
const SITE = "https://lanxu-space.pages.dev";
const RAW = "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main";

const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const today = new Date().toISOString().slice(0, 10);

async function fetchJson(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}
async function fetchIndex(client) {
  // 构建期脚本跑在 CI 里，raw 是权威且实时的（jsDelivr 的 @main 缓存可能滞后数小时，只作兜底）
  try { return await fetchJson(`${RAW}/index/${client}.json`); }
  catch { return await fetchJson(`https://cdn.jsdelivr.net/gh/Valiumlove/MultiClientProxyCore@main/index/${client}.json`); }
}

const STYLE = `body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"PingFang SC","Microsoft YaHei",sans-serif;margin:0;background:#f5f5f7;color:#1d1d1f;line-height:1.6}
main{max-width:760px;margin:0 auto;padding:24px 16px 48px}h1{font-size:26px;margin:8px 0 4px}.cn{color:#6e6e73;font-size:17px}
.card{background:#fff;border-radius:12px;padding:16px;margin:16px 0;box-shadow:0 1px 3px rgba(0,0,0,.06)}
table{width:100%;border-collapse:collapse;font-size:14px}th,td{text-align:left;padding:8px 6px;border-bottom:1px solid #eee}th{color:#6e6e73;font-weight:600}
a{color:#007aff;text-decoration:none}a:hover{text-decoration:underline}.stale{background:#fff4e0;border:1px solid #ffcc80;color:#8a5a00;border-radius:8px;padding:10px 12px;margin:12px 0;font-size:14px}
button{background:#007aff;color:#fff;border:0;border-radius:8px;padding:4px 10px;font-size:13px;cursor:pointer}footer{margin-top:32px;font-size:14px;color:#6e6e73}ul{columns:2;column-gap:24px;padding-left:18px}li{margin:3px 0;break-inside:avoid}@media(max-width:560px){ul{columns:1}}`;

function rulePage(name, info) {
  const enc = encodeURIComponent(name);
  const cn = info.chinese_name && info.chinese_name !== name ? info.chinese_name : "";
  const staleClient = CLIENTS.map((c) => info.clients[c]).find((x) => x?.stale);
  const rows = CLIENTS.map((c) => {
    const e = info.clients[c];
    if (!e) return "";
    const url = `${RAW}/rules/${c}/${name}.${EXT[c]}`;
    const types = Object.entries(e.type_counts || {}).map(([t, n]) => `${t} ${n}`).join(" · ");
    return `<tr><td>${c}${e.stale ? "（冻结）" : ""}</td><td>${e.total_line_count ?? ""}</td><td>${esc(e.rule_updated_at || "—")}</td><td><a href="${url}" rel="nofollow">订阅文件</a> <button data-copy="${url}">复制链接</button><br><small>${esc(types)}</small></td></tr>`;
  }).join("\n");
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(name)}${cn ? `（${esc(cn)}）` : ""} 规则集 · Lanxu Space</title>
<meta name="description" content="${esc(name)}${cn ? ` ${esc(cn)}` : ""} 代理规则集，覆盖 Surge / Mihomo / Quantumult X / Loon / Shadowrocket / Stash / SingBox / Egern 八个客户端，每日自动更新。">
<link rel="canonical" href="${SITE}/rules/${enc}.html">
<meta property="og:title" content="${esc(name)} 规则集 · Lanxu Space">
<meta property="og:description" content="${esc(cn || name)} · 八客户端规则集，每日自动更新">
<meta property="og:type" content="website">
<style>${STYLE}</style>
</head>
<body>
<main>
<p><a href="/">← Lanxu Space 首页</a> · <a href="/rules/">全部规则索引</a></p>
<h1>${esc(name)}</h1>
${cn ? `<div class="cn">${esc(cn)}</div>` : ""}
${staleClient ? `<div class="stale">该规则集的上游来源已停更，内容冻结于 ${esc(staleClient.frozen_since || "较早日期")}；保留在目录中仅为兼容已有订阅，不代表内容新鲜。</div>` : ""}
<div class="card">
<table>
<tr><th>客户端</th><th>条目数</th><th>更新日期</th><th>订阅</th></tr>
${rows}
</table>
</div>
<p>数据来源：<a href="https://github.com/Valiumlove/MultiClientProxyCore" rel="nofollow">MultiClientProxyCore</a> 每日自动构建；本页由 Lanxu Space 于 ${today} 生成。</p>
<footer><a href="/">Lanxu Space</a> · 让连接更从容</footer>
</main>
<script>document.querySelectorAll("[data-copy]").forEach(b=>b.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent="已复制";setTimeout(()=>b.textContent="复制链接",1500);}catch{}}));</script>
</body>
</html>
`;
}

async function main() {
  const merged = new Map();
  for (const client of CLIENTS) {
    const idx = await fetchIndex(client);
    for (const r of idx.rules || []) {
      if (!merged.has(r.name)) merged.set(r.name, { chinese_name: r.chinese_name || "", clients: {} });
      merged.get(r.name).clients[client] = r;
    }
  }
  const names = [...merged.keys()].sort();
  if (!names.length) throw new Error("未取得任何规则索引");
  const stage = await mkdtemp(join(ROOT, ".rules-stage-"));
  for (const name of names) await writeFile(join(stage, `${name}.html`), rulePage(name, merged.get(name)));
  const items = names.map((n) => {
    const info = merged.get(n);
    const stale = CLIENTS.some((c) => info.clients[c]?.stale);
    const cn = info.chinese_name && info.chinese_name !== n ? info.chinese_name : "";
    return `<li><a href="/rules/${encodeURIComponent(n)}.html">${esc(n)}</a>${cn ? ` · ${esc(cn)}` : ""}${stale ? " · <span>冻结</span>" : ""}</li>`;
  }).join("\n");
  await writeFile(join(stage, "index.html"), `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>全部规则集索引（${names.length} 条） · Lanxu Space</title>
<meta name="description" content="Lanxu Space 收录的 ${names.length} 条代理规则集索引，覆盖八个客户端，每日自动更新。">
<link rel="canonical" href="${SITE}/rules/">
<style>${STYLE}</style>
</head>
<body>
<main>
<p><a href="/">← Lanxu Space 首页</a></p>
<h1>全部规则集（${names.length} 条）</h1>
<p>每条规则集有独立页面，含八个客户端的订阅链接与条目构成。本索引于 ${today} 生成。</p>
<ul>
${items}
</ul>
<footer><a href="/">Lanxu Space</a> · 让连接更从容</footer>
</main>
</body>
</html>
`);
  const urls = [`${SITE}/rules/`, ...names.map((n) => `${SITE}/rules/${encodeURIComponent(n)}.html`)];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join("\n")}\n</urlset>\n`;
  const smTmp = join(ROOT, ".sitemap-rules.tmp");
  await writeFile(smTmp, sitemap);
  await rm(join(ROOT, "rules"), { recursive: true, force: true });
  await rename(stage, join(ROOT, "rules"));
  await rename(smTmp, join(ROOT, "sitemap-rules.xml"));
  console.log(`gen-rule-pages: 生成 ${names.length} 条规则页 + 索引页 + sitemap-rules.xml`);
}

await main();
