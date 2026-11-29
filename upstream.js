const UPSTREAM = {
  repoUrl: "https://github.com/Valiumlove/MultiClientProxyCore",
  rawBase:
    "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main",
  indexUrl:
    "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/index/Surge.json",
  readmeUrl:
    "https://github.com/Valiumlove/MultiClientProxyCore/blob/main/README.md",
};

// 第二通道：同一个 GitHub 文件的 jsDelivr 镜像。raw 挂了先切这里，
// 再不行才读本站 data/*.json 快照。jsDelivr 只防"暂时打不开"，
// 防不了"仓库被删"——删库的兜底是 data/mirror 里的置顶规则文件。
// 三通道兜底（源站→jsDelivr→本站快照）与本站镜像是上游失效时的保命通道，禁止删除
const JSDELIVR_BASE =
  "https://cdn.jsdelivr.net/gh/Valiumlove/MultiClientProxyCore@main";
// 与 scripts/sync-upstream.mjs 里的 FEATURED_RULES 保持一致。
const MIRRORED_RULES = new Set([
  "Apple", "GitHub", "YouTube", "OpenAI", "Telegram",
  "Lan", "Netflix", "Spotify", "Microsoft", "Steam",
]);

const EGERN_UPSTREAM = {
  repoUrl: "https://github.com/Valiumlove/MultiClientProxyCore",
  rawBase:
    "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main",
  indexUrl:
    "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/index/Egern.json",
  readmeUrl:
    "https://github.com/Valiumlove/MultiClientProxyCore/blob/main/rules/Egern/README.md",
};

const MIHOMO_UPSTREAM = {
  repoUrl: "https://github.com/Valiumlove/MultiClientProxyCore",
  rawBase:
    "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main",
  indexUrl:
    "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/index/Mihomo.json",
  readmeUrl:
    "https://github.com/Valiumlove/MultiClientProxyCore/blob/main/rules/Mihomo/README.md",
  docsUrl: "https://wiki.metacubex.one/config/rule-providers/",
};

const PROXY_RULE_UPSTREAMS = Object.freeze({
  loon: {
    client: "Loon",
    indexUrl: "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/index/Loon.json",
    extension: "list",
    tabName: "插件",
  },
  quantumultx: {
    client: "QuantumultX",
    indexUrl: "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/index/QuantumultX.json",
    extension: "list",
    tabName: "重写",
  },
  shadowrocket: {
    client: "Shadowrocket",
    indexUrl: "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/index/Shadowrocket.json",
    extension: "list",
  },
  singbox: {
    client: "SingBox",
    indexUrl: "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/index/SingBox.json",
    extension: "json",
  },
  stash: {
    client: "Stash",
    indexUrl: "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/main/index/Stash.json",
    extension: "yaml",
  },
});

const proxyRuleClientNames = Object.freeze({
  loon: "Loon",
  quantumultx: "Quantumult X",
  shadowrocket: "Shadowrocket",
  singbox: "Sing-box",
  stash: "Stash",
});

function validateProxyRuleIndex(index, clientId) {
  globalThis.CatalogPolicy?.assertCatalogCount(`${clientId}-rules`, index?.rules?.length);
  const source = PROXY_RULE_UPSTREAMS[clientId];
  if (!source || !index || index.client !== source.client || !Array.isArray(index.rules) || !index.rules.length) {
    throw new Error(`${source?.client || "客户端"} 规则索引格式不正确。`);
  }
  const names = new Set();
  const expectedPath = new RegExp(`^rules/${source.client}/[^/]+\\.${source.extension}$`);
  for (const entry of index.rules) {
    if (
      !entry ||
      typeof entry.name !== "string" ||
      !entry.name.trim() ||
      names.has(entry.name) ||
      typeof entry.file !== "string" ||
      !expectedPath.test(entry.file) ||
      entry.file.includes("\\") ||
      /[\r\n?#]/.test(entry.file) ||
      !Number.isInteger(entry.total_line_count) ||
      entry.total_line_count < 0
    ) {
      throw new Error(`${source.client} 规则索引包含无效条目。`);
    }
    names.add(entry.name);
  }
}

async function fetchProxyRuleIndex(clientId, url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      cache: "no-cache",
      credentials: "omit",
    });
    if (!response.ok) throw new Error(`${proxyRuleClientNames[clientId]} 规则索引请求失败（${response.status}）。`);
    const index = await response.json();
    validateProxyRuleIndex(index, clientId);
    return index;
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchProxyRuleCatalog(clientId) {
  const source = PROXY_RULE_UPSTREAMS[clientId];
  // 三通道兜底（源站→jsDelivr→本站快照）与本站镜像是上游失效时的保命通道，禁止删除
  for (const url of [source.indexUrl, `${JSDELIVR_BASE}/index/${source.client}.json`]) {
    try {
      return { index: await fetchProxyRuleIndex(clientId, url), mode: "live" };
    } catch { /* 换下一条通道 */ }
  }
  return {
    index: await fetchProxyRuleIndex(clientId, `data/${clientId}-index.json`),
    mode: "snapshot",
  };
}

const EGERN_HUB_UPSTREAM = {
  homeUrl: "https://egern.pages.dev/",
};

const moduleExamples = [
  {
    id: "lan-direct",
    name: "局域网直连",
    type: "module",
    category: "network",
    icon: "network",
    description: "本地示例模块，使用 Surge 内置 LAN 规则集配置直连。",
    tags: ["本地示例", "基础网络"],
    background: "#edf3e6",
    color: "#34C759",
    featured: true,
    filename: "lan-direct.sgmodule",
    installSourcePath: "data/surge-examples/lan-direct.sgmodule",
    content:
      "#!name=局域网直连\n#!desc=使用 Surge 内置 LAN 规则集配置直连。\n\n[Rule]\nRULE-SET,LAN,DIRECT",
  },
  {
    id: "system-direct",
    name: "系统服务直连",
    type: "module",
    category: "system",
    icon: "command",
    description: "本地示例模块，为 Surge 内置 SYSTEM 规则集指定直连策略。",
    tags: ["本地示例", "系统服务"],
    background: "#f1eef7",
    color: "#AF52DE",
    filename: "system-direct.sgmodule",
    installSourcePath: "data/surge-examples/system-direct.sgmodule",
    content:
      "#!name=系统服务直连\n#!desc=使用 Surge 内置 SYSTEM 规则集配置直连。\n\n[Rule]\nRULE-SET,SYSTEM,DIRECT",
  },
  {
    id: "apple-direct",
    name: "Apple 直连模块",
    type: "module",
    category: "system",
    icon: "apple",
    description: "本地示例模块，包含 Apple 与 iCloud 常用域名的直连规则。",
    tags: ["本地示例", "Apple"],
    background: "#eff1ed",
    color: "#8E8E93",
    filename: "apple-direct.sgmodule",
    installSourcePath: "data/surge-examples/apple-direct.sgmodule",
    content:
      "#!name=Apple 直连\n#!desc=Apple 与 iCloud 常用域名直连示例。\n\n[Rule]\nDOMAIN-SUFFIX,apple.com,DIRECT\nDOMAIN-SUFFIX,icloud.com,DIRECT\nDOMAIN-SUFFIX,icloud.com.cn,DIRECT\nDOMAIN-SUFFIX,mzstatic.com,DIRECT",
  },
  {
    id: "custom-reject",
    name: "域名屏蔽模块",
    type: "module",
    category: "privacy",
    icon: "lock",
    description: "本地示例模块，替换示例域名后可用于自定义域名屏蔽。",
    tags: ["本地示例", "自定义规则"],
    background: "#f4ede5",
    color: "#FF9500",
    filename: "custom-reject.sgmodule",
    installSourcePath: "data/surge-examples/custom-reject.sgmodule",
    content:
      "#!name=自定义屏蔽示例\n#!desc=示例域名，请替换为需要屏蔽的实际域名。\n\n[Rule]\nDOMAIN,ads.example.com,REJECT\nDOMAIN-SUFFIX,tracking.example.org,REJECT",
  },
];

const categories = [
  { id: "all", name: "全部资源", icon: "grid" },
  { id: "network", name: "基础网络", icon: "globe" },
  { id: "system", name: "系统服务", icon: "command" },
  { id: "development", name: "开发工具", icon: "terminal" },
  { id: "privacy", name: "隐私防护", icon: "shield" },
  { id: "communication", name: "通讯服务", icon: "message" },
  { id: "media", name: "影音媒体", icon: "play-circle" },
  { id: "ai", name: "AI 服务", icon: "sparkles" },
  { id: "games", name: "游戏平台", icon: "box" },
  { id: "purify", name: "应用净化", icon: "sparkles" },
  { id: "unlock", name: "应用解锁", icon: "lock" },
  { id: "translation", name: "字幕翻译", icon: "message" },
  { id: "productivity", name: "效率工具", icon: "sliders" },
  { id: "education", name: "学习教育", icon: "book" },
  { id: "lifestyle", name: "生活服务", icon: "calendar" },
  { id: "finance", name: "金融服务", icon: "currency" },
  { id: "other", name: "其他资源", icon: "layers" },
];

const ruleCategoryStyles = {
  ...ResourceMetadata.styles,
  network: { background: "#edf3e8", color: "#007AFF" },
  system: { background: "#eff1ed", color: "#8E8E93" },
  development: { background: "#edf0f7", color: "#007AFF" },
  privacy: { background: "#f7efe5", color: "#FF9500" },
  communication: { background: "#eaf2f7", color: "#007AFF" },
  media: { background: "#f5eaf0", color: "#FF2D55" },
  ai: { background: "#f1eef7", color: "#AF52DE" },
  games: { background: "#eeeef8", color: "#AF52DE" },
  other: { background: "#f0f0eb", color: "#8E8E93" },
};

const recommendedRuleNames = [
  "Apple",
  "GitHub",
  "Advertising",
  "Privacy",
  "YouTube",
  "OpenAI",
  "Telegram",
  "Lan",
  "Netflix",
  "Spotify",
  "Microsoft",
  "Steam",
];

function validateSurgeIndex(index) {
  globalThis.CatalogPolicy?.assertCatalogCount("surge-rules", index?.rules?.length);
  if (!index || index.client !== "Surge" || !Array.isArray(index.rules)) {
    throw new Error("Surge 规则索引格式不正确。");
  }
  for (const entry of index.rules) {
    if (
      !entry ||
      typeof entry.name !== "string" ||
      !entry.name.trim() ||
      typeof entry.file !== "string" ||
      !/^rules\/Surge\/[^/]+\.list$/.test(entry.file) ||
      !Number.isInteger(entry.total_line_count) ||
      entry.total_line_count < 0
    ) {
      throw new Error("Surge 规则索引包含无效条目。");
    }
  }
}

async function fetchSurgeIndex(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      cache: "no-cache",
    });
    if (!response.ok)
      throw new Error(`规则索引请求失败（${response.status}）。`);
    const index = await response.json();
    validateSurgeIndex(index);
    return index;
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchCatalog() {
  // 三通道兜底（源站→jsDelivr→本站快照）与本站镜像是上游失效时的保命通道，禁止删除
  for (const url of [UPSTREAM.indexUrl, `${JSDELIVR_BASE}/index/Surge.json`]) {
    try {
      return { index: await fetchSurgeIndex(url), mode: "live" };
    } catch { /* 换下一条通道 */ }
  }
  try {
    return {
      index: await fetchSurgeIndex("data/surge-index.json"),
      mode: "snapshot",
    };
  } catch {
    throw new Error("上游索引与本地快照均加载失败，请稍后重试。");
  }
}

function classifyRuleResource(entry) {
  return ResourceMetadata.classify(entry).category;
}

function ruleResourceMetadata(entry) {
  const classification = ResourceMetadata.classify(entry);
  return {
    categorySource: classification.source,
    categoryEvidence: classification.evidence,
    descriptionSource: "index",
    author: "Valiumlove",
    authorRole: "maintainer",
    sourceName: "MultiClientProxyCore",
    ruleTypes: Array.isArray(entry.types) ? entry.types.filter((type) => typeof type === "string") : [],
    mitmKnown: false,
  };
}

function createProxyRuleReference(resource, policy = "{policy}") {
  switch (resource.client) {
    case "loon":
    case "shadowrocket":
      return `RULE-SET,${resource.sourceUrl},${policy}`;
    case "quantumultx":
      return `${resource.sourceUrl}, tag=${resource.name}, force-policy=${policy}, update-interval=86400`;
    case "singbox":
      return JSON.stringify({
        route: {
          rule_set: [{
            type: "remote",
            tag: resource.providerName,
            format: "source",
            url: resource.sourceUrl,
            download_detour: "direct",
          }],
          rules: [{
            rule_set: [resource.providerName],
            action: "route",
            outbound: policy,
          }],
        },
      }, null, 2);
    case "stash":
      return [
        "rule-providers:",
        `  ${resource.providerName}:`,
        "    type: http",
        "    behavior: classical",
        `    url: ${JSON.stringify(resource.sourceUrl)}`,
        `    path: ${JSON.stringify(`./ruleset/${resource.providerName}.yaml`)}`,
        "    interval: 86400",
        "",
        "rules:",
        `  - ${JSON.stringify(`RULE-SET,${resource.providerName},${policy}`)}`,
      ].join("\n");
    default:
      return "";
  }
}

function createProxyRuleResources(index, clientId) {
  validateProxyRuleIndex(index, clientId);
  const source = PROXY_RULE_UPSTREAMS[clientId];
  const clientName = proxyRuleClientNames[clientId];
  const preferredRanks = new Map(recommendedRuleNames.map((name, rank) => [name, rank]));
  const commonIcons = new Map([
    ["Apple", "apple"],
    ["GitHub", "github"],
    ["Telegram", "send"],
    ["Microsoft", "window"],
  ]);
  return index.rules.map((entry) => {
    const category = classifyRuleResource(entry);
    const categoryInfo = categories.find((item) => item.id === category);
    const encodedPath = entry.file.split("/").map(encodeURIComponent).join("/");
    const displayName = typeof entry.chinese_name === "string" && entry.chinese_name.trim()
      ? entry.chinese_name.trim()
      : entry.name;
    const ruleTypes = Array.isArray(entry.types)
      ? entry.types.filter((type) => typeof type === "string")
      : [];
    const sourceUrl = `${UPSTREAM.rawBase}/${encodedPath}`;
    const safeName = entry.name.toLowerCase().replace(/[^a-z0-9_.-]+/g, "-").replace(/^-+|-+$/g, "") || "rule";
    const resource = {
      id: `${clientId}:${entry.name}`,
      client: clientId,
      name: entry.name,
      type: "rule",
      ...ruleResourceMetadata(entry),
      category,
      icon: commonIcons.get(entry.name) || categoryInfo.icon,
      description: `${displayName}相关的 ${clientName} 原生规则集。`,
      tags: [displayName, categoryInfo.name, ...ruleTypes.slice(0, 2)],
      ...ruleCategoryStyles[category],
      featured: preferredRanks.has(entry.name),
      filename: entry.file.split("/").pop(),
      sourceUrl,
      repositoryUrl: `${UPSTREAM.repoUrl}/blob/main/${encodedPath}`,
      lineCount: entry.total_line_count,
      updatedAt: typeof entry.rule_updated_at === "string" && Number.isFinite(Date.parse(entry.rule_updated_at))
        ? entry.rule_updated_at
        : null,
      author: "Valiumlove",
      sourceName: `MultiClientProxyCore · ${clientName}`,
      upstreamName: entry.name,
      providerName: `lanxu-${clientId}-${safeName}`,
      referenceFormatLabel: {
        loon: "[Rule]",
        quantumultx: "[filter_remote]",
        shadowrocket: "[Rule]",
        singbox: "route.rule_set + rules",
        stash: "rule-providers + rules",
      }[clientId],
      instructions: {
        loon: "将 RULE-SET 引用放入 Loon 配置的 [Rule] 区域，填写 Loon 中已有的策略，并置于兜底规则之前。此链接指向仓库中的 Loon 原生 .list 规则。",
        quantumultx: "将远程规则行放入 Quantumult X 的 [filter_remote] 区域；tag 使用规则名称，force-policy 填写客户端中已有的策略。此链接指向仓库中的 Quantumult X 原生 .list 规则。",
        shadowrocket: "将 RULE-SET 引用放入 Shadowrocket 配置的 [Rule] 区域，填写客户端中已有的策略，并置于兜底规则之前。此链接指向仓库中的 Shadowrocket 原生 .list 规则。",
        singbox: "把 route.rule_set 与 route.rules 的条目合并进现有 Sing-box route 配置，填写已存在的 outbound 名称。远程集合采用 source 格式并指向仓库中的原生 JSON 规则文件；不要用片段替换整份配置。",
        stash: "将 rule-providers 条目合并到 Stash 已有的同名映射，再把 RULE-SET 条目加入 rules 列表并置于 MATCH 之前。策略组名称须已存在；引用指向仓库中的 Stash 原生 YAML 规则。",
      }[clientId],
    };
    resource.reference = createProxyRuleReference(resource);
    return resource;
  }).sort((first, second) => {
    const firstRank = preferredRanks.get(first.name) ?? Infinity;
    const secondRank = preferredRanks.get(second.name) ?? Infinity;
    if (firstRank !== secondRank) return firstRank - secondRank;
    return first.name.localeCompare(second.name, "en", { numeric: true, sensitivity: "base" });
  });
}

function createRuleResources(index) {
  validateSurgeIndex(index);
  const preferredRanks = new Map(
    recommendedRuleNames.map((name, rank) => [name, rank]),
  );
  const commonIcons = new Map([
    ["Apple", "apple"],
    ["GitHub", "github"],
    ["Telegram", "send"],
    ["Microsoft", "window"],
  ]);
  return index.rules
    .map((entry) => {
      const category = classifyRuleResource(entry);
      const categoryInfo = categories.find((item) => item.id === category);
      const encodedPath = entry.file
        .split("/")
        .map(encodeURIComponent)
        .join("/");
      const displayName =
        typeof entry.chinese_name === "string" && entry.chinese_name.trim()
          ? entry.chinese_name.trim()
          : entry.name;
      const ruleTypes = Array.isArray(entry.types)
        ? entry.types.filter((type) => typeof type === "string")
        : [];
      return {
        id: `surge:${entry.name}`,
        name: entry.name,
        type: "rule",
        ...ruleResourceMetadata(entry),
        category,
        icon: commonIcons.get(entry.name) || categoryInfo.icon,
        description: `${displayName}相关的 Surge 规则集。`,
        tags: [
          categoryInfo.name,
          ...ruleTypes.slice(0, 2),
          ...(entry.stale ? ["上游待更新"] : []),
        ],
        ...ruleCategoryStyles[category],
        featured: preferredRanks.has(entry.name),
        filename: entry.file.split("/").pop(),
        sourceUrl: `${UPSTREAM.rawBase}/${encodedPath}`,
        repositoryUrl: `${UPSTREAM.repoUrl}/blob/main/${encodedPath}`,
        // 本站镜像（仅置顶规则有）：上游删库时详情页可改链到这里。
        // 三通道兜底（源站→jsDelivr→本站快照）与本站镜像是上游失效时的保命通道，禁止删除
        mirrorUrl: MIRRORED_RULES.has(entry.name)
          ? `data/mirror/surge/${entry.file.split("/").pop()}`
          : "",
        lineCount: entry.total_line_count,
        updatedAt:
          typeof entry.rule_updated_at === "string" &&
          Number.isFinite(Date.parse(entry.rule_updated_at))
            ? entry.rule_updated_at
            : null,
        stale: entry.stale === true,
        upstreamName: entry.name,
      };
    })
    .sort((first, second) => {
      const firstRank = preferredRanks.get(first.name) ?? Infinity;
      const secondRank = preferredRanks.get(second.name) ?? Infinity;
      if (firstRank !== secondRank) return firstRank - secondRank;
      return first.name.localeCompare(second.name, "en", {
        numeric: true,
        sensitivity: "base",
      });
    });
}

function validateEgernIndex(index) {
  globalThis.CatalogPolicy?.assertCatalogCount("egern-rules", index?.rules?.length);
  if (!index || index.client !== "Egern" || !Array.isArray(index.rules)) {
    throw new Error("Egern 规则索引格式不正确。");
  }
  for (const entry of index.rules) {
    if (
      !entry ||
      typeof entry.name !== "string" ||
      !entry.name.trim() ||
      typeof entry.file !== "string" ||
      !/^rules\/Egern\/[^/]+\.yaml$/.test(entry.file) ||
      !Number.isInteger(entry.total_line_count) ||
      entry.total_line_count < 0
    ) {
      throw new Error("Egern 规则索引包含无效条目。");
    }
  }
}

async function fetchEgernIndex(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      cache: "no-cache",
    });
    if (!response.ok)
      throw new Error(`Egern 规则索引请求失败（${response.status}）。`);
    const index = await response.json();
    validateEgernIndex(index);
    return index;
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchEgernCatalog() {
  // 三通道兜底（源站→jsDelivr→本站快照）与本站镜像是上游失效时的保命通道，禁止删除
  for (const url of [EGERN_UPSTREAM.indexUrl, `${JSDELIVR_BASE}/index/Egern.json`]) {
    try {
      return { index: await fetchEgernIndex(url), mode: "live" };
    } catch { /* 换下一条通道 */ }
  }
  return { index: await fetchEgernIndex("data/egern-index.json"), mode: "snapshot" };
}

function createEgernRuleResources(index) {
  validateEgernIndex(index);
  const preferredRanks = new Map(
    recommendedRuleNames.map((name, rank) => [name, rank]),
  );
  const commonIcons = new Map([
    ["Apple", "apple"],
    ["GitHub", "github"],
    ["Telegram", "send"],
  ]);

  return index.rules
    .map((entry) => {
      const category = classifyRuleResource(entry);
      const categoryInfo = categories.find((item) => item.id === category);
      const encodedPath = entry.file
        .split("/")
        .map(encodeURIComponent)
        .join("/");
      const displayName =
        typeof entry.chinese_name === "string" && entry.chinese_name.trim()
          ? entry.chinese_name.trim()
          : entry.name;
      const ruleTypes = Array.isArray(entry.types)
        ? entry.types.filter((type) => typeof type === "string")
        : [];
      const sourceUrl = `${EGERN_UPSTREAM.rawBase}/${encodedPath}`;

      return {
        id: `egern:${entry.name}`,
        client: "egern",
        name: entry.name,
        type: "rule",
        ...ruleResourceMetadata(entry),
        category,
        icon: commonIcons.get(entry.name) || categoryInfo.icon,
        description: `${displayName}相关的 Egern 原生规则集。`,
        tags: [displayName, categoryInfo.name, ...ruleTypes.slice(0, 2)],
        ...ruleCategoryStyles[category],
        featured: preferredRanks.has(entry.name),
        filename: entry.file.split("/").pop(),
        sourceUrl,
        repositoryUrl: `${EGERN_UPSTREAM.repoUrl}/blob/main/${encodedPath}`,
        // 三通道兜底（源站→jsDelivr→本站快照）与本站镜像是上游失效时的保命通道，禁止删除
        mirrorUrl: MIRRORED_RULES.has(entry.name)
          ? `data/mirror/egern/${entry.file.split("/").pop()}`
          : "",
        lineCount: entry.total_line_count,
        updatedAt:
          typeof entry.rule_updated_at === "string" &&
          Number.isFinite(Date.parse(entry.rule_updated_at))
            ? entry.rule_updated_at
            : null,
        author: "Valiumlove",
        sourceName: "MultiClientProxyCore · Egern",
        upstreamName: entry.name,
        reference: `rules:\n  - rule_set:\n      match: ${JSON.stringify(sourceUrl)}\n      policy: \"{policy}\"\n      update_interval: 86400`,
        instructions: "在 Egern 的规则配置中添加此远程 rule_set，填写你已配置的策略名称，并将规则放在默认兜底规则之前。该仓库每天自动更新；文件链接直接指向仓库中的 Egern 原生 YAML。",
      };
    })
    .sort((first, second) => {
      const firstRank = preferredRanks.get(first.name) ?? Infinity;
      const secondRank = preferredRanks.get(second.name) ?? Infinity;
      if (firstRank !== secondRank) return firstRank - secondRank;
      return first.name.localeCompare(second.name, "en", {
        numeric: true,
        sensitivity: "base",
      });
    });
}

function validateMihomoIndex(index) {
  globalThis.CatalogPolicy?.assertCatalogCount("mihomo-rules", index?.rules?.length);
  if (!index || index.client !== "Mihomo" || !Array.isArray(index.rules) || !index.rules.length) {
    throw new Error("Mihomo 规则索引格式不正确。");
  }
  const names = new Set();
  for (const entry of index.rules) {
    if (
      !entry ||
      typeof entry.name !== "string" ||
      !entry.name.trim() ||
      names.has(entry.name) ||
      typeof entry.file !== "string" ||
      !/^rules\/Mihomo\/[^/]+\.yaml$/.test(entry.file) ||
      /[\\\r\n?#]/.test(entry.file) ||
      !Number.isInteger(entry.total_line_count) ||
      entry.total_line_count < 0
    ) {
      throw new Error("Mihomo 规则索引包含无效条目。");
    }
    names.add(entry.name);
  }
}

async function fetchMihomoIndex(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      cache: "no-cache",
      credentials: "omit",
    });
    if (!response.ok)
      throw new Error(`Mihomo 规则索引请求失败（${response.status}）。`);
    const index = await response.json();
    validateMihomoIndex(index);
    return index;
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchMihomoCatalog() {
  // 三通道兜底（源站→jsDelivr→本站快照）与本站镜像是上游失效时的保命通道，禁止删除
  for (const url of [MIHOMO_UPSTREAM.indexUrl, `${JSDELIVR_BASE}/index/Mihomo.json`]) {
    try {
      return { index: await fetchMihomoIndex(url), mode: "live" };
    } catch { /* 换下一条通道 */ }
  }
  try {
    return {
      index: await fetchMihomoIndex("data/mihomo-index.json"),
      mode: "snapshot",
    };
  } catch {
    throw new Error("Mihomo 上游索引与本地快照均加载失败，请稍后重试。");
  }
}

function createMihomoReference(resource, policy = "你的策略组") {
  return [
    "rule-providers:",
    `  ${JSON.stringify(resource.providerName)}:`,
    "    type: http",
    "    behavior: classical",
    "    format: yaml",
    `    url: ${JSON.stringify(resource.sourceUrl)}`,
    `    path: ${JSON.stringify(`./ruleset/${resource.providerName}.yaml`)}`,
    "    interval: 86400",
    "",
    "rules:",
    `  - ${JSON.stringify(`RULE-SET,${resource.providerName},${policy}`)}`,
  ].join("\n");
}

function createMihomoRuleResources(index) {
  validateMihomoIndex(index);
  const preferredRanks = new Map(
    recommendedRuleNames.map((name, rank) => [name, rank]),
  );
  const commonIcons = new Map([
    ["Apple", "apple"],
    ["GitHub", "github"],
    ["Telegram", "send"],
    ["Microsoft", "window"],
  ]);
  return index.rules
    .map((entry) => {
      const category = classifyRuleResource(entry);
      const categoryInfo = categories.find((item) => item.id === category);
      const encodedPath = entry.file.split("/").map(encodeURIComponent).join("/");
      const displayName =
        typeof entry.chinese_name === "string" && entry.chinese_name.trim()
          ? entry.chinese_name.trim()
          : entry.name;
      const ruleTypes = Array.isArray(entry.types)
        ? entry.types.filter((type) => typeof type === "string")
        : [];
      const resource = {
        id: `mihomo:${entry.name}`,
        client: "mihomo",
        name: entry.name,
        type: "rule",
        ...ruleResourceMetadata(entry),
        category,
        icon: commonIcons.get(entry.name) || categoryInfo.icon,
        description: `${displayName}相关的 Mihomo 规则集，适用于使用 Mihomo 内核的客户端。`,
        tags: [displayName, categoryInfo.name, ...ruleTypes.slice(0, 2)],
        ...ruleCategoryStyles[category],
        featured: preferredRanks.has(entry.name),
        filename: entry.file.split("/").pop(),
        sourceUrl: `${MIHOMO_UPSTREAM.rawBase}/${encodedPath}`,
        repositoryUrl: `${MIHOMO_UPSTREAM.repoUrl}/blob/main/${encodedPath}`,
        // 三通道兜底（源站→jsDelivr→本站快照）与本站镜像是上游失效时的保命通道，禁止删除
        mirrorUrl: MIRRORED_RULES.has(entry.name)
          ? `data/mirror/mihomo/${entry.file.split("/").pop()}`
          : "",
        lineCount: entry.total_line_count,
        updatedAt:
          typeof entry.rule_updated_at === "string" &&
          Number.isFinite(Date.parse(entry.rule_updated_at))
            ? entry.rule_updated_at
            : null,
        author: "Valiumlove",
        sourceName: "MultiClientProxyCore · Mihomo",
        upstreamName: entry.name,
        providerName: `lanxu-${encodeURIComponent(entry.name)}`,
        behavior: "classical",
        format: "yaml",
        instructions: "在使用 Mihomo 内核的客户端中编辑配置或配置覆写，将 rule-providers 下的条目合并到已有规则提供者配置，再把 rules 中对应的 RULE-SET 条目加入已有规则列表，放在 MATCH 兜底规则之前。请填写实际存在的策略组名称，不要重复创建顶层 rule-providers 或 rules 字段。仓库文件为 classical 格式的 YAML 规则集，规则链接直接指向上游；它不是包含节点的完整订阅配置。",
      };
      resource.reference = createMihomoReference(resource, "{policy}");
      return resource;
    })
    .sort((first, second) => {
      const firstRank = preferredRanks.get(first.name) ?? Infinity;
      const secondRank = preferredRanks.get(second.name) ?? Infinity;
      if (firstRank !== secondRank) return firstRank - secondRank;
      return first.name.localeCompare(second.name, "en", {
        numeric: true,
        sensitivity: "base",
      });
    });
}

function validateEgernHubCatalog(catalog) {
  if (!Array.isArray(catalog)) {
    throw new Error("Egern Hub 目录格式不正确。");
  }
  const resources = catalog.filter(
    (entry) =>
      entry?.kind === "modules" ||
      (entry?.kind === "widgets" &&
        ["egern", "derived"].includes(entry.format)),
  );
  if (!resources.length) throw new Error("Egern Hub 目录未找到模块或小组件。");
  globalThis.CatalogPolicy?.assertCatalogCount("egern-modules", resources.filter((entry) => entry.kind === "modules").length);
  globalThis.CatalogPolicy?.assertCatalogCount("egern-widgets", resources.filter((entry) => entry.kind === "widgets").length);
  for (const entry of resources) {
    if (
      typeof entry.id !== "string" ||
      typeof entry.name !== "string" ||
      typeof entry.file !== "string" ||
      !/^modules\/[^?#]+\.yaml$/.test(entry.file) ||
      entry.file.split("/").includes("..")
    ) {
      throw new Error("Egern Hub 目录包含无效资源。");
    }
  }
  return resources;
}

function mapEgernHubResources(catalog) {
  const entries = validateEgernHubCatalog(catalog);
  const formatLabels = {
    derived: "适配为 Egern",
    surge: "Surge 转换",
    loon: "Loon 转换",
    "telegram-inline": "频道收录",
  };
  return entries.map((entry) => {
    const classification = ResourceMetadata.classify(entry);
    const category = classification.category;
    const categoryInfo = categories.find((item) => item.id === category);
    const style = ruleCategoryStyles[category] || {
      background: "#e8f3ff",
      color: "#007AFF",
    };
    const encodedFile = entry.file
      .split("/")
      .map(encodeURIComponent)
      .join("/");
    const sourceUrl = new URL(encodedFile, EGERN_HUB_UPSTREAM.homeUrl).href;
    const encodedIcon = typeof entry.icon === "string"
      ? entry.icon.split("/").map(encodeURIComponent).join("/")
      : "";
    const warnings = Array.isArray(entry.warnings)
      ? entry.warnings.filter((warning) => typeof warning === "string" && warning.trim())
      : [];
    const type = entry.kind === "widgets" ? "widget" : "module";
    const tags = [
      entry.category || categoryInfo.name,
      entry.format === "egern"
        ? "Egern 原生"
        : formatLabels[entry.format] || "Egern 适配",
      ...(entry.mitm ? ["需 MITM"] : []),
      ...(warnings.length ? ["配置提醒"] : []),
      ...(entry.license ? [entry.license] : []),
    ];
    return {
      id: `egern-hub:${entry.id}`,
      client: "egern",
      kind: entry.kind,
      format: entry.format,
      name: entry.name,
      type,
      category,
      categorySource: classification.source,
      categoryEvidence: classification.evidence,
      descriptionSource: entry.description?.trim() ? "catalog" : "name",
      icon: type === "widget" ? "grid" : categoryInfo.icon,
      thumbnailUrl: encodedIcon
        ? new URL(encodedIcon, EGERN_HUB_UPSTREAM.homeUrl).href
        : "",
      description: entry.description?.trim() || ResourceMetadata.fallbackDescription({ name: entry.name, type }),
      tags,
      ...style,
      filename: entry.file.split("/").pop(),
      sourceUrl,
      repositoryUrl:
        typeof entry.upstream === "string" && /^https?:\/\//i.test(entry.upstream)
          ? entry.upstream
          : sourceUrl,
      originPageUrl: EGERN_HUB_UPSTREAM.homeUrl,
      upstreamUrl: entry.upstream || "",
      detailUrl: entry.detail_url
        ? new URL(
            entry.detail_url.split("/").map(encodeURIComponent).join("/"),
            EGERN_HUB_UPSTREAM.homeUrl,
          ).href
        : "",
      author: typeof entry.author === "string" ? entry.author.trim() : "",
      sourceName: entry.source_label || entry.source || "Egern Hub",
      updatedAt:
        typeof entry.updated_at === "string" &&
        Number.isFinite(Date.parse(entry.updated_at))
          ? entry.updated_at
          : "",
      version: "",
      license: entry.license || "",
      mitm: entry.mitm === true,
      mitmKnown: typeof entry.mitm === "boolean",
      warnings,
      featured: false,
      installUrl:
        `egern:/modules/new?name=${encodeURIComponent(entry.name)}&url=${encodeURIComponent(sourceUrl)}`,
      instructions: [
        `此 ${type === "widget" ? "小组件" : "模块"} 来自 Egern Hub，文件是可直接添加到 Egern 的 YAML。点击「导入 Egern」或在 Egern「工具 → 模块」粘贴资源链接。`,
        entry.mitm ? "此配置涉及 MITM；启用前请检查配置说明，并按需设置证书与主机名。" : "",
        ...warnings,
        entry.format !== "egern"
          ? "此条目已整理为 Egern YAML；安装链接指向 Egern Hub 提供的 YAML 文件，而非原始脚本。"
          : "",
      ].filter(Boolean).join("\n\n"),
    };
  });
}

async function fetchEgernHubCatalog() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);
  try {
    const home = await fetch(EGERN_HUB_UPSTREAM.homeUrl, {
      signal: controller.signal,
      cache: "no-cache",
      credentials: "omit",
    });
    if (!home.ok) throw new Error(`Egern Hub 首页请求失败（${home.status}）。`);
    const html = await home.text();
    const catalogPath = html.match(/assets\/data\/catalog\.[a-z0-9]+\.json/i)?.[0];
    if (!catalogPath) throw new Error("Egern Hub 页面没有提供目录地址。");
    const catalogUrl = new URL(catalogPath, EGERN_HUB_UPSTREAM.homeUrl);
    const response = await fetch(catalogUrl, {
      signal: controller.signal,
      cache: "default",
      credentials: "omit",
    });
    if (!response.ok) throw new Error(`Egern Hub 目录请求失败（${response.status}）。`);
    const catalog = await response.json();
    return {
      resources: mapEgernHubResources(catalog),
      mode: "live",
      updatedAt: "",
    };
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchEgernHubFallback() {
  const response = await fetch("data/egern-hub-catalog.json", {
    cache: "no-cache",
  });
  if (!response.ok) {
    throw new Error(`Egern Hub 本地目录快照不可用（${response.status}）。`);
  }
  const snapshot = await response.json();
  const resources = validateEgernHubCatalog(snapshot.resources);
  return {
    resources: mapEgernHubResources(resources),
    mode: "snapshot",
    updatedAt: typeof snapshot.updated === "string" ? snapshot.updated : "",
  };
}

async function fetchEgernHubCollection() {
  try {
    return await fetchEgernHubCatalog();
  } catch {
    return fetchEgernHubFallback();
  }
}
