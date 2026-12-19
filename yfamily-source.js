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
    Object.freeze({
      id: "curated:loon:tieba-lite",
      client: "loon",
      catalogSource: "yfamily",
      name: "贴吧 Lite 净化",
      type: "module",
      category: "purify",
      icon: "sparkles",
      background: "#edf3e6",
      color: "#34C759",
      description: "贴吧净化：去开屏与信息流广告，隐藏搜索热词/热榜、推荐视频帖、吧内热点与我的页推广入口，应用内设置页管理全部开关。",
      tags: ["Loon", "插件", "去广告净化", "贴吧"],
      filename: "Tieba.Lite.lpx",
      sourceUrl: "https://raw.githubusercontent.com/nekosayax/TiebaLite/main/Tieba.Lite.lpx",
      contentUrl: "https://raw.githubusercontent.com/nekosayax/TiebaLite/main/Tieba.Lite.lpx",
      thumbnailUrl: "https://raw.githubusercontent.com/nekosayax/TiebaLite/main/icon/tieba.png",
      repositoryUrl: "https://github.com/nekosayax/TiebaLite",
      sourceName: "nekosayax/TiebaLite",
      author: "nekosayax",
      version: "",
      instructions: "",
      health: "unknown",
      searchText: "贴吧 Lite 净化 TiebaLite Tieba.Lite.lpx 百度贴吧 去广告 热搜 nekosayax Loon 插件",
    }),
  ]),
  quantumultx: Object.freeze([
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-youtube",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "YouTube 自动增强",
      type: "module",
      category: "media",
      icon: "play-circle",
      background: "#f5eaf0",
      color: "#FF2D55",
      description: "去广告、自动最高画质、Shorts 与首页推荐过滤、原生简体字幕与独立翻译",
      tags: ["Quantumult X", "重写", "工具"],
      filename: "Youtube.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/Youtube.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/Youtube.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "",
      health: "unknown",
      searchText: "YouTube 自动增强 Youtube.snippet 工具 ZenmoFeiShi Quantumult X 重写",
      thumbnailUrl: "https://lanxu-space.pages.dev/assets/icons/youtube.png",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-xxcd",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "星星充电 签到与任务",
      type: "module",
      category: "lifestyle",
      icon: "calendar",
      background: "#edf3e6",
      color: "#34C759",
      description: "星星充电自动签到 + 自动领取 / 完成任务与奖励，自动获取并刷新 CK",
      tags: ["Quantumult X", "重写", "签到任务"],
      filename: "xxcd.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/docs/qx/xxcd.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/docs/qx/xxcd.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "每天 08:50 定时任务：50 8 * * * https://raw.githubusercontent.com/ZenmoFeiShi/Qx/refs/heads/main/XXCD.js, tag=星星充电签到与任务, enabled=true",
      health: "unknown",
      searchText: "星星充电 签到与任务 xxcd.snippet 签到任务 ZenmoFeiShi Quantumult X 重写",
      thumbnailUrl: "https://www.google.com/s2/favicons?sz=128&domain=starcharge.com",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-wxnwhchd",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "皖小能/芜湖充换电 签到",
      type: "module",
      category: "lifestyle",
      icon: "calendar",
      background: "#edf3e6",
      color: "#34C759",
      description: "皖小能 / 芜湖充换电自动签到，自动获取与刷新 CK（两个小程序分别进入一次）",
      tags: ["Quantumult X", "重写", "签到任务"],
      filename: "wxnwhchd.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/docs/qx/wxnwhchd.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/docs/qx/wxnwhchd.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "每天 08:35 定时任务：35 8 * * * https://raw.githubusercontent.com/ZenmoFeiShi/Qx/refs/heads/main/wxnwhchd.js, tag=皖小能与芜湖充换电每日签到, enabled=true",
      health: "unknown",
      searchText: "皖小能/芜湖充换电 签到 wxnwhchd.snippet 签到任务 ZenmoFeiShi Quantumult X 重写",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-laichong",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "莱充 签到与视频任务",
      type: "module",
      category: "lifestyle",
      icon: "calendar",
      background: "#edf3e6",
      color: "#34C759",
      description: "莱充小程序自动签到 + 视频与分享任务（进入莱充小程序自动保存凭证）",
      tags: ["Quantumult X", "重写", "签到任务"],
      filename: "laichong.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/docs/qx/laichong.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/docs/qx/laichong.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "每天 08:45 定时任务：45 8 * * * https://raw.githubusercontent.com/ZenmoFeiShi/Qx/refs/heads/main/LaiChong.js, tag=莱充签到视频与分享, enabled=true",
      health: "unknown",
      searchText: "莱充 签到与视频任务 laichong.snippet 签到任务 ZenmoFeiShi Quantumult X 重写",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-nio",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "蔚来 签到与惊喜商城",
      type: "module",
      category: "lifestyle",
      icon: "calendar",
      background: "#edf3e6",
      color: "#34C759",
      description: "蔚来自动签到 + 惊喜商城浏览任务（进入「我的」自动保存凭证）",
      tags: ["Quantumult X", "重写", "签到任务"],
      filename: "nio.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/docs/qx/nio.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/docs/qx/nio.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "每天 08:40 定时任务：40 8 * * * https://raw.githubusercontent.com/ZenmoFeiShi/Qx/refs/heads/main/NIO.js, tag=蔚来签到与惊喜商城, enabled=true",
      health: "unknown",
      searchText: "蔚来 签到与惊喜商城 nio.snippet 签到任务 ZenmoFeiShi Quantumult X 重写",
      thumbnailUrl: "https://www.google.com/s2/favicons?sz=128&domain=nio.com",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-guoquan",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "锅圈食汇 签到与积分任务",
      type: "module",
      category: "lifestyle",
      icon: "calendar",
      background: "#edf3e6",
      color: "#34C759",
      description: "锅圈食汇自动签到 + 每日任务，积分可兑换饮料、抵用券等（进入「会员 / 任务中心」自动保存凭证）",
      tags: ["Quantumult X", "重写", "签到任务"],
      filename: "guoquan.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/docs/qx/guoquan.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/docs/qx/guoquan.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "每天 08:20 定时任务：20 8 * * * https://raw.githubusercontent.com/ZenmoFeiShi/Qx/refs/heads/main/GQSH.js, tag=锅圈签到与积分任务, enabled=true",
      health: "unknown",
      searchText: "锅圈食汇 签到与积分任务 guoquan.snippet 签到任务 ZenmoFeiShi Quantumult X 重写",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-hellobike",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "哈啰净化",
      type: "module",
      category: "purify",
      icon: "sparkles",
      background: "#edf3e6",
      color: "#34C759",
      description: "净化弹窗、首页推荐流、借钱入口与会员领券横条，隐藏我的页推广宫格、推荐、奖励金、接单券提醒及钱包金融整排，去除车主接单列表会员推广卡片",
      tags: ["Quantumult X", "重写", "去广告净化"],
      filename: "helloobike.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/helloobike.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/helloobike.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "",
      health: "unknown",
      searchText: "哈啰净化 helloobike.snippet 去广告净化 ZenmoFeiShi Quantumult X 重写",
      thumbnailUrl: "https://raw.githubusercontent.com/fmz200/wool_scripts/main/icons/apps/Hello.png",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-pinduoduo",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "拼多多净化",
      type: "module",
      category: "purify",
      icon: "sparkles",
      background: "#edf3e6",
      color: "#34C759",
      description: "拼多多净化底栏与弹窗（适配 8.29.0）",
      tags: ["Quantumult X", "重写", "去广告净化"],
      filename: "Pinduoduo.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/Pinduoduo.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/Pinduoduo.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "8.29.0",
      instructions: "",
      health: "unknown",
      searchText: "拼多多净化 Pinduoduo.snippet 去广告净化 ZenmoFeiShi Quantumult X 重写",
      thumbnailUrl: "https://lanxu-space.pages.dev/assets/icons/brand-pinduoduo-com.png",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-txvideo",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "腾讯视频净化",
      type: "module",
      category: "purify",
      icon: "sparkles",
      background: "#edf3e6",
      color: "#34C759",
      description: "腾讯视频净化：去除开屏广告、视频播放前广告、底部的多余 tab 栏、我的页面美化、我的界面顶部广告",
      tags: ["Quantumult X", "重写", "去广告净化"],
      filename: "TxvideoAD.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/TxvideoAD.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/TxvideoAD.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "",
      health: "unknown",
      searchText: "腾讯视频净化 TxvideoAD.snippet 去广告净化 ZenmoFeiShi Quantumult X 重写",
      thumbnailUrl: "https://lanxu-space.pages.dev/assets/icons/tencent-video.png",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-txsports",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "腾讯体育净化",
      type: "module",
      category: "purify",
      icon: "sparkles",
      background: "#edf3e6",
      color: "#34C759",
      description: "腾讯体育净化：去开屏广告、优化我的页面、去底部会员 tab、优化首页展示、去搜索热词",
      tags: ["Quantumult X", "重写", "去广告净化"],
      filename: "txsports-ad-clean.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/txsports-ad-clean.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/txsports-ad-clean.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "",
      health: "unknown",
      searchText: "腾讯体育净化 txsports-ad-clean.snippet 去广告净化 ZenmoFeiShi Quantumult X 重写",
      thumbnailUrl: "https://www.google.com/s2/favicons?sz=128&domain=sports.qq.com",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-xhey",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "今日水印相机广告净化",
      type: "module",
      category: "purify",
      icon: "sparkles",
      background: "#edf3e6",
      color: "#34C759",
      description: "今日水印相机（专业版 3.0.186）：全局关广告开关 + TopOn / 百度 / 快手 / CLL 广告请求拦截",
      tags: ["Quantumult X", "重写", "去广告净化"],
      filename: "xhey-ad-clean.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/xhey-ad-clean.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/xhey-ad-clean.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "",
      health: "unknown",
      searchText: "今日水印相机广告净化 xhey-ad-clean.snippet 去广告净化 ZenmoFeiShi Quantumult X 重写",
      thumbnailUrl: "https://lanxu-space.pages.dev/assets/icons/brand-xhey-top.png",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-meituan",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "美团 App 净化",
      type: "module",
      category: "purify",
      icon: "sparkles",
      background: "#edf3e6",
      color: "#34C759",
      description: "美团 App 12.67.403 全网首发净化：开屏、搜索热词、发现热搜、底部 tab、购物页横幅",
      tags: ["Quantumult X", "重写", "去广告净化"],
      filename: "MT.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/MT.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/MT.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "",
      health: "unknown",
      searchText: "美团 App 净化 MT.snippet 去广告净化 ZenmoFeiShi Quantumult X 重写",
      thumbnailUrl: "https://lanxu-space.pages.dev/assets/icons/meituan.png",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-heiliao",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "黑料不打烊净化",
      type: "module",
      category: "purify",
      icon: "sparkles",
      background: "#edf3e6",
      color: "#34C759",
      description: "黑料不打烊净化：开屏与播放前广告、页面元素清理（15 条规则）",
      tags: ["Quantumult X", "重写", "去广告净化"],
      filename: "hlwxx_remove_ads.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/hlwxx_remove_ads.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/hlwxx_remove_ads.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "",
      health: "unknown",
      searchText: "黑料不打烊净化 hlwxx_remove_ads.snippet 去广告净化 ZenmoFeiShi Quantumult X 重写",
      thumbnailUrl: "https://www.google.com/s2/favicons?sz=128&domain=hlwxx.com",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-wetalk",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "WeTalk 签到与视频奖励",
      type: "module",
      category: "lifestyle",
      icon: "calendar",
      background: "#edf3e6",
      color: "#34C759",
      description: "WeTalk 自动签到 + 视频奖励（适配 30.6.3）",
      tags: ["Quantumult X", "重写", "签到任务"],
      filename: "wetalk.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/docs/qx/wetalk.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/docs/qx/wetalk.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "每天 08:20、20:20 定时任务：20 8,20 * * * https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/WeTalk.js, tag=WeTalk签到, enabled=true",
      health: "unknown",
      searchText: "WeTalk 签到与视频奖励 wetalk.snippet 签到任务 ZenmoFeiShi Quantumult X 重写",
      thumbnailUrl: "https://www.google.com/s2/favicons?sz=128&domain=wetalkapp.com",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-guazi",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "瓜子影视净化",
      type: "module",
      category: "purify",
      icon: "sparkles",
      background: "#edf3e6",
      color: "#34C759",
      description: "瓜子影视净化：广告与页面元素清理（23 条规则）",
      tags: ["Quantumult X", "重写", "去广告净化"],
      filename: "TilingSales_ad_remove.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/TilingSales_ad_remove.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/TilingSales_ad_remove.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "",
      health: "unknown",
      searchText: "瓜子影视净化 TilingSales_ad_remove.snippet 去广告净化 ZenmoFeiShi Quantumult X 重写",
      thumbnailUrl: "https://www.google.com/s2/favicons?sz=128&domain=guazi.com",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-hongze",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "洪泽论坛 签到（多账号）",
      type: "module",
      category: "lifestyle",
      icon: "calendar",
      background: "#edf3e6",
      color: "#34C759",
      description: "洪泽论坛每日签到，支持多账号",
      tags: ["Quantumult X", "重写", "签到任务"],
      filename: "hongze.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/docs/qx/hongze.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/docs/qx/hongze.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "每天 01:08 定时任务：8 1 * * * https://raw.githubusercontent.com/ZenmoFeiShi/Qx/refs/heads/main/hongze.js, tag=洪泽论坛签到, enabled=true",
      health: "unknown",
      searchText: "洪泽论坛 签到（多账号） hongze.snippet 签到任务 ZenmoFeiShi Quantumult X 重写",
      thumbnailUrl: "https://www.google.com/s2/favicons?sz=128&domain=hongze.net",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-calshot",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "CalShot 每日打卡",
      type: "module",
      category: "lifestyle",
      icon: "calendar",
      background: "#edf3e6",
      color: "#34C759",
      description: "CalShot 每日自动打卡",
      tags: ["Quantumult X", "重写", "签到任务"],
      filename: "calshot.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/docs/qx/calshot.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/docs/qx/calshot.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "每天 08:01 定时任务：1 8 * * * https://raw.githubusercontent.com/ZenmoFeiShi/Qx/refs/heads/main/CalShot.js, tag=CalShot每日打卡, enabled=true",
      health: "unknown",
      searchText: "CalShot 每日打卡 calshot.snippet 签到任务 ZenmoFeiShi Quantumult X 重写",
      thumbnailUrl: "https://www.google.com/s2/favicons?sz=128&domain=calshot.com",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-pingme",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "PingMe 签到+视频奖励",
      type: "module",
      category: "lifestyle",
      icon: "calendar",
      background: "#edf3e6",
      color: "#34C759",
      description: "PingMe 自动签到 + 视频奖励",
      tags: ["Quantumult X", "重写", "签到任务"],
      filename: "pingme.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/docs/qx/pingme.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/docs/qx/pingme.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "每天 08:30、20:30 定时任务：30 8,20 * * * https://raw.githubusercontent.com/ZenmoFeiShi/Qx/refs/heads/main/PingMe.js, tag=PingMe签到, enabled=true",
      health: "unknown",
      searchText: "PingMe 签到+视频奖励 pingme.snippet 签到任务 ZenmoFeiShi Quantumult X 重写",
      thumbnailUrl: "https://lanxu-space.pages.dev/assets/icons/brand-pingmeapp-net.png",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-mixc",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "一点万象 签到",
      type: "module",
      category: "lifestyle",
      icon: "calendar",
      background: "#edf3e6",
      color: "#34C759",
      description: "一点万象 App 自动化签到",
      tags: ["Quantumult X", "重写", "签到任务"],
      filename: "mixc.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/docs/qx/mixc.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/docs/qx/mixc.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "每天 00:01 定时任务：1 0 * * * https://raw.githubusercontent.com/ZenmoFeiShi/Qx/refs/heads/main/mixc_signin.js, tag=一点万象签到, enabled=true",
      health: "unknown",
      searchText: "一点万象 签到 mixc.snippet 签到任务 ZenmoFeiShi Quantumult X 重写",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-didi",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "滴滴出行净化",
      type: "module",
      category: "purify",
      icon: "sparkles",
      background: "#edf3e6",
      color: "#34C759",
      description: "滴滴出行净化：广告弹窗、首页菜单、活动与负一屏（40 条规则）",
      tags: ["Quantumult X", "重写", "去广告净化"],
      filename: "Didichuxing.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/Didichuxing.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/Didichuxing.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "",
      health: "unknown",
      searchText: "滴滴出行净化 Didichuxing.snippet 去广告净化 ZenmoFeiShi Quantumult X 重写",
      thumbnailUrl: "https://lanxu-space.pages.dev/assets/icons/brand-didi-com.png",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-bili",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "B站 gRPC 数据包净化",
      type: "module",
      category: "purify",
      icon: "sparkles",
      background: "#edf3e6",
      color: "#34C759",
      description: "B站 gRPC 数据包净化：相关推荐广告卡片、详情页广告模块、搜索预填推荐词、热门页推荐关注卡片",
      tags: ["Quantumult X", "重写", "去广告净化"],
      filename: "bili_view_ad_rewrite.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/bili_view_ad_rewrite.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/bili_view_ad_rewrite.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "",
      health: "unknown",
      searchText: "B站 gRPC 数据包净化 bili_view_ad_rewrite.snippet 去广告净化 ZenmoFeiShi Quantumult X 重写",
      thumbnailUrl: "https://lanxu-space.pages.dev/assets/icons/bilibili.png",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-wxmini",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "小程序净化合集",
      type: "module",
      category: "purify",
      icon: "sparkles",
      background: "#edf3e6",
      color: "#34C759",
      description: "小程序净化合集：小桔充电、云快充、同程旅行、美团小程序",
      tags: ["Quantumult X", "重写", "去广告净化"],
      filename: "WxPureDominion.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/WxPureDominion.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/WxPureDominion.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "",
      health: "unknown",
      searchText: "小程序净化合集 WxPureDominion.snippet 去广告净化 ZenmoFeiShi Quantumult X 重写",
      thumbnailUrl: "https://lanxu-space.pages.dev/assets/icons/wechat.png",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-tuhu",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "途虎养车净化",
      type: "module",
      category: "purify",
      icon: "sparkles",
      background: "#edf3e6",
      color: "#34C759",
      description: "途虎养车净化：营销弹窗与横幅、门店 Tab、个人中心模块精简",
      tags: ["Quantumult X", "重写", "去广告净化"],
      filename: "TH.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/TH.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/TH.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "",
      health: "unknown",
      searchText: "途虎养车净化 TH.snippet 去广告净化 ZenmoFeiShi Quantumult X 重写",
      thumbnailUrl: "https://www.google.com/s2/favicons?sz=128&domain=tuhu.cn",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-tieba",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "百度贴吧净化",
      type: "module",
      category: "purify",
      icon: "sparkles",
      background: "#edf3e6",
      color: "#34C759",
      description: "百度贴吧净化：聊天订阅、搜索发现、直播 Feed、侧边栏与用户资料",
      tags: ["Quantumult X", "重写", "去广告净化"],
      filename: "TB.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/TB.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/TB.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "",
      health: "unknown",
      searchText: "百度贴吧净化 TB.snippet 去广告净化 ZenmoFeiShi Quantumult X 重写",
      thumbnailUrl: "https://lanxu-space.pages.dev/assets/icons/brand-tieba-baidu-com.png",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-t3",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "T3 出行净化",
      type: "module",
      category: "purify",
      icon: "sparkles",
      background: "#edf3e6",
      color: "#34C759",
      description: "T3 出行净化：广告弹窗、推送、负一屏、首页菜单精简",
      tags: ["Quantumult X", "重写", "去广告净化"],
      filename: "T3.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/T3.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/T3.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "",
      health: "unknown",
      searchText: "T3 出行净化 T3.snippet 去广告净化 ZenmoFeiShi Quantumult X 重写",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-soul",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "Soul 净化",
      type: "module",
      category: "purify",
      icon: "sparkles",
      background: "#edf3e6",
      color: "#34C759",
      description: "Soul 净化：广告与聊天菜单、礼物列表、热门排行、版本更新与聊天限制",
      tags: ["Quantumult X", "重写", "去广告净化"],
      filename: "Soul.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/Soul.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/Soul.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "",
      health: "unknown",
      searchText: "Soul 净化 Soul.snippet 去广告净化 ZenmoFeiShi Quantumult X 重写",
      thumbnailUrl: "https://raw.githubusercontent.com/fmz200/wool_scripts/main/icons/apps/Soul.png",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-smzdm",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "什么值得买净化",
      type: "module",
      category: "purify",
      icon: "sparkles",
      background: "#edf3e6",
      color: "#34C759",
      description: "什么值得买净化：广告拦截、好价列表去横幅与广告行、搜索过滤、更新提示",
      tags: ["Quantumult X", "重写", "去广告净化"],
      filename: "Smzdm.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/Smzdm.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/Smzdm.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "",
      health: "unknown",
      searchText: "什么值得买净化 Smzdm.snippet 去广告净化 ZenmoFeiShi Quantumult X 重写",
      thumbnailUrl: "https://www.google.com/s2/favicons?sz=128&domain=smzdm.com",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-keep",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "Keep 净化",
      type: "module",
      category: "purify",
      icon: "sparkles",
      background: "#edf3e6",
      color: "#34C759",
      description: "Keep 净化：未读消息、广告、搜索热词，个人页与底部栏精简",
      tags: ["Quantumult X", "重写", "去广告净化"],
      filename: "Keep.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/Keep.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/Keep.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "",
      health: "unknown",
      searchText: "Keep 净化 Keep.snippet 去广告净化 ZenmoFeiShi Quantumult X 重写",
      thumbnailUrl: "https://raw.githubusercontent.com/fmz200/wool_scripts/main/icons/apps/Keep.png",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-hupu",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "虎扑净化",
      type: "module",
      category: "purify",
      icon: "sparkles",
      background: "#edf3e6",
      color: "#34C759",
      description: "虎扑净化：图库模块、红点提示、热门标签与排行榜、搜索提示与热搜、插屏广告",
      tags: ["Quantumult X", "重写", "去广告净化"],
      filename: "HP.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/HP.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/HP.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "",
      health: "unknown",
      searchText: "虎扑净化 HP.snippet 去广告净化 ZenmoFeiShi Quantumult X 重写",
      thumbnailUrl: "https://lanxu-space.pages.dev/assets/icons/brand-hupu-com.png",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-nodeseek",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "NS论坛 签到",
      type: "module",
      category: "lifestyle",
      icon: "calendar",
      background: "#edf3e6",
      color: "#34C759",
      description: "NS 论坛每日签到（点击个人头像进入信息页获取凭证）",
      tags: ["Quantumult X", "重写", "签到任务"],
      filename: "nodeseek.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/docs/qx/nodeseek.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/docs/qx/nodeseek.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "每天 00:01 定时任务：1 0 * * * https://raw.githubusercontent.com/ZenmoFeiShi/Qx/refs/heads/main/Nodeseek_NsCheckin.js, tag=NS🍗签到, img-url=https://raw.githubusercontent.com/fmz200/wool_scripts/main/icons/author/ZenMoFeiShi.png, enabled=true",
      health: "unknown",
      searchText: "NS论坛 签到 nodeseek.snippet 签到任务 ZenmoFeiShi Quantumult X 重写",
      thumbnailUrl: "https://lanxu-space.pages.dev/assets/icons/brand-nodeseek-com.png",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-weibo",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "微博净化",
      type: "module",
      category: "purify",
      icon: "sparkles",
      background: "#edf3e6",
      color: "#34C759",
      description: "微博净化 QX 版：开屏广告、信息流等内容清理（30 条规则）",
      tags: ["Quantumult X", "重写", "去广告净化"],
      filename: "WB.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/WB.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/WB.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "",
      health: "unknown",
      searchText: "微博净化 WB.snippet 去广告净化 ZenmoFeiShi Quantumult X 重写",
      thumbnailUrl: "https://lanxu-space.pages.dev/assets/icons/weibo.png",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-coolapk",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "酷安全面净化",
      type: "module",
      category: "purify",
      icon: "sparkles",
      background: "#edf3e6",
      color: "#34C759",
      description: "酷安全面净化：等级 / 粉丝 / 经验展示修改，首页、搜索与内容净化",
      tags: ["Quantumult X", "重写", "去广告净化"],
      filename: "KuAn.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/KuAn.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/KuAn.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "",
      health: "unknown",
      searchText: "酷安全面净化 KuAn.snippet 去广告净化 ZenmoFeiShi Quantumult X 重写",
      thumbnailUrl: "https://lanxu-space.pages.dev/assets/icons/coolapk.png",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-lbx",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "老百姓大药房 签到",
      type: "module",
      category: "lifestyle",
      icon: "calendar",
      background: "#edf3e6",
      color: "#34C759",
      description: "老百姓大药房小程序每日签到",
      tags: ["Quantumult X", "重写", "签到任务"],
      filename: "lbx.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/docs/qx/lbx.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/docs/qx/lbx.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "每天 00:01 定时任务：1 0 * * * https://raw.githubusercontent.com/ZenmoFeiShi/Qx/refs/heads/main/LKXDYF.js, tag=老百姓大药房签到, enabled=true",
      health: "unknown",
      searchText: "老百姓大药房 签到 lbx.snippet 签到任务 ZenmoFeiShi Quantumult X 重写",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-suileyoo",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "随乐游 签到",
      type: "module",
      category: "lifestyle",
      icon: "calendar",
      background: "#edf3e6",
      color: "#34C759",
      description: "随乐游公众号每日签到",
      tags: ["Quantumult X", "重写", "签到任务"],
      filename: "suileyoo.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/docs/qx/suileyoo.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/docs/qx/suileyoo.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "每天 00:01 定时任务：1 0 * * * https://raw.githubusercontent.com/ZenmoFeiShi/Qx/refs/heads/main/SLY.js, tag=随乐游, enabled=true",
      health: "unknown",
      searchText: "随乐游 签到 suileyoo.snippet 签到任务 ZenmoFeiShi Quantumult X 重写",
      thumbnailUrl: "https://www.google.com/s2/favicons?sz=128&domain=suileyoo.com",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-qqmusic",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "QQ音乐 绿钻成长值签到",
      type: "module",
      category: "lifestyle",
      icon: "calendar",
      background: "#edf3e6",
      color: "#34C759",
      description: "QQ音乐绿钻成长值每日签到，自动刷新 Cookie",
      tags: ["Quantumult X", "重写", "签到任务"],
      filename: "qqmusic.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/docs/qx/qqmusic.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/docs/qx/qqmusic.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "每天 11:11 定时任务：11 11 * * * https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/QQMusic.js, tag=QQ音乐绿钻成长值, enabled=true",
      health: "unknown",
      searchText: "QQ音乐 绿钻成长值签到 qqmusic.snippet 签到任务 ZenmoFeiShi Quantumult X 重写",
      thumbnailUrl: "https://raw.githubusercontent.com/fmz200/wool_scripts/main/icons/apps/QQMusic.png",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-bilibili-rank",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "B站星榜热播通知",
      type: "module",
      category: "media",
      icon: "play-circle",
      background: "#f5eaf0",
      color: "#FF2D55",
      description: "每天 18:00 推送 B 站星榜热播",
      tags: ["Quantumult X", "重写", "工具"],
      filename: "TaskHotBiliVideo.js",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/TaskHotBiliVideo.js",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/TaskHotBiliVideo.js",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "每天 18:00 定时任务：0 18 * * * https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/TaskHotBiliVideo.js, tag=bilibili星榜, img-url=https://raw.githubusercontent.com/fmz200/wool_scripts/main/icons/apps/BiliBili.png, enabled=true",
      health: "unknown",
      searchText: "B站星榜热播通知 TaskHotBiliVideo.js 工具 ZenmoFeiShi Quantumult X 重写",
      thumbnailUrl: "https://lanxu-space.pages.dev/assets/icons/bilibili.png",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-sf",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "顺丰净化",
      type: "module",
      category: "purify",
      icon: "sparkles",
      background: "#edf3e6",
      color: "#34C759",
      description: "顺丰 App 净化：广告与推荐位、积分商城横幅、视频标签",
      tags: ["Quantumult X", "重写", "去广告净化"],
      filename: "SF.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/SF.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/SF.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "",
      health: "unknown",
      searchText: "顺丰净化 SF.snippet 去广告净化 ZenmoFeiShi Quantumult X 重写",
      thumbnailUrl: "https://raw.githubusercontent.com/fmz200/wool_scripts/main/icons/apps/SFExpress.png",
    }),
    Object.freeze({
      id: "curated:quantumultx:zenmofeishi-wytc",
      client: "quantumultx",
      catalogSource: "yfamily",
      name: "芜优停车 签到与积分任务",
      type: "module",
      category: "lifestyle",
      icon: "calendar",
      background: "#edf3e6",
      color: "#34C759",
      description: "芜优停车小程序每日自动签到 + 积分任务，自动获取与刷新 CK",
      tags: ["Quantumult X", "重写", "签到任务"],
      filename: "wytc.snippet",
      sourceUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/docs/qx/wytc.snippet",
      contentUrl: "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/main/docs/qx/wytc.snippet",
      repositoryUrl: "https://github.com/ZenmoFeiShi/Qx",
      sourceName: "ZenmoFeiShi/Qx",
      author: "ZenmoFeiShi",
      version: "",
      instructions: "每天 09:05 定时任务：5 9 * * * https://raw.githubusercontent.com/ZenmoFeiShi/Qx/refs/heads/main/wytc.js, tag=芜优停车签到与积分任务, enabled=true",
      health: "unknown",
      searchText: "芜优停车 签到与积分任务 wytc.snippet 签到任务 ZenmoFeiShi Quantumult X 重写",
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
