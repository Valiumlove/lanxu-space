const UPSTREAM = {
  repoUrl: "https://github.com/Valiumlove/MultiClientProxyCore",
  rawBase:
    "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release",
  indexUrl:
    "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/index/Surge.json",
  readmeUrl:
    "https://github.com/Valiumlove/MultiClientProxyCore/blob/release/README.md",
};

// 第二通道：同一个 GitHub 文件的 jsDelivr 镜像。raw 挂了先切这里，
// 再不行才读本站 data/*.json 快照。jsDelivr 只防"暂时打不开"，
// 防不了"仓库被删"——删库的兜底是 data/mirror 里的置顶规则文件。
// 三通道兜底（源站→jsDelivr→本站快照）与本站镜像是上游失效时的保命通道，禁止删除
const JSDELIVR_BASE =
  "https://cdn.jsdelivr.net/gh/Valiumlove/MultiClientProxyCore@release";
// 与 scripts/sync-upstream.mjs 里的 FEATURED_RULES 保持一致。
const MIRRORED_RULES = new Set([
  "Apple", "GitHub", "YouTube", "OpenAI", "Telegram",
  "Lan", "Netflix", "Spotify", "Microsoft", "Steam",
]);

const EGERN_UPSTREAM = {
  repoUrl: "https://github.com/Valiumlove/MultiClientProxyCore",
  rawBase:
    "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release",
  indexUrl:
    "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/index/Egern.json",
  readmeUrl:
    "https://github.com/Valiumlove/MultiClientProxyCore/blob/release/rules/Egern/README.md",
};

const MIHOMO_UPSTREAM = {
  repoUrl: "https://github.com/Valiumlove/MultiClientProxyCore",
  rawBase:
    "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release",
  indexUrl:
    "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/index/Mihomo.json",
  readmeUrl:
    "https://github.com/Valiumlove/MultiClientProxyCore/blob/release/rules/Mihomo/README.md",
  docsUrl: "https://wiki.metacubex.one/config/rule-providers/",
};

const PROXY_RULE_UPSTREAMS = Object.freeze({
  loon: {
    client: "Loon",
    indexUrl: "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/index/Loon.json",
    extension: "list",
    tabName: "插件",
  },
  quantumultx: {
    client: "QuantumultX",
    indexUrl: "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/index/QuantumultX.json",
    extension: "list",
    tabName: "重写",
  },
  shadowrocket: {
    client: "Shadowrocket",
    indexUrl: "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/index/Shadowrocket.json",
    extension: "list",
  },
  singbox: {
    client: "SingBox",
    indexUrl: "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/index/SingBox.json",
    extension: "json",
  },
  stash: {
    client: "Stash",
    indexUrl: "https://raw.githubusercontent.com/Valiumlove/MultiClientProxyCore/release/index/Stash.json",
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

// Domestic software shows its Chinese name as the card title; foreign brands
// keep their English name. Display only: rule names and URLs are unchanged.
const RULE_TITLE_OVERRIDES = {"115":"115网盘","12306":"铁路12306","178":"178游戏网","17zuoye":"一起作业","360":"奇虎360","360Cloud":"360云计算","36kr":"36氪","4399":"4399小游戏","51Job":"前程无忧","56":"56网","58TongCheng":"58同城","6JianFang":"六间房","ACG":"动漫游戏","Advertising":"去广告","AdvertisingLite":"去广告精简版","AdvertisingMiTV":"小米电视广告","Agora":"声网","AiQiCha":"爱企查","AirChina":"中国国际航空","AliGames":"阿里游戏","AliPay":"支付宝","Alibaba":"阿里巴巴","Aliyun":"阿里云","AliyunDrive":"阿里云盘","AnTianKeJi":"安天科技","Anime":"动漫媒体","Anjuke":"安居客","Antivirus":"杀毒与安全软件","Arphic":"文鼎科技","AsianMedia":"亚洲媒体","BJYouth":"北京青年报","Bahamut":"巴哈姆特","BaiFenDian":"百分点","BaiShanYunKeJi":"白山耘科技","Baidu":"百度","BaiduCloud":"百度云计算","BaoFengYingYin":"暴风影音","BeStore":"良品铺子","Beisen":"北森","BestTV":"百视通","BianFeng":"边锋网络","BiliBili":"哔哩哔哩","BiliBiliGame":"B站游戏","Binance":"币安交易所","BitAuto":"易车","BluepochGames":"深蓝互动游戏","BoXun":"博讯","Books":"博客来","BuBeiDanCi":"不背单词","ByteDance":"字节跳动","ByteDanceAI":"字节跳动AI","CAS":"CA证书机构","CCTV":"央视","CHT":"中华电信","CKJR":"创客匠人","CNKI":"中国知网","CNNIC":"中国互联网络信息中心","CTYun":"天翼云","CUHK":"香港中文大学","CaiNiao":"菜鸟裹裹","CaiXinChuanMei":"财新传媒","CapitalOnline":"资本在线","ChangYou":"畅游","ChengTongWangPan":"城通网盘","ChinaASN":"中国ASN","ChinaBroadnet":"中国广电","ChinaGame":"中国游戏","ChinaIPTV":"中国IPTV","ChinaIPs":"中国IP","ChinaMedia":"中国媒体","ChinaMobile":"中国移动","ChinaNews":"中国新闻网","ChinaPost":"中国邮政","ChinaSo":"中国搜索","ChinaTelecom":"中国电信","ChinaUnicom":"中国联通","Chinaz":"站长之家","ChineseAcademyOfSciences":"中国科学院文献情报中心","ChuangKeTie":"创客贴","ChunYou":"纯游","CityUHK":"香港城市大学","CloudConvert":"格式转换","CnBlogs":"博客园","ColorfulClouds":"彩云天气","Communication":"通信服务","ConnectivityCheck":"网络连通检测","Container":"容器与云原生","CoolAPK":"酷安","CopyManga":"拷贝漫画","CowTransfer":"奶牛快传","Cryptocurrency":"加密货币","DDNS":"动态域名解析","DJI":"大疆","DaMai":"大麦网","DanDanZan":"蛋蛋赞","Dandanplay":"弹弹Play","DangDang":"当当","Dedao":"得到","Deepin":"深度科技","Deppon":"德邦快递","Developer":"开发者","Dewu":"得物","DiDi":"滴滴出行","DiLianWangLuo":"帝联网络","DiSiFanShi":"第四范式","DianCeWangKe":"点测网科","DingDaTech":"丁丁地图","DingDong":"叮咚买菜","DingTalk":"钉钉","DingXiangYuan":"丁香园","Direct":"直连","DoH":"加密 DNS","Domob":"多盟","DongCheDi":"懂车帝","DouBan":"豆瓣","DouYin":"抖音","Douyu":"斗鱼","Download":"下载","Dubox":"百度网盘国际版","DuiTang":"堆糖图片","DuoWan":"多玩","DuyaoSS":"虎牙斗鱼CDN","ECommerce":"电子商务","EastMoney":"东方财富","EduHK":"香港教育大学","Eleme":"饿了么","Everbright":"光大集团","FCBox":"菜鸟丰巢","FZDM":"泛宅","FanFou":"饭否科技","FangZhengDianZi":"方正电子","FeiZhu":"飞猪","Feishu":"飞书","FengXiaWangLuo":"凤侠网络","FengXing":"风行视频","Fiio":"飞傲","Funshion":"风行网","Game":"游戏","GameDownload":"游戏下载","GamerSky":"游民星空","GaoDe":"高德","GeeTest":"极验验证","Geely":"吉利","Getui":"个推","Global":"全球","GlobalAI":"全球AI","GlobalCDN":"全球CDN","GlobalCloud":"全球云计算","GlobalGame":"全球游戏","GlobalIPTV":"全球IPTV","GlobalMedia":"全球媒体","GlobalNetDisk":"全球网盘服务","GlobalScholar":"全球学术","GuiGuDongLi":"硅谷动力","Guokr":"果壳","HKBN":"香港宽频","HKBU":"香港浸会大学","HKETGroup":"香港经济日报","HKOpenTV":"香港开电视","HKU":"香港大学","HKUST":"香港科技大学","HKedcity":"香港教育城","Haier":"海尔","HainanAirlines":"海南航空","HanYi":"汉仪","HeMa":"盒马","HeroGame":"英雄互娱","HibyMusic":"海贝音乐","Hijacking":"反劫持","Hikvision":"海康威视","HoYoverse":"米哈游","HongKongPost":"香港邮政证书","Hpplay":"乐播投屏","HuJiang":"沪江教育","HuPun":"湖畔直播","HuYa":"虎牙","HuaShuTV":"华数TV","Huawei":"华为","HuaweiCloud":"华为云计算","HunanTV":"湖南TV","Hupu":"虎扑","ICable":"香港有线电视","IHuman":"洪恩教育","IShuMei":"数美安全","IntSig":"合合信息","JLC":"嘉立创","JTExpress":"极兔速递","JiBenCaoZuo":"基本操作","JiGuang":"极光推送","JianGuoYun":"坚果云","JianShu":"简书","JieMian":"界面新闻","JinJiangWenXue":"晋江文学","JingDong":"京东","JingDongCloud":"京东云计算","JuShuiTan":"聚水潭","JueJin":"掘金","KeChuang":"科创","KingSmith":"金史密斯","Kingsoft":"金山软件","KingsoftCloud":"金山云计算","KooLearn":"新东方在线","KouDaiShiShang":"口袋时尚","Ku6":"酷6","KuKeMusic":"库客音乐","KuaiDi100":"快递100","KuaiShou":"快手","KuangShi":"旷视","KugouKuwo":"酷狗/酷我","KuroGames":"库洛游戏","Lan":"本地局域网地址","LanZou":"蓝奏云","LeJu":"乐居","LeTV":"乐视","Lenovo":"联想","LiZhi":"荔枝FM","Lianjia":"链家","LiePin":"猎聘","LinakeSi":"乐言科技","LongBridge":"长桥证券","LuDaShi":"鲁大师","LuckinCoffee":"瑞幸咖啡","LvMiLianChuang":"绿米联创","MaFengWo":"马蜂窝","MaoCloud":"猫云","Marketing":"思杰马克丁软件","MeiTu":"美图","MeiTuan":"美团","MeiZu":"魅族","MiWu":"米物","Midea":"美的","Migu":"咪咕","MingLueZhaoHui":"明略昭辉","Miniso":"名创优品","Mogujie":"蘑菇街","Moji":"墨迹天气","NGAA":"新流云","Narwal":"云鲸扫地机","NetEase":"网易","NetEaseMusic":"网易云音乐","NeteaseCloud":"网易云计算","Novel":"网络小说","NowCoder":"牛客网","OSChina":"开源中国","OkJike":"即刻","OnePlus":"一加","OpenSourceInsights":"开源分析","PCCW":"电讯盈科","PasswordManager":"密码管理","Pgyer":"蒲公英内测","Phoenix":"凤凰网","Pinduoduo":"拼多多","PingAn":"平安","Pixnet":"痞客邦","PolyU":"香港理工","Privacy":"隐私保护","QCC":"企查查","QWeather":"和风天气","QiAnXin":"奇安信","QiMao":"七猫小说","QiNiuYun":"七牛云","QiXin":"企查宝","QingCloud":"青云","QingTingFM":"蜻蜓FM","RTHK":"香港电台","RemoteControl":"远程控制","RemoteDesktop":"远程桌面","Renren":"人人网","RuanMei":"软媒","Ruten":"露天拍卖","SCMP":"南华早报","SFExpress":"顺丰速运","SMTiaoJiaoShi":"教师平台","SMZDM":"什么值得买","STOExpress":"申通快递","Scholar":"学术","Schoopia":"同学派","Seasun":"西山居","SegmentFault":"思否开发者社区","Shanbay":"扇贝","ShangHaiJuXiao":"上海聚效","Shanling":"山灵音响","ShenMa":"神马","ShiJiChaoXing":"世纪超星","ShiNongZhiKe":"识农智能科技","Sina":"新浪","SingTaoNews":"星岛日报","SmarTone":"数码通","SocialMediaGlobal":"全球社交媒体","Sogou":"搜狗","Sohu":"搜狐","SouFang":"搜房","SteamCN":"Steam中国","SuNing":"苏宁","SuiShiChuanMei":"随视传媒","SumKoo":"数木科技","TGBus":"电玩巴士","TMTPost":"钛媒体","TaiKang":"泰康","TaiWanGood":"台湾好","TaiheMusic":"太合音乐","Taomee":"淘米","TempMail":"临时邮箱","Tencent":"腾讯","TencentCloud":"腾讯云计算","TencentDev":"腾讯开发服务","TencentLoLMobile":"腾讯英雄联盟手游","TencentTME":"腾讯音乐娱乐","TencentVideo":"腾讯视频","TendCloud":"腾云数据","TianCity":"天畅网络","TianTianKanKan":"天天看看","TianWeiChengXin":"天威诚信","TianYaForum":"天涯社区","TigerFintech":"老虎证券","TongCheng":"同程","TrustAsia":"天威诚信证书","U17":"有妖气","UC":"UC浏览器","UCloud":"优刻得","UPYun":"又拍云","UUChat":"UU游戏语音","UbuntuKylin":"优麒麟","UnionPay":"中国银联","Vancl":"凡客","VipShop":"唯品会","Volcengine":"火山引擎","WanFang":"万方数据","WanKaHuanJu":"玩咖欢聚","WanMeiShiJie":"完美世界","WangSuKeJi":"网宿科技","WangXinKeJi":"网心科技","Wasu":"华数传媒","WeChat":"微信","WeatherCN":"华风天气","WebArchive":"网络存档","WeiPhone":"威锋网","WeiZhiYunDong":"微至云动","Weibo":"微博","WenJuanXing":"问卷星","WenShuShu":"文叔叔传输","WiFiMaster":"WiFi万能钥匙","WikiCN":"中文百科","WoLai":"我来","XiMaLaYa":"喜马拉雅","XiamiMusic":"虾米音乐","XianYu":"闲鱼","XiaoGouKeJi":"小狗科技","XiaoHeihe":"小黑盒","XiaoHongShu":"小红书","XiaoMi":"小米","XiaoYuZhou":"小宇宙播客","XiaoYuanKeJi":"小源科技","XiaomiAI":"小米AI","XieCheng":"携程","XueErSi":"学而思","XueQiu":"雪球","Xunlei":"迅雷","YTOExpress":"圆通速递","YY":"YY直播","YYeTs":"人人影视","YiXiaKeJi":"一下科技","YiZhiBo":"易直播","Yokaverse":"姚记乐元素","YouMengChuangXiang":"游梦创想","YouZan":"有赞","Youku":"优酷","YuKeTang":"雨课堂","YuanBei":"圆贝信息","YuanFuDao":"猿辅导","YunFanJiaSu":"云帆加速","YundaExpress":"韵达快递","ZB":"直播吧","ZDNS":"国家工程研究中心","ZTE":"中兴通讯","ZTOExpress":"中通快递","Zaobao":"联合早报","ZhangYue":"掌阅","ZhiYinManKe":"知音漫客","ZhiYunZhong":"智云众","Zhihu":"知乎","ZhongGuoShiHua":"中国石化","ZhongWeiShiJi":"中维世纪","ZhongYuanYiShang":"中元易尚","ZhuBaJie":"猪八戒","ZhuanZhuan":"转转","Ziroom":"自如","ZuoYeBang":"作业帮","iFlytek":"科大讯飞","iQIYI":"爱奇艺","iQIYIIntl":"爱奇艺国际版","ifanr":"爱范儿"};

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
      name: RULE_TITLE_OVERRIDES[entry.name] || entry.name,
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
      repositoryUrl: `${UPSTREAM.repoUrl}/blob/release/${encodedPath}`,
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
    const firstRank = preferredRanks.get(first.upstreamName) ?? Infinity;
    const secondRank = preferredRanks.get(second.upstreamName) ?? Infinity;
    if (firstRank !== secondRank) return firstRank - secondRank;
    return first.upstreamName.localeCompare(second.upstreamName, "en", { numeric: true, sensitivity: "base" });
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
        name: RULE_TITLE_OVERRIDES[entry.name] || entry.name,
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
        repositoryUrl: `${UPSTREAM.repoUrl}/blob/release/${encodedPath}`,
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
      const firstRank = preferredRanks.get(first.upstreamName) ?? Infinity;
      const secondRank = preferredRanks.get(second.upstreamName) ?? Infinity;
      if (firstRank !== secondRank) return firstRank - secondRank;
      return first.upstreamName.localeCompare(second.upstreamName, "en", {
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
        name: RULE_TITLE_OVERRIDES[entry.name] || entry.name,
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
      const firstRank = preferredRanks.get(first.upstreamName) ?? Infinity;
      const secondRank = preferredRanks.get(second.upstreamName) ?? Infinity;
      if (firstRank !== secondRank) return firstRank - secondRank;
      return first.upstreamName.localeCompare(second.upstreamName, "en", {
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
        name: RULE_TITLE_OVERRIDES[entry.name] || entry.name,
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
      const firstRank = preferredRanks.get(first.upstreamName) ?? Infinity;
      const secondRank = preferredRanks.get(second.upstreamName) ?? Infinity;
      if (firstRank !== secondRank) return firstRank - secondRank;
      return first.upstreamName.localeCompare(second.upstreamName, "en", {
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
    // fmz200 ships blockAds and blockAdsV1 under the same display name;
    // suffix the V1 compatibility build so the two cards are distinguishable.
    const displayName = /blockAdsV1\./i.test(`${entry.upstream || ""} ${entry.file || ""}`) &&
      !entry.name.includes("V1")
      ? `${entry.name}（V1）`
      : entry.name;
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
      name: displayName,
      type,
      category,
      categorySource: classification.source,
      categoryEvidence: classification.evidence,
      descriptionSource: entry.description?.trim() ? "catalog" : "name",
      icon: type === "widget" ? "grid" : categoryInfo.icon,
      thumbnailUrl: encodedIcon
        ? new URL(encodedIcon, EGERN_HUB_UPSTREAM.homeUrl).href
        : "",
      description: entry.description?.trim() || ResourceMetadata.fallbackDescription({ name: displayName, type }),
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
        `egern:/modules/new?name=${encodeURIComponent(displayName)}&url=${encodeURIComponent(sourceUrl)}`,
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
