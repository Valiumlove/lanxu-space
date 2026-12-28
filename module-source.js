const MODULE_SOURCE = {
  siteUrl: "https://son.zhiaon.top/",
  indexUrl: "https://son.zhiaon.top/data/modules.json",
};

const moduleCategoryMap = new Map([
  ["adblock", "privacy"],
  ["clean", "purify"],
  ["unlock", "unlock"],
  ["media", "media"],
  ["scripts", "development"],
  ["apple", "system"],
  ["subs", "translation"],
  ["rules", "network"],
  ["tools", "network"],
]);

const moduleCategoryStyles = {
  ...ResourceMetadata.styles,
  privacy: { icon: "shield", background: "#f7efe5", color: "#FF9500" },
  purify: { icon: "sparkles", background: "#edf3e6", color: "#34C759" },
  unlock: { icon: "lock", background: "#f4ede5", color: "#FF9500" },
  media: { icon: "play-circle", background: "#f5eaf0", color: "#FF2D55" },
  development: { icon: "terminal", background: "#edf0f7", color: "#007AFF" },
  system: { icon: "apple", background: "#eff1ed", color: "#8E8E93" },
  translation: { icon: "message", background: "#f1eef7", color: "#AF52DE" },
  network: { icon: "globe", background: "#eaf2f7", color: "#007AFF" },
  other: { icon: "layers", background: "#f0f0eb", color: "#8E8E93" },
};


// Curated Surge entries added by hand (not from son catalog); appended after
// the synced catalog so sync never overwrites them. Dedupe by sourceUrl.
const MODULE_CURATED_RESOURCES = Object.freeze([
  Object.freeze({
    id: "curated:surge:tieba-lite",
    name: "贴吧 Lite 净化",
    type: "module",
    category: "purify",
    icon: "sparkles",
    background: "#edf3e6",
    color: "#34C759",
    description: "贴吧净化：去开屏与信息流广告，隐藏搜索热词/热榜、推荐视频帖、吧内热点与我的页推广入口，应用内设置页管理全部开关。",
    tags: ["Surge", "模块", "去广告净化"],
    filename: "Tieba.Lite.sgmodule",
    sourceUrl: "https://raw.githubusercontent.com/nekosayax/TiebaLite/main/Tieba.Lite.sgmodule",
    thumbnailUrl: "https://raw.githubusercontent.com/nekosayax/TiebaLite/main/icon/tieba.png",
    repositoryUrl: "https://github.com/nekosayax/TiebaLite",
    sourceName: "nekosayax/TiebaLite",
    author: "nekosayax",
    version: "",
    updatedAt: null,
    health: "unknown",
    searchText: "贴吧 Lite 净化 TiebaLite Tieba.Lite.sgmodule 百度贴吧 去广告 热搜 nekosayax Surge 模块",
  }),
  Object.freeze({
    id: "curated:surge:youku-adblock",
    name: "优酷去广告",
    type: "module",
    category: "privacy",
    icon: "shield",
    background: "#f7efe5",
    color: "#FF9500",
    description: "移除开屏/播放前/暂停/悬浮弹窗/首页/搜索页/我的页/讨论区等全场景广告，精简搜索/我的/会员页，支持自定义底栏，App 内「我的→资产·服务→Youku」46 项细分开关。卸载重装后冷启动至少 2 次后生效。",
    tags: ["Surge", "模块", "去广告", "优酷"],
    filename: "Youku.sgmodule",
    sourceUrl: "https://raw.githubusercontent.com/xingjiu29/Youku/refs/heads/main/Youku.sgmodule",
    installUrl: "surge:///install-module?url=https%3A%2F%2Fraw.githubusercontent.com%2Fxingjiu29%2FYouku%2Frefs%2Fheads%2Fmain%2FYouku.sgmodule",
    thumbnailUrl: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/14/f1/87/14f187ba-ac46-bfea-5b8a-19c36a8ac072/AppIcon-0-0-1x_U007emarketing-0-9-0-85-220.png/512x512bb.jpg",
    repositoryUrl: "https://github.com/xingjiu29/Youku",
    sourceName: "xingjiu29/Youku",
    author: "杏九",
    version: "V11.2.31",
    updatedAt: null,
    health: "unknown",
    searchText: "优酷去广告 Youku.sgmodule 优酷 Youku 去广告 杏九 Surge 模块",
  }),
  Object.freeze({
    id: "curated:surge:maoyan-adblock",
    name: "猫眼去广告",
    type: "module",
    category: "privacy",
    icon: "shield",
    background: "#f7efe5",
    color: "#FF9500",
    description: "精简首页及各分页、演出页及各分页、搜索页、我的页，支持自定义首页、演出页、搜索页、我的页。",
    tags: ["Surge", "模块", "去广告", "猫眼"],
    filename: "Maoyan.sgmodule",
    sourceUrl: "https://raw.githubusercontent.com/xingjiu29/Maoyan/refs/heads/main/Maoyan.sgmodule",
    installUrl: "surge:///install-module?url=https%3A%2F%2Fraw.githubusercontent.com%2Fxingjiu29%2FMaoyan%2Frefs%2Fheads%2Fmain%2FMaoyan.sgmodule",
    thumbnailUrl: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/ab/4b/ba/ab4bbaed-c38d-7e93-325b-45f092f4eccd/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    repositoryUrl: "https://github.com/xingjiu29/Maoyan",
    sourceName: "xingjiu29/Maoyan",
    author: "杏九",
    version: "V9.85.0",
    updatedAt: null,
    health: "unknown",
    searchText: "猫眼去广告 Maoyan.sgmodule 猫眼 Maoyan 去广告 杏九 Surge 模块",
  }),
  Object.freeze({
    id: "curated:surge:hupu-adblock",
    name: "虎扑去广告·纯净版",
    type: "module",
    category: "privacy",
    icon: "shield",
    background: "#f7efe5",
    color: "#FF9500",
    description: "移除开屏/插屏广告、激励免广告弹窗、首页推荐信息流与帖子列表广告位、专区顶部横幅、我的页广告卡与推广入口、新闻流AI工坊伪装帖、比赛详情页推广tab、各频道游戏推广与搜索榜单，拦截第三方广告统计SDK。",
    tags: ["Surge", "模块", "去广告", "虎扑"],
    filename: "虎扑去广告.sgmodule",
    sourceUrl: "https://raw.githubusercontent.com/Masamisuki/Tool/refs/heads/main/Sgmodule/%E8%99%8E%E6%89%91%E5%8E%Bb%E5%B9%Bf%E5%91%8A.sgmodule",
    installUrl: "surge:///install-module?url=https%3A%2F%2Fraw.githubusercontent.com%2FMasamisuki%2FTool%2Frefs%2Fheads%2Fmain%2FSgmodule%2F%25E8%2599%258E%25E6%2589%2591%25E5%258E%25Bb%25E5%25B9%25Bf%25E5%2591%258A.sgmodule",
    thumbnailUrl: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/eb/09/38/eb09384f-838f-ec9e-e9f0-4c5cf415fc69/AppIcon-0-0-1x_U007emarketing-0-8-0-sRGB-85-220.png/512x512bb.jpg",
    repositoryUrl: "https://github.com/Masamisuki/Tool",
    sourceName: "Masamisuki/Tool",
    author: "LHC",
    version: "2026-12-22",
    updatedAt: null,
    health: "unknown",
    searchText: "虎扑去广告 纯净版 虎扑去广告.sgmodule 虎扑 Hupu 去广告 LHC Masamisuki Surge 模块",
  }),
  Object.freeze({
    id: "curated:surge:luckin-adblock",
    name: "瑞幸咖啡去广告",
    type: "module",
    category: "privacy",
    icon: "shield",
    background: "#f7efe5",
    color: "#FF9500",
    description: "移除开屏广告、弹窗广告与底栏特惠角标，精简首页与我的页，支持自定义首页、我的页及隐藏/恢复AI Lucky悬浮球。",
    tags: ["Surge", "模块", "去广告", "瑞幸"],
    filename: "LuckinCoffee.sgmodule",
    sourceUrl: "https://raw.githubusercontent.com/xingjiu29/LuckinCoffee/refs/heads/main/LuckinCoffee.sgmodule",
    installUrl: "surge:///install-module?url=https%3A%2F%2Fraw.githubusercontent.com%2Fxingjiu29%2FLuckinCoffee%2Frefs%2Fheads%2Fmain%2FLuckinCoffee.sgmodule",
    thumbnailUrl: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/af/44/61/af4461db-e234-3033-ecf7-ddd1c94e57ad/AppIcon-0-0-1x_U007emarketing-0-6-0-85-220.png/512x512bb.jpg",
    repositoryUrl: "https://github.com/xingjiu29/LuckinCoffee",
    sourceName: "xingjiu29/LuckinCoffee",
    author: "杏九",
    version: "V5.6.27",
    updatedAt: null,
    health: "unknown",
    searchText: "瑞幸咖啡去广告 LuckinCoffee.sgmodule 瑞幸 LuckinCoffee 去广告 杏九 Surge 模块", 
  }),   
Object.freeze({     id: "curated:surge:cainiao-adblock",     name: "菜鸟去广告",     type: "module",     category: "privacy",     icon: "shield",     background: "#f7efe5",     color: "#FF9500",    
                       description: "已同步适配微信/支付宝小程序（菜鸟、菜鸟裹裹寄件、菜鸟集运、菜鸟驿站）；移除开屏广告、穿山甲/优量汇广告、首页信息流广告瀑布流、首页/寄件/同城闪送/裹酱全屏弹窗、首页营销图标与活动卡片、我的页推广模块、搜索页推荐卡片、寄件页横幅/悬浮挂件/AI入口/营销角标与订单列表推广。",     tags                         : ["Surge", "模块", "去广告", "菜鸟"],     filename: "Cainiao.sgmodule",     sourceUrl: "https://raw.githubusercontent.com/xingjiu29/Cainiao/refs/heads/main/Cainiao.sgmodule",     installUrl: "surge:///install-module?url=https%3A%2F%2Fraw.githubusercontent.com%2Fxingjiu29%2FCainiao%2Frefs%2Fheads%2Fmain%2FCainiao.sgmodule",     thumbnailUrl: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/e7/54/bb/e754bbfe-71e5-6134-4019-3e4673ddd2fd/AppIcon-0-0-1x_U007ephone-0-1-0-sRGB-85-220-0.png/512x512bb.jpg",     repositoryUrl: "https://github.com/xingjiu29/Cainiao",     sourceName: "xingjiu29/Cainiao",     author: "杏九",     version: "2026-12-25",     updatedAt: null,     health: "unknown",     searchText: "菜鸟去广告 Cainiao.sgmodule 菜鸟 Cainiao 菜鸟裹裹 菜鸟驿站 去广告 杏九 Surge 模块",
  }),
Object.freeze({ id: "curated:surge:baidumap-adblock", name: "百度地图去广告", type: "module", category: "privacy", icon: "shield", background: "#eef4ff", color: "#007AFF", description: "移除开屏广告、弹窗广告，精简「首页」「打车」页「我的」页「搜索」页和地点详情页，支持自定义「首页」「搜索」页「我的」页和地点详情页。", tags: ["Surge", "模块", "去广告", "百度地图"], filename: "BaiduMap.sgmodule", sourceUrl: "https://raw.githubusercontent.com/xingjiu29/BaiduMap/refs/heads/main/BaiduMap.sgmodule", installUrl: "surge:///install-module?url=https%3A%2F%2Fraw.githubusercontent.com%2Fxingjiu29%2FBaiduMap%2Frefs%2Fheads%2Fmain%2FBaiduMap.sgmodule", thumbnailUrl: "https://raw.githubusercontent.com/xingjiu29/BaiduMap/main/BaiduMap.png", repositoryUrl: "https://github.com/xingjiu29/BaiduMap", sourceName: "xingjiu29/BaiduMap", author: "杏九", version: "V22.4.0", updatedAt: null, health: "unknown", searchText: "百度地图去广告 BaiduMap.sgmodule 百度地图 BaiduMap 去广告 杏九 Surge 模块",
  }),
Object.freeze({ id: "curated:surge:cmcc-purify-sign", name: "中国移动净化签到 2 合一", type: "module", category: "privacy", icon: "shield", background: "#eef4ff", color: "#007AFF", description: "中国移动 App 全方位去广告净化 + 每日多账号自动签到二合一模块，内置「我的 → 我的服务 → 净化设置」开关与账号管理界面。", tags: ["Surge", "模块", "去广告", "签到", "中国移动"], filename: "cmcc.sgmodule", sourceUrl: "https://raw.githubusercontent.com/Tag36/Surge/refs/heads/main/cmcc.sgmodule", installUrl: "surge:///install-module?url=https%3A%2F%2Fraw.githubusercontent.com%2FTag36%2FSurge%2Frefs%2Fheads%2Fmain%2Fcmcc.sgmodule", thumbnailUrl: "https://lanxu-space.pages.dev/assets/icons/brand-10086-cn.png", repositoryUrl: "https://github.com/Tag36/Surge", sourceName: "Tag36/Surge", author: "Tag36", version: "2026-12-27", updatedAt: null, health: "unknown", searchText: "中国移动净化签到 2 合一 中国移动 净化与签到 cmcc.sgmodule 10086 去广告 签到 Tag36 Surge 模块",
  }),
Object.freeze({ id: "curated:surge:unicom-purify-sign", name: "中国联通净化+签到", type: "module", category: "privacy", icon: "shield", background: "#fff0f0", color: "#E60012", description: "中国联通 App 去广告净化 + 每日多账号自动签到，内置净化开关与签到账号管理面板，商城、权益入口替换为签到和客服。", tags: ["Surge", "模块", "去广告", "签到", "中国联通"], filename: "unicom.sgmodule", sourceUrl: "https://raw.githubusercontent.com/Tag36/Surge/refs/heads/main/unicom.sgmodule", installUrl: "surge:///install-module?url=https%3A%2F%2Fraw.githubusercontent.com%2FTag36%2FSurge%2Frefs%2Fheads%2Fmain%2Funicom.sgmodule", thumbnailUrl: "https://lanxu-space.pages.dev/assets/icons/brand-10010-com.png", repositoryUrl: "https://github.com/Tag36/Surge", sourceName: "Tag36/Surge", author: "Tag36", version: "2026-12-27", updatedAt: null, health: "unknown", searchText: "中国联通净化+签到 中国联通 净化与签到 unicom.sgmodule 10010 去广告 签到 商城 权益 客服 Tag36 Surge 模块",
  }),
Object.freeze({ id: "curated:surge:meituan-waimai-adblock", name: "美团外卖去广告", type: "module", category: "privacy", icon: "shield", background: "#fff8e5", color: "#FFB000", description: "移除开屏广告、弹窗广告，精简「首页」「我的」页「搜索」页、订单详情页和各分页，支持自定义「我的」页和底栏「神券」。", tags: ["Surge", "模块", "去广告", "美团外卖"], filename: "Meituan Waimai.sgmodule", sourceUrl: "https://raw.githubusercontent.com/xingjiu29/Meituan-Waimai/refs/heads/main/Meituan%20Waimai.sgmodule", installUrl: "surge:///install-module?url=https%3A%2F%2Fraw.githubusercontent.com%2Fxingjiu29%2FMeituan-Waimai%2Frefs%2Fheads%2Fmain%2FMeituan%2520Waimai.sgmodule", thumbnailUrl: "https://raw.githubusercontent.com/xingjiu29/Meituan-Waimai/main/Meituan%20Waimai.png", repositoryUrl: "https://github.com/xingjiu29/Meituan-Waimai", sourceName: "xingjiu29/Meituan-Waimai", author: "杏九", version: "V8.89.0", updatedAt: null, health: "unknown", searchText: "美团外卖去广告 Meituan Waimai.sgmodule 美团外卖 美团 Meituan Waimai 去广告 杏九 Surge 模块",
  }),
]);

function validateModuleCatalog(entries) {
  globalThis.CatalogPolicy?.assertCatalogCount("surge-modules", entries?.length);
  if (!Array.isArray(entries) || entries.length === 0) {
    throw new Error("模块目录为空或格式不正确。");
  }
  const slugs = new Set();
  for (const entry of entries) {
    if (
      !entry ||
      typeof entry.slug !== "string" ||
      !/^[A-Za-z0-9_-]+$/.test(entry.slug) ||
      slugs.has(entry.slug) ||
      typeof entry.name !== "string" ||
      !entry.name.trim() ||
      entry.rawUrl !== `${MODULE_SOURCE.siteUrl}m/${entry.slug}.sgmodule`
    ) {
      throw new Error("模块目录包含无效条目或重复标识。");
    }
    slugs.add(entry.slug);
  }
}

function moduleRepositoryUrl(value) {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password
      ? url.href
      : null;
  } catch {
    return null;
  }
}

function createModuleResources(entries) {
  validateModuleCatalog(entries);
  const availableCategories = new Set(
    categories.map((category) => category.id),
  );
  return entries
    .map((entry) => {
      const classification = ResourceMetadata.classify(entry);
      const sourceCategory = moduleCategoryMap.get(entry.category?.slug);
      const mappedCategory = sourceCategory || classification.category;
      const category = availableCategories.has(mappedCategory)
        ? mappedCategory
        : "other";
      const tags = Array.isArray(entry.tags)
        ? entry.tags.filter((tag) => typeof tag === "string" && tag.trim())
        : [];
      const author = typeof entry.author === "string" ? entry.author : "";
      const updatedAt =
        typeof entry.updatedAt === "string" &&
        Number.isFinite(Date.parse(entry.updatedAt))
          ? entry.updatedAt
          : null;
      return {
        id: `module:${entry.slug}`,
        name: entry.name,
        type: "module",
        category,
        categorySource: sourceCategory ? "catalog" : classification.source,
        categoryEvidence: sourceCategory ? (entry.category?.name || entry.category?.slug) : classification.evidence,
        descriptionSource: entry.description?.trim() ? "catalog" : "name",
        ...moduleCategoryStyles[category],
        description:
          typeof entry.description === "string" && entry.description.trim()
            ? entry.description
            : ResourceMetadata.fallbackDescription({ name: entry.name, type: "module" }),
        tags: tags.slice(0, 3),
        filename: `${entry.slug}.sgmodule`,
        sourceUrl: entry.rawUrl,
        repositoryUrl: moduleRepositoryUrl(entry.repositoryUrl),
        originPageUrl: `${MODULE_SOURCE.siteUrl}modules/${encodeURIComponent(entry.slug)}`,
        sourceName: "Surge Modules",
        author,
        version: typeof entry.version === "string" ? entry.version : "",
        updatedAt,
        sourceDate: updatedAt,
        health: ["ok", "broken", "unknown"].includes(entry.health)
          ? entry.health
          : "unknown",
        searchText: [
          entry.name,
          entry.description,
          author,
          entry.category?.name,
          ...tags,
          typeof entry.py?.full === "string" ? entry.py.full : "",
          typeof entry.py?.initials === "string" ? entry.py.initials : "",
        ]
          .filter((value) => typeof value === "string")
          .join(" "),
      };
    })
    .sort(
      (first, second) =>
        (Date.parse(second.updatedAt) || 0) -
        (Date.parse(first.updatedAt) || 0),
    )
    .concat(MODULE_CURATED_RESOURCES.filter(
      (curated) => !entries.some((entry) => entry.rawUrl === curated.sourceUrl),
    ));
}

async function fetchModuleResources(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      cache: "no-cache",
      credentials: "omit",
    });
    if (!response.ok)
      throw new Error(`模块目录请求失败（${response.status}）。`);
    return createModuleResources(await response.json());
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchModuleCatalog() {
  try {
    return {
      modules: await fetchModuleResources(MODULE_SOURCE.indexUrl),
      mode: "live",
    };
  } catch {
    try {
      return {
        modules: await fetchModuleResources("data/modules-source.json"),
        mode: "snapshot",
      };
    } catch {
      throw new Error("模块来源与本地目录快照均加载失败，请稍后重试。");
    }
  }
}
