// sync-upstream.mjs — Lanxu Space 上游自持同步脚本
// 零依赖，Node 20+。每天由 GitHub Actions 定时跑（见 .github/workflows/sync-upstream.yml），
// 也可以本地跑：node scripts/sync-upstream.mjs [站点仓库根目录]
// 只做一件事：把上游目录拉下来校验后存成 data/*.json 快照，失败时绝不覆盖旧快照。
// 校验规则照抄站内 upstream.js / module-source.js 里前端用的同一套 validate*，
// 所以写进去的快照前端一定能读。
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = process.argv[2] || process.cwd();
const DATA = join(ROOT, "data");
const TIMEOUT_MS = 15000;

const REPO = "Valiumlove/MultiClientProxyCore";
const RAW = `https://raw.githubusercontent.com/${REPO}/release`;
const JSDELIVR = `https://cdn.jsdelivr.net/gh/${REPO}@release`;

// 上游死了也别全军覆没：目录只依赖这一个仓库 + 两个站。
// 规则文件本身有 1185×3 个，全镜像不现实；只镜像置顶的 10 个常用规则 ×3 客户端，
// 以及 egern-source.js 里写死的 9 个 Egern 文件。Advertising / Privacy 这类几十万行的
// 大表刻意排除——它们只走 jsDelivr 第二通道，不进仓库。
const FEATURED_RULES = [
  "Apple", "GitHub", "YouTube", "OpenAI", "Telegram",
  "Lan", "Netflix", "Spotify", "Microsoft", "Steam",
];

const EGERN_FILES = [
  { url: "https://raw.githubusercontent.com/jnlaoshu/MySelf/main/Egern/Widget/Widgets.yaml", out: "data/egern-widgets-collection.yaml" },
  { url: "https://raw.githubusercontent.com/CallMeKingsley97/useful-module/main/github-stars.yaml", out: "data/egern-github-stars.yaml" },
  { url: "https://raw.githubusercontent.com/CallMeKingsley97/useful-module/main/life-progress.yaml", out: "data/egern-life-progress.yaml" },
  { url: "https://raw.githubusercontent.com/sub-store-org/Sub-Store/master/config/Egern.yaml", out: "data/egern-sub-store.yaml" },
  { url: "https://raw.githubusercontent.com/chavyleung/scripts/master/box/rewrite/boxjs.rewrite.surge.sgmodule", out: "data/egern-boxjs.sgmodule" },
  { url: "https://raw.githubusercontent.com/Script-Hub-Org/Script-Hub/main/modules/script-hub.surge.sgmodule", out: "data/egern-script-hub.sgmodule" },
  { url: "https://raw.githubusercontent.com/kaifangshijie/Egern2/main/ip-health.srmodule", out: "data/egern-ip-health-medium.srmodule" },
  { url: "https://raw.githubusercontent.com/kaifangshijie/Egern/main/ip-health.srmodule", out: "data/egern-ip-health-large.srmodule" },
  { url: "https://raw.githubusercontent.com/nekosayax/TiebaLite/main/Tieba.Lite.yaml", out: "data/egern-tieba-lite.yaml" },
];

// 浏览器标识：yfamily 在 GitHub Actions 上回 403（2026-11-29 手动补跑时），
// 脚本默认标识（Node undici）疑似被对方 WAF 挡；改发浏览器 UA + Accept。
// 对 raw/jsDelivr 等其他源无影响，只是多带几个请求头。
const BROWSER_HEADERS = {
  "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
  "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
};

async function fetchText(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS), headers: BROWSER_HEADERS });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

// yfamily 连接本身也不稳（本地实测：同 UA 有时 200、有时直接断连），
// 所以单页失败时重试 3 次、间隔 1s/2s，仍失败才记 failed、保留旧快照。
async function fetchTextWithRetry(url, attempts = 3) {
  let lastError;
  for (let i = 0; i < attempts; i++) {
    try { return await fetchText(url); }
    catch (e) {
      lastError = e;
      if (i < attempts - 1) await new Promise((r) => setTimeout(r, 1000 * (i + 1)));
    }
  }
  throw lastError;
}

async function fetchJsonWithFallbacks(urls) {
  let lastError;
  for (const url of urls) {
    try {
      return { data: JSON.parse(await fetchText(url)), via: url };
    } catch (e) { lastError = e; }
  }
  throw lastError ?? new Error("all channels failed");
}

// —— 校验：与前端 validate* 保持一致 ——
function validateIndex(index, client, fileRe) {
  if (!index || index.client !== client || !Array.isArray(index.rules) || !index.rules.length)
    throw new Error(`${client} 索引格式不正确`);
  for (const e of index.rules) {
    if (!e || typeof e.name !== "string" || !e.name.trim() ||
        typeof e.file !== "string" || !fileRe.test(e.file) ||
        !Number.isInteger(e.total_line_count) || e.total_line_count < 0)
      throw new Error(`${client} 索引包含无效条目: ${e?.name}`);
  }
}

function validateModules(entries) {
  if (!Array.isArray(entries) || !entries.length) throw new Error("模块目录为空");
  const slugs = new Set();
  for (const e of entries) {
    if (!e || typeof e.slug !== "string" || !/^[A-Za-z0-9_-]+$/.test(e.slug) ||
        slugs.has(e.slug) || typeof e.name !== "string" || !e.name.trim() ||
        e.rawUrl !== `https://son.zhiaon.top/m/${e.slug}.sgmodule`)
      throw new Error(`模块目录包含无效条目: ${e?.slug}`);
    slugs.add(e.slug);
  }
}

function validateEgernHub(catalog) {
  if (!Array.isArray(catalog)) throw new Error("Egern Hub 目录不是数组");
  const resources = catalog.filter((e) =>
    e?.kind === "modules" || (e?.kind === "widgets" && ["egern", "derived"].includes(e.format)));
  if (!resources.length) throw new Error("Egern Hub 目录未找到模块或小组件");
  for (const e of resources) {
    if (typeof e.id !== "string" || typeof e.name !== "string" ||
        typeof e.file !== "string" || !/^modules\/[^?#]+\.yaml$/.test(e.file) ||
        e.file.split("/").includes(".."))
      throw new Error(`Egern Hub 目录包含无效资源: ${e?.id}`);
  }
  return resources;
}

async function fetchEgernHubCatalog() {
  const home = await fetchText("https://egern.pages.dev/");
  const path = home.match(/assets\/data\/catalog\.[a-z0-9]+\.json/i)?.[0];
  if (!path) throw new Error("Egern Hub 首页没有提供目录地址");
  return JSON.parse(await fetchText(new URL(path, "https://egern.pages.dev/").href));
}

async function writeJson(relPath, data) {
  const p = join(ROOT, relPath);
  await mkdir(dirname(p), { recursive: true });
  await writeFile(p, JSON.stringify(data));
}

async function writeText(relPath, text) {
  const p = join(ROOT, relPath);
  await mkdir(dirname(p), { recursive: true });
  await writeFile(p, text);
}

// 并发池：镜像文件多，分批拉
async function mapPool(items, size, fn) {
  const out = [];
  for (let i = 0; i < items.length; i += size) {
    out.push(...await Promise.all(items.slice(i, i + size).map(fn)));
  }
  return out;
}

const status = { updated: new Date().toISOString(), sources: [], mirrors: { ok: [], failed: [] } };
let failed = false;

async function syncCatalog(id, urls, out, validate) {
  try {
    const { data, via } = await fetchJsonWithFallbacks(urls);
    validate(data);
    await writeJson(out, data);
    const count = Array.isArray(data) ? data.length : (data.rules?.length ?? data.resources?.length ?? 0);
    status.sources.push({ id, status: "ok", via: via.includes("jsdelivr") ? "jsdelivr" : "raw", count });
    console.log(`ok   ${id}: ${count} 条 (${via.includes("jsdelivr") ? "jsDelivr" : "raw"})`);
    return data;
  } catch (e) {
    failed = true;
    status.sources.push({ id, status: "failed", error: String(e.message ?? e) });
    console.error(`FAIL ${id}: ${e.message ?? e}（保留旧快照）`);
    return null;
  }
}

const indexes = {};
indexes.surge = await syncCatalog("surge-index",
  [`${RAW}/index/Surge.json`, `${JSDELIVR}/index/Surge.json`],
  "data/surge-index.json",
  (d) => validateIndex(d, "Surge", /^rules\/Surge\/[^/]+\.list$/));
indexes.egern = await syncCatalog("egern-index",
  [`${RAW}/index/Egern.json`, `${JSDELIVR}/index/Egern.json`],
  "data/egern-index.json",
  (d) => validateIndex(d, "Egern", /^rules\/Egern\/[^/]+\.yaml$/));
indexes.mihomo = await syncCatalog("mihomo-index",
  [`${RAW}/index/Mihomo.json`, `${JSDELIVR}/index/Mihomo.json`],
  "data/mihomo-index.json",
  (d) => validateIndex(d, "Mihomo", /^rules\/Mihomo\/[^/]+\.yaml$/));
indexes.loon = await syncCatalog("loon-index",
  [`${RAW}/index/Loon.json`, `${JSDELIVR}/index/Loon.json`],
  "data/loon-index.json",
  (d) => validateIndex(d, "Loon", /^rules\/Loon\/[^/]+\.list$/));
indexes.quantumultx = await syncCatalog("quantumultx-index",
  [`${RAW}/index/QuantumultX.json`, `${JSDELIVR}/index/QuantumultX.json`],
  "data/quantumultx-index.json",
  (d) => validateIndex(d, "QuantumultX", /^rules\/QuantumultX\/[^/]+\.list$/));
indexes.shadowrocket = await syncCatalog("shadowrocket-index",
  [`${RAW}/index/Shadowrocket.json`, `${JSDELIVR}/index/Shadowrocket.json`],
  "data/shadowrocket-index.json",
  (d) => validateIndex(d, "Shadowrocket", /^rules\/Shadowrocket\/[^/]+\.list$/));
indexes.stash = await syncCatalog("stash-index",
  [`${RAW}/index/Stash.json`, `${JSDELIVR}/index/Stash.json`],
  "data/stash-index.json",
  (d) => validateIndex(d, "Stash", /^rules\/Stash\/[^/]+\.yaml$/));
indexes.singbox = await syncCatalog("singbox-index",
  [`${RAW}/index/SingBox.json`, `${JSDELIVR}/index/SingBox.json`],
  "data/singbox-index.json",
  (d) => validateIndex(d, "SingBox", /^rules\/SingBox\/[^/]+\.json$/));
await syncCatalog("modules-source",
  ["https://son.zhiaon.top/data/modules.json"],
  "data/modules-source.json", validateModules);

// Egern Hub：先读已落盘的快照做兜底校验源，拉不到新目录也不报错退出、只记 failed
try {
  const catalog = await fetchEgernHubCatalog();
  validateEgernHub(catalog);
  const kept = catalog.filter((r) => r.kind === "modules" || r.kind === "widgets");
  if (kept.length < 900) throw new Error(`egern-hub 过滤后条目过少：${kept.length}`);
  await writeJson("data/egern-hub-catalog.json",
    { source: "https://egern.pages.dev/", updated: new Date().toISOString(), resources: kept });
  status.sources.push({ id: "egern-hub-catalog", status: "ok", via: "egern.pages.dev", count: kept.length });
  console.log(`ok   egern-hub-catalog: ${kept.length} 条（已滤除 rules 类）`);
} catch (e) {
  failed = true;
  status.sources.push({ id: "egern-hub-catalog", status: "failed", error: String(e.message ?? e) });
  console.error(`FAIL egern-hub-catalog: ${e.message ?? e}（保留旧快照）`);
}

// yfamily 目录快照：解析三个客户端页面里的原生文件链接（与 yfamily-source.js 的 parseYfamilyCatalog 同规则）
const YFAMILY_CLIENTS = {
  // 页面改走本站 Worker 通道（/api/yfamily/catalog/<client> 返回同一份页面 HTML）：
  // yfamilys.com 挡 GitHub Actions 的机房 IP（2026-11-29 两次实测：直连全 403，
  // 换浏览器 UA 也没用）；Cloudflare 出口不在黑名单里，网站实时抓取一直走这条路。
  shadowrocket: { page: "https://lanxu-space.pages.dev/api/yfamily/catalog/shadowrocket", dir: "module", exts: ["module", "sgmodule"] },
  quantumultx: { page: "https://lanxu-space.pages.dev/api/yfamily/catalog/quantumultx", dir: "rewrite", exts: ["conf"] },
  stash: { page: "https://lanxu-space.pages.dev/api/yfamily/catalog/stash", dir: "stoverride", exts: ["stoverride"] },
  loon: { page: "https://lanxu-space.pages.dev/api/yfamily/catalog/loon", dir: "plugin", exts: ["plugin"] },
};
function decodeHtmlEntities(value) {
  const named = { amp: "&", quot: '"', apos: "'", lt: "<", gt: ">", nbsp: " " };
  return value.replace(/&(#x[0-9a-f]+|#\d+|amp|quot|apos|lt|gt|nbsp);/gi, (entity, name) => {
    if (name[0] !== "#") return named[name.toLowerCase()] || entity;
    const codepoint = name[1].toLowerCase() === "x"
      ? Number.parseInt(name.slice(2), 16) : Number.parseInt(name.slice(1), 10);
    return codepoint > 0 && codepoint <= 0x10ffff && !(codepoint >= 0xd800 && codepoint <= 0xdfff)
      ? String.fromCodePoint(codepoint) : entity;
  });
}
function parseYfamilyPage(html, clientId) {
  const { dir, exts } = YFAMILY_CLIENTS[clientId];
  const clean = html.replace(/<!--[\s\S]*?-->|<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "");
  const entries = [];
  const seen = new Set();
  for (const m of clean.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a\s*>/gi)) {
    const href = m[1].match(/(?:^|\s)href\s*=\s*(["'])([\s\S]*?)\1/i)?.[2];
    if (!href) continue;
    let url;
    try { url = new URL(decodeHtmlEntities(href), "https://yfamilys.com/"); } catch { continue; }
    const filename = url.pathname.split("/").pop();
    const base = /^([A-Za-z0-9][A-Za-z0-9._+-]{0,199})\.([A-Za-z]+)$/.exec(filename);
    if (url.origin !== "https://yfamilys.com" || url.username || url.password || url.search || url.hash ||
        !base || url.pathname !== `/${dir}/${filename}` || !exts.includes(base[2].toLowerCase())) continue;
    if (seen.has(url.href)) continue;
    seen.add(url.href);
    const name = decodeHtmlEntities(m[2].replace(/<[^>]*>/g, "")).replace(/\s+/g, " ").trim();
    entries.push({ name, sourceUrl: url.href });
  }
  if (!entries.length) throw new Error(`${clientId} 目录为空`);
  return entries;
}
// 逐客户端独立处理：一个客户端失败不再导致其余三个连试都不试；
// 成功的照常写新快照，失败的保留旧快照、只记 failed。
{
  let total = 0;
  let okClients = 0;
  const errors = [];
  const updated = new Date().toISOString();
  for (const clientId of Object.keys(YFAMILY_CLIENTS)) {
    try {
      const resources = parseYfamilyPage(await fetchTextWithRetry(YFAMILY_CLIENTS[clientId].page), clientId);
      if (resources.length < 250) throw new Error(`${clientId} 目录条目过少：${resources.length}（护栏 250）`);
      await writeJson(`data/yfamily-${clientId}.json`,
        { source: "https://yfamilys.com/", client: clientId, updated, resources });
      total += resources.length;
      okClients++;
      console.log(`ok   yfamily-${clientId}: ${resources.length} 条`);
    } catch (e) {
      errors.push(`${clientId}: ${e.message ?? e}`);
      console.error(`FAIL yfamily-${clientId}: ${e.message ?? e}（保留旧快照）`);
    }
  }
  if (okClients === Object.keys(YFAMILY_CLIENTS).length) {
    status.sources.push({ id: "yfamily-catalog", status: "ok", via: "yfamilys.com", count: total });
    console.log(`ok   yfamily-catalog: ${total} 条（分客户端快照）`);
  } else {
    // yfamily 失败只警告、不拖垮整场：网站平时实时抓 yfamily，快照只是兜底；
    // 且该站对抓取并不稳定（GitHub 直连 403、经本站 Worker 也会间歇 502），
    // 为一个兜底源把整场标失败只会让真正的失败被淹没。状态照实记 failed。
    status.sources.push({ id: "yfamily-catalog", status: "failed", error: errors.join("; ") });
    console.error(`WARN yfamily-catalog: ${errors.join("; ")}（成功 ${okClients}/4，失败的保留旧快照，不影响整场结果）`);
  }
}

// —— 镜像置顶规则文件：只用刚拉到的索引里的 file 路径，不硬编码路径 ——
const mirrorJobs = [];
for (const [client, index] of Object.entries(indexes)) {
  if (!index) continue;
  for (const entry of index.rules) {
    if (!FEATURED_RULES.includes(entry.name)) continue;
    const filename = entry.file.split("/").pop();
    mirrorJobs.push({
      label: `${client}/${filename}`,
      urls: [`${RAW}/${entry.file}`, `${JSDELIVR}/${entry.file}`],
      out: `data/mirror/${client}/${filename}`,
    });
  }
}
for (const f of EGERN_FILES) {
  mirrorJobs.push({ label: f.out.split("/").pop(), urls: [f.url], out: f.out });
}

await mapPool(mirrorJobs, 8, async (job) => {
  for (const url of job.urls) {
    try {
      const text = await fetchText(url);
      if (!text.trim()) throw new Error("empty file");
      await writeText(job.out, text);
      status.mirrors.ok.push(job.label);
      return;
    } catch { /* try next channel */ }
  }
  failed = true;
  status.mirrors.failed.push(job.label);
  console.error(`FAIL mirror ${job.label}（保留旧镜像）`);
});

await writeJson("data/sync-status.json", status);
console.log(`\n镜像: ${status.mirrors.ok.length} 成功, ${status.mirrors.failed.length} 失败`);
if (status.mirrors.failed.length) console.log("失败:", status.mirrors.failed.join(", "));
if (failed) { console.error("部分来源失败，旧快照已保留，退出码 1"); process.exit(1); }
console.log("全部来源同步成功。");
