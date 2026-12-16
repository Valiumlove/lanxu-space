// Same-origin Pages API reads yfamily's native links. Static hosting and
// upstream outages use the catalog published by the snapshot sync script.
const YFAMILY_SOURCE = Object.freeze({
  siteUrl: "https://yfamilys.com/",
  snapshotUrl: "data/yfamily-catalog.json",
  catalogApiBase: "/api/yfamily/catalog/",
  fileApiBase: "/api/yfamily/file",
  clients: Object.freeze({
    shadowrocket: Object.freeze({
      name: "Shadowrocket", pageUrl: "https://yfamilys.com/shadowrocket",
      directory: "module", extensions: ["module", "sgmodule"], label: "模块",
    }),
    quantumultx: Object.freeze({
      name: "Quantumult X", pageUrl: "https://yfamilys.com/quantumultx",
      directory: "rewrite", extensions: ["conf"], label: "重写",
    }),
    stash: Object.freeze({
      name: "Stash", pageUrl: "https://yfamilys.com/stash",
      directory: "stoverride", extensions: ["stoverride"], label: "覆写",
    }),
    loon: Object.freeze({
      name: "Loon", pageUrl: "https://yfamilys.com/loon",
      directory: "plugin", extensions: ["plugin"], label: "插件",
    }),
  }),
});

function yfamilyClientSource(clientId) {
  const source = YFAMILY_SOURCE.clients[clientId];
  if (!Object.hasOwn(YFAMILY_SOURCE.clients, clientId)) {
    throw new Error("不支持的 yfamily 客户端。");
  }
  return source;
}

function yfamilyResourceUrl(value, clientId) {
  const source = yfamilyClientSource(clientId);
  if (typeof value !== "string" || /[\s\\]/.test(value)) return null;
  try {
    const url = new URL(value, YFAMILY_SOURCE.siteUrl);
    const filename = url.pathname.split("/").pop();
    // Keep this basename contract aligned with FILE_PATH in _worker.js.
    const basename = /^([A-Za-z0-9][A-Za-z0-9._+-]{0,199})\.([A-Za-z]+)$/.exec(filename);
    const extension = basename?.[2].toLowerCase();
    if (url.origin !== new URL(YFAMILY_SOURCE.siteUrl).origin ||
        url.username || url.password || url.search || url.hash ||
        !basename ||
        url.pathname !== `/${source.directory}/${filename}` ||
        !source.extensions.includes(extension)) return null;
    return url.href;
  } catch {
    return null;
  }
}

function validateYfamilyClientCatalog(entries, clientId) {
  globalThis.CatalogPolicy?.assertCatalogCount(`yfamily-${clientId}`, entries?.length);
  const source = yfamilyClientSource(clientId);
  if (!Array.isArray(entries) || !entries.length) {
    throw new Error(`${source.name} yfamily 目录为空或格式不正确。`);
  }
  const urls = new Set();
  for (const entry of entries) {
    if (!entry || typeof entry.name !== "string" || !entry.name.trim() ||
        entry.name.length > 300 || /[\u0000-\u001f<>]/.test(entry.name) ||
        typeof entry.sourceUrl !== "string" ||
        yfamilyResourceUrl(entry.sourceUrl, clientId) !== entry.sourceUrl ||
        urls.has(entry.sourceUrl)) {
      throw new Error(`${source.name} yfamily 目录包含无效或重复条目。`);
    }
    for (const key of ["description", "author", "instructions"]) {
      if (entry[key] !== undefined &&
          (typeof entry[key] !== "string" || entry[key].length > 20000)) {
        throw new Error(`${source.name} yfamily 条目元数据格式不正确。`);
      }
    }
    if (entry.iconUrl !== undefined) {
      try {
        if (typeof entry.iconUrl !== "string") throw new Error();
        const icon = new URL(entry.iconUrl);
        if (icon.protocol !== "https:" || icon.username || icon.password) throw new Error();
      } catch {
        throw new Error(`${source.name} yfamily 图标地址格式不正确。`);
      }
    }
    urls.add(entry.sourceUrl);
  }
  return entries;
}

function validateYfamilyCatalog(catalog) {
  if (!catalog || catalog.source !== YFAMILY_SOURCE.siteUrl ||
      typeof catalog.updated !== "string" || !Number.isFinite(Date.parse(catalog.updated)) ||
      !catalog.clients || typeof catalog.clients !== "object" || Array.isArray(catalog.clients)) {
    throw new Error("yfamily 目录快照格式不正确。");
  }
  for (const clientId of Object.keys(YFAMILY_SOURCE.clients)) {
    validateYfamilyClientCatalog(catalog.clients[clientId], clientId);
  }
  return catalog;
}

function yfamilyDecodeHtml(value) {
  const named = { amp: "&", quot: '"', apos: "'", lt: "<", gt: ">", nbsp: " " };
  return value.replace(/&(#x[0-9a-f]+|#\d+|amp|quot|apos|lt|gt|nbsp);/gi, (entity, name) => {
    if (name[0] !== "#") return named[name.toLowerCase()] || entity;
    const codepoint = name[1].toLowerCase() === "x"
      ? Number.parseInt(name.slice(2), 16) : Number.parseInt(name.slice(1), 10);
    return codepoint > 0 && codepoint <= 0x10ffff && !(codepoint >= 0xd800 && codepoint <= 0xdfff)
      ? String.fromCodePoint(codepoint) : entity;
  });
}

function parseYfamilyCatalog(html, clientId) {
  yfamilyClientSource(clientId);
  if (typeof html !== "string" || !html.trim()) throw new Error("yfamily 页面内容为空。");
  const entries = [];
  const seen = new Set();
  // Only the native resource anchors are accepted; configuration/tutorial/task
  // links, JavaScript URLs and unrelated origins never enter the catalog.
  const documentHtml = html.replace(/<!--[\s\S]*?-->|<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "");
  const anchors = documentHtml.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a\s*>/gi);
  for (const anchor of anchors) {
    const href = anchor[1].match(/(?:^|\s)href\s*=\s*(["'])([\s\S]*?)\1/i)?.[2];
    if (!href) continue;
    const sourceUrl = yfamilyResourceUrl(yfamilyDecodeHtml(href), clientId);
    if (!sourceUrl || seen.has(sourceUrl)) continue;
    const name = yfamilyDecodeHtml(anchor[2].replace(/<[^>]*>/g, ""))
      .replace(/\s+/g, " ").trim();
    entries.push({ name, sourceUrl });
    seen.add(sourceUrl);
  }
  return validateYfamilyClientCatalog(entries, clientId);
}

function yfamilyCategory(entry) {
  return ResourceMetadata.classify(entry).category;
}

const yfamilyCategoryStyles = Object.freeze({
  ...ResourceMetadata.styles,
  privacy: { icon: "shield", background: "#f7efe5", color: "#FF9500" },
  translation: { icon: "message", background: "#f1eef7", color: "#AF52DE" },
  unlock: { icon: "lock", background: "#f4ede5", color: "#FF9500" },
  media: { icon: "play-circle", background: "#f5eaf0", color: "#FF2D55" },
  development: { icon: "terminal", background: "#edf0f7", color: "#007AFF" },
  network: { icon: "globe", background: "#eaf2f7", color: "#007AFF" },
  other: { icon: "layers", background: "#f0f0eb", color: "#8E8E93" },
});

// Curated entries added by hand (not from yfamily sync); appended after the
// synced catalog so daily sync never overwrites them. Dedupe by sourceUrl.
const YFAMILY_CURATED_RESOURCES = Object.freeze({
  loon: Object.freeze([
    Object.freeze({
      id: "curated:loon:tmall-adblock",
      client: "loon",
      catalogSource: "yfamily",
      name: "天猫去广告",
      type: "module",
      category: "privacy",
      icon: "shield",
      background: "#f7efe5",
      color: "#FF9500",
      description: "移除开屏广告、弹窗广告、下拉二楼与浮标，精简首页、我的、搜索、消息与购物车页，支持自定义首页与我的页。",
      tags: ["Loon", "插件", "去广告", "天猫"],
      filename: "Tmall.plugin",
      sourceUrl: "https://raw.githubusercontent.com/xingjiu29/Tmall/refs/heads/main/Tmall.plugin",
      contentUrl: "https://raw.githubusercontent.com/xingjiu29/Tmall/refs/heads/main/Tmall.plugin",
      thumbnailUrl: "https://raw.githubusercontent.com/xingjiu29/Tmall/main/Tmall.jpg",
      repositoryUrl: "https://github.com/xingjiu29/Tmall",
      sourceName: "xingjiu29/Tmall",
      author: "杏九",
      version: "V15.95.0",
      instructions: "",
      health: "unknown",
      searchText: "天猫去广告 Tmall.plugin 天猫 去广告 杏九 Loon 插件",
    }),
  ]),
});

function createYfamilyResources(entries, clientId) {
  validateYfamilyClientCatalog(entries, clientId);
  const source = yfamilyClientSource(clientId);
  return entries.map((entry) => {
    const filename = new URL(entry.sourceUrl).pathname.split("/").pop();
    const classification = ResourceMetadata.classify(entry);
    const category = classification.category;
    return {
      id: `yfamily:${clientId}:${filename}`,
      client: clientId,
      catalogSource: "yfamily",
      name: entry.name,
      type: "module",
      category,
      categorySource: classification.source,
      categoryEvidence: classification.evidence,
      descriptionSource: entry.description?.trim() ? "catalog" : "name",
      ...yfamilyCategoryStyles[category],
      description: entry.description?.trim() || ResourceMetadata.fallbackDescription({ name: entry.name, type: "module" }),
      tags: [source.name, source.label, "yfamily"],
      filename,
      sourceUrl: entry.sourceUrl,
      contentUrl: `${YFAMILY_SOURCE.fileApiBase}${new URL(entry.sourceUrl).pathname}`,
      originPageUrl: source.pageUrl,
      repositoryUrl: null,
      sourceName: "yfamily",
      author: entry.author || "",
      instructions: entry.instructions || "",
      ...(entry.iconUrl ? { iconUrl: entry.iconUrl } : {}),
      health: "unknown",
      searchText: [entry.name, filename, entry.description, entry.author, source.name, source.label, "yfamily"].filter(Boolean).join(" "),
    };
  }).concat((YFAMILY_CURATED_RESOURCES[clientId] || []).filter(
    (curated) => !entries.some((entry) => entry.sourceUrl === curated.sourceUrl),
  ));
}

const yfamilyCatalogCaches = new Map();
const yfamilyLiveCatalogCaches = new Map();

async function yfamilyFetch(url, type) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(url, {
      signal: controller.signal, cache: "no-cache", credentials: "omit",
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return type === "html" ? await response.text() : await response.json();
  } finally {
    clearTimeout(timeout);
  }
}

async function yfamilyFetchSnapshot(clientId) {
  yfamilyClientSource(clientId);
  const cacheLifetime = 24 * 60 * 60 * 1000;
  let cache = yfamilyCatalogCaches.get(clientId);
  if (!cache || cache.expiresAt <= Date.now()) {
    cache = { expiresAt: Date.now() + cacheLifetime, promise: null };
    const pendingCache = cache;
    cache.promise = yfamilyFetch(`data/yfamily-${clientId}.json`, "json")
      .then((catalog) => {
        if (!catalog || catalog.source !== YFAMILY_SOURCE.siteUrl || catalog.client !== clientId ||
            typeof catalog.updated !== "string" || !Number.isFinite(Date.parse(catalog.updated))) {
          throw new Error("yfamily 客户端目录快照格式不正确。");
        }
        validateYfamilyClientCatalog(catalog.resources, clientId);
        return catalog;
      }).catch((error) => {
        if (yfamilyCatalogCaches.get(clientId) === pendingCache) yfamilyCatalogCaches.delete(clientId);
        throw new Error(`yfamily 目录快照加载失败，请稍后重试。${error instanceof Error ? ` ${error.message}` : ""}`);
      });
    yfamilyCatalogCaches.set(clientId, cache);
  }
  return cache.promise;
}

async function fetchYfamilyCatalog(clientId) {
  yfamilyClientSource(clientId);
  let liveCache = yfamilyLiveCatalogCaches.get(clientId);
  if (!liveCache || liveCache.expiresAt <= Date.now()) {
    liveCache = { expiresAt: Date.now() + 10 * 60 * 1000, promise: null };
    const pendingCache = liveCache;
    liveCache.promise = yfamilyFetch(`${YFAMILY_SOURCE.catalogApiBase}${clientId}`, "html")
      .then((html) => parseYfamilyCatalog(html, clientId)).catch((error) => {
        if (yfamilyLiveCatalogCaches.get(clientId) === pendingCache) yfamilyLiveCatalogCaches.delete(clientId);
        throw error;
      });
    yfamilyLiveCatalogCaches.set(clientId, liveCache);
  }
  try {
    return { resources: createYfamilyResources(await liveCache.promise, clientId), mode: "live" };
  } catch {
    const catalog = await yfamilyFetchSnapshot(clientId);
    return { resources: createYfamilyResources(catalog.resources, clientId), mode: "snapshot" };
  }
}
