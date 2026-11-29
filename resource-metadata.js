// Presentation metadata only. Never rewrites source files or invents authors,
// parameter values, compatibility promises, or certificate requirements.
(() => {
  "use strict";
  const styles = Object.freeze({
    network: { icon: "globe", background: "#eaf2f7", color: "#007AFF" },
    system: { icon: "command", background: "#eff1ed", color: "#8E8E93" },
    development: { icon: "terminal", background: "#edf0f7", color: "#007AFF" },
    privacy: { icon: "shield", background: "#f7efe5", color: "#FF9500" },
    communication: { icon: "message", background: "#eaf2f7", color: "#007AFF" },
    media: { icon: "play-circle", background: "#f5eaf0", color: "#FF2D55" },
    ai: { icon: "sparkles", background: "#f1eef7", color: "#AF52DE" },
    games: { icon: "box", background: "#eeeef8", color: "#AF52DE" },
    purify: { icon: "sparkles", background: "#edf3e6", color: "#34C759" },
    unlock: { icon: "lock", background: "#f4ede5", color: "#FF9500" },
    translation: { icon: "message", background: "#f1eef7", color: "#AF52DE" },
    productivity: { icon: "sliders", background: "#edf0f7", color: "#007AFF" },
    education: { icon: "book", background: "#f1eef7", color: "#AF52DE" },
    lifestyle: { icon: "calendar", background: "#edf3e6", color: "#34C759" },
    finance: { icon: "currency", background: "#fff2e0", color: "#FF9500" },
    other: { icon: "layers", background: "#f0f0eb", color: "#8E8E93" },
  });
  const sourceCategories = new Map([
    ["影音字幕", "translation"], ["网络分流", "network"],
    ["广告净化", "purify"], ["定时脚本", "development"],
  ]);
  // Curated subject labels for names that carry no descriptive words. This
  // table says what an app/service is about, not what a downloaded script does.
  const namedSubjects = {
    media: ["9News", "9to5", "6JianFang", "All4", "AnandTech", "ArchiveToday", "ATTWatchTV", "Bahamut", "Beats", "BJYouth", "BoXun", "BrightCove", "Bushiroad", "CableTV", "CaiXinChuanMei", "CBS", "CNET", "ComssOne", "CSPAN", "CWSeed", "Dailymail", "Dandanplay", "DanDanZan", "DeviantArt", "DMM", "Dood", "Douban", "Douyin", "Douyu", "DowJones", "DuiTang", "DuoWan", "Espn", "Fandom", "Feedly", "FlipBoard", "Forbes", "Fox", "FOXNOW", "FT", "FuboTV", "Funshion", "FZDM", "Gannett", "Gettyimages", "Globo", "Goodreads", "Guokr", "HamiVideo", "HibyMusic", "HKETGroup", "HKOpenTV", "Huffpost", "HuYa", "Hupu", "IINA", "ImageBam", "ImageCurl", "ImageShack", "ImageTwist", "ImgBB", "Imgix", "InoReader", "Insider", "JianShu", "JinJiangWenXue", "Kantv", "Kindle", "Ku6", "KuaiShou", "KugouKuwo", "LastFM", "LeTV", "Likee", "LineTV", "LiTV", "LiZhi", "LondonReal", "Mainichi", "Manorama", "Marvel", "Medium", "MeiTu", "MetaBrainz", "Metacritic", "MeWatch", "Migu", "MOOV", "My5", "myTVSUPER", "MZed", "NaverTV", "NBC", "Neowin", "Nikkei", "NowTV", "NYPost", "NYTimes", "Oreilly", "OUP", "PBS", "Phoenix", "PocketCasts", "Polyv", "PPTV", "Pugpig", "QiMao", "QingTingFM", "Rarbg", "Reuters", "Roku", "Rumble", "Sankei", "SCMP", "Sina", "Sky", "SkyGO", "Sling", "Sohu", "SVP", "TaiWanGood", "TGBus", "TheGuardian", "TheSun", "TheTimes", "ThomsonReuters", "TMDB", "TMTPost", "TokyoSports", "TVB", "TVer", "U17", "Viki", "Vimeo", "Viu", "ViuTV", "Voxmedia", "Wallhaven", "Wasu", "WeTV", "Wistia", "WSJ", "XiaoYuZhou", "XiMaLaYa", "YiZhiBo", "Youku", "YY", "YYeTs", "Zaobao", "ZB", "Zee", "ZhangYue", "Zhihu", "ZhiYinManKe", "BOOM", "ellabook", "iMuseum", "Mix Camera", "mojo", "PrettyUp", "chic", "collart", "EFEKT", "美图秀秀", "美篇", "马卡龙玩图", "句读", "配音秀", "皮皮虾", "小影", "新书速递", "Billboard Hot100", "大蓝鲸", "长相思", "堆糖", "搜图神器", "微信听书", "第一弹", "埋堆堆", "SRSS"],
    productivity: ["Corel", "Evernote", "FontExplorer", "OKAApps", "Progress", "SublimeText", "TeX", "WenJuanXing", "emmo", "fantastical", "grammarly", "pocket lists", "Grow", "Fileball", "Duet Display", "GUGA"],
    system: ["Apkpure", "Arphic", "Blurams", "CAS", "Certum", "CoolAPK", "Deepin", "DigiCert", "Enfa", "FangZhengDianZi", "Faronics", "Fiio", "FontAwesome", "Fonts", "FontShop", "FontsInUse", "Glyphs", "HanYi", "Hikvision", "Homebrew", "Huawei", "Identrust", "IntSig", "JLC", "Kingsoft", "Lenovo", "Linotype", "Logitech", "LuDaShi", "LvMiLianChuang", "MeiZu", "Midea", "MikroTik", "MiWu", "Monotype", "Morisawa", "Motorola", "MyFonts", "Narwal", "Nvidia", "OnePlus", "OuPeng", "Pgyer", "QNAP", "QuickConnect", "Razer", "RealType", "RemoteControl", "Samsung", "Sectigo", "SNodeHome", "Sony", "Spark", "TeamViewer", "Typekit", "TypeNetwork", "Typography", "TCL", "Vivo", "VMware", "WebType", "WeiPhone", "Westerndigital", "XiaoMi", "ZTE", "kika", "NFC门禁卡公交卡"],
    network: ["Agora", "Alphabet", "AOL", "ATT", "Anexia", "AnTianKeJi", "BaiFenDian", "BuyMeACoffee", "CapitalOnline", "China", "ChinaSo", "Chinaz", "ChunYou", "Cisco", "CloudConvert", "Comodo", "CowTransfer", "DianCeWangKe", "DiLianWangLuo", "Direct", "Domob", "Download", "DtDNS", "DuyaoSS", "Dwion", "DynDNS", "Dynu", "FCBox", "GeeTest", "Getui", "GMOInternet", "HCaptcha", "HongKongPost", "Hpplay", "HWTV", "iTalkBB", "JiGuang", "LanZou", "LivePerson", "MaoCloud", "Mapbox", "MEGA", "NICru", "NoIP", "OpenCollective", "OpenSpeedTest", "OpenStreetMap", "OrganicMaps", "Pastebin", "Patreon", "PoloCloud", "PotatoChat", "QiAnXin", "QiNiuYun", "RuanMei", "SafePal", "ShareThis", "ShenMa", "Sogou", "Speedtest", "TendCloud", "TongCheng", "TrustAsia", "Trustwave", "UCloud", "Umeng", "UPYun", "URLShortener", "Vaptcha", "VRCDN", "WangXinKeJi", "WiFiMaster", "WISeKey", "XEdge", "XTom", "YunFanJiaSu", "ZDNS", "Zscaler", "百度云倍速", "百度云加速"],
    games: ["17173", "4399", "178", "Asobo", "BlueArchive", "Bohemia", "ChangYou", "EA", "Epic", "EscapeFromTarkov", "Gaijin", "Garena", "GGSel", "Gog", "HeroGame", "Johren", "Konami", "Lowiro", "Nexon", "NGA", "Origin", "Osu", "Peppy", "Purikonejp", "Seasun", "SNK", "StarWorld", "TakeTwo", "Taomee", "TapTap", "TianCity", "TrackerNetwork", "UBI", "WanMeiShiJie", "WanKaHuanJu", "Yokaverse", "YouMengChuangXiang", "标枪王者"],
    education: ["Brilliant", "BuBeiDanCi", "CUHK", "CityUHK", "CKJR", "Clarivate", "Dedao", "EduHK", "Embl", "HKBU", "HKU", "HKUST", "HKedcity", "HuJiang", "IEEE", "IHuman", "ImperialCollege", "KeChuang", "KooLearn", "MasterClass", "MIT", "NowCoder", "Pearson", "PolyU", "SCI", "Schoopia", "Shanbay", "ShiJiChaoXing", "SMTiaoJiaoShi", "TaylorFrancis", "UOLiv", "WikiCN", "WikiDot", "WikiHow", "Wikipedia", "Wikimedia", "XueErSi", "YuanFuDao", "YuKeTang", "ZuoYeBang", "来音智能陪练", "博商小麦", "快对答案", "笔神作文", "大渔大师课"],
    lifestyle: ["360", "Aerogard", "AirWick", "Akiko", "Beisen", "BeStore", "BitAuto", "BMW", "Bridgestone", "CalgonCarbon", "Canon", "CapitalOnline", "CasImages", "ChinaPost", "ChuangKeTie", "Clearasil", "Costco", "Coupang", "DaMai", "DangDang", "Deppon", "Dettol", "DingDaTech", "DingXiangYuan", "DJI", "DongCheDi", "Durex", "Ebuyer", "Enfa", "Everbright", "Farfetch", "Finish", "Flowwow", "FIBank", "Geely", "Gucci", "Haier", "HeMa", "HM", "HomeDepot", "JingDong", "JTExpress", "KingSmith", "KouDaiShiShang", "KuaiDi100", "LeJu", "Lianjia", "LouisVuitton", "LuckinCoffee", "Lysol", "Magnit", "Marketing", "McDonalds", "MeadJohnson", "MeiTuan", "Mini", "Miniso", "Mogujie", "MOMOShop", "Mortein", "MoveFree", "Mucinex", "MVideo", "Newegg", "Nexo", "Nike", "Nordstrom", "Nurofen", "OKX", "OP", "OTPBank", "PChomeTW", "PingAn", "QCC", "QiXin", "Rakuten", "RB", "REAGroup", "SFExpress", "Shopee", "SMZDM", "SouFang", "Starbucks", "STOExpress", "Strepsils", "SuNing", "SurugaYa", "Target", "TaiKang", "Technogym", "Tesla", "UnionPay", "Vancl", "Vanish", "Veet", "VipShop", "Walmart", "WholeFoods", "Whoosh", "Wish", "Woolite", "X5", "XianYu", "XieCheng", "YTOExpress", "YundaExpress", "ZhongGuoShiHua", "ZhuanZhuan", "ZhuBaJie", "Ziroom", "京东历史价格", "历史价格", "爱企查"],
  };
  const normalizedNames = new Map(Object.entries(namedSubjects).flatMap(([category, names]) =>
    names.map((name) => [name.toLowerCase().replace(/[\s_.-]+/g, ""), category])));
  for (const [category, names] of Object.entries({
    privacy: ["360", "AnTianKeJi", "QiAnXin", "Trustwave", "WISeKey", "Zscaler"],
    finance: ["8btc", "Nexo", "OKX", "OTPBank", "FIBank", "UnionPay"],
    media: ["CasImages", "OP", "Emojipedia", "ChuangKeTie", "FT"],
    network: ["CapitalOnline", "CNNIC", "DNSPod", "ChinaASN", "ChinaIPs", "ChinaBroadnet", "CDN77", "GlobalCDN", "PageCDN", "NTPService", "SB"],
    communication: ["TeamSpeak", "GoogleVoice", "PotatoChat", "Freenode"],
    lifestyle: ["PeakVisor", "GoogleEarth"],
    system: ["Canon", "AndroidDownload", "GooglePlay", "QNAP", "ZTE"],
    development: ["Polymer", "RuanMei", "XDA", "SegmentFault", "RubyChina"],
    productivity: ["WPS", "BuyMeACoffee", "OpenCollective", "Patreon"],
    games: ["TGBus", "BianFeng", "TianCity", "DuoWan"],
    ai: ["GlobalAI", "AppleIntelligence", "BingAI for Safari"],
  })) {
    for (const name of names) normalizedNames.set(name.toLowerCase().replace(/[\s_.-]+/g, ""), category);
  }
  // Match explicit subject/function words before known product names. A brand
  // match identifies its subject, never claims that its module unlocks anything.
  const groups = [
    ["translation", /双语|字幕|翻译|歌词翻译|DualSubs|Translate|Linguee|MOJi辞書/i],
    ["privacy", /去广告|广告拦截|屏蔽|Advertising|Privacy|Tracking|AdBlock|AdGuard|1blocker|NoAD|隐私|追踪|反劫持|Hijacking|密码管理|Password|Bitwarden|Antivirus|杀毒|安全软件/i],
    ["purify", /净化|精简|瘦身|去除扰人|移除推广|过滤.*(?:广告|推广)/i],
    ["ai", /OpenAI|Anthropic|ChatGPT|Claude|Gemini|Copilot|DeepSeek|DeepMind|HuggingFace|Perplexity|人工智能|智能助手|(?:^|[\s_-])(?:AI|Grok|Groq|Poe)(?:$|[\s_-])|AI绘画|AI换脸|AI头像|AI黑科技|AI编程/i],
    ["unlock", /解锁|会员|订阅权益|订阅回执|内购信息|永久\s*Pro|\bVIP\b/i],
    ["games", /游戏|电竞|Games?|Gaming|Steam|Xbox|PlayStation|Nintendo|Blizzard|暴雪|刺客教条|育碧|任天堂|音游|米哈游|英雄联盟|蔚蓝档案|公主连结|绝地求生|世界计划|Rockstar|Roblox|Supercell|HoYoverse|Garena|HumbleBundle|CurseForge|Mojang|Modrinth|Gog|情侣飞行棋|真心话大冒险/i],
    ["finance", /银行|金融|证券|交易所|理财|支付|汇款|汇率|加密货币|财务|钱包|记账|期权|借贷|DeFi|PayPal|Stripe|Mastercard|UnionPay|AliPay|\bVISA\b|\bWise\b|Currency|MoneyThings|Percento|钱迹|Binance|Coinbase|Coinone|Cryptocurrency|Bybit|Deribit|LocalBitcoins|IBKR|XueQiu|EastMoney/i],
    ["education", /教育|学习|课程|学术|文献|大学|学院|科学院|教材|词典|背单词|英语|国学|诗词|数学|语文|作业|题库|搜题|刷题|医考|解剖|真题|慧考|听课|辅导|在线课程|知识|Coursera|\bedX\b|Udemy|Udacity|KhanAcademy|Duolingo|Brilliant|Chegg|MasterClass|Scholar|Springer|Elsevier|ProQuest|ScienceDirect|SciHub|Zotero|WanFang|CNKI|Lingokids|Lingvist|MEMRISE|Mondly|Beelinguapp|Flowkey|Photomath|symbolab|\bpeak\b|儿哥点点|小小优趣|小伴龙|瓜瓜龙|汉堡儿童|一书一课|少年得到|精塾|CEO周课|站酷高高手|解螺旋|蓝基因/i],
    ["communication", /通讯|通信|聊天|社交|微博|邮箱|邮件|论坛|社区|视频会议|Telegram|WhatsApp|WeChat|Discord|Slack|Twitter|Facebook|Instagram|Snapchat|KakaoTalk|DingTalk|TeamSpeak|WebEx|VoIP|Zoom|Misskey|Discourse|Discuz|Mastodon|Reddit|LinkedIn|Quora|Nicegram|Spark Mail|ProtonMail|Tutanota|SpaceMail|MXRoute|Mailru|Soul/i],
    ["media", /媒体|影音|视频|影视|电影|剧|直播|音乐|流媒体|电台|电视|新闻|阅读|读书|书籍|小说|漫画|播客|出版|文库|电子书|壁纸|相机|摄影|相册|录音|剪辑|海报|图片|照片|看图|绘画|字幕|热歌|资讯|传媒|美联社|法新社|路透社|邮报|时报|日报|周刊|\bTV\b|\bNews\b|Netflix|YouTube|Spotify|Hulu|Disney|Twitch|TikTok|Music|Video|Bili|爱奇艺|哔哩|优酷|迅雷|56网|六间房|9to5|36氪|BBC|\bCNN\b|CCTV|ABCNews|AFP|Bloomberg|Bandcamp|Bangumi|Abema|Dailymotion|DAZN|Deezer|Emby|JOOX|KKBOX|KKTV|HBO|NHK|Niconico|Plex|Pandora|Qobuz|Radiko|SoundCloud|TIDAL|RTHK|Jwplayer|IMDB|TMDB|Getty|Imgur|Pixiv|Pinterest|ArtStation|Canva|Adobe|Photoshop|Lightroom|VSCO|Picsart|Polarr|Bazaart|Darkroom|Fimo|Oldroll|Molycam|Foodie|PhotoRoom|InShot|InVideo|Relens|Vivacut|Jibjab|Piccollage|Pixelcut|Proknockout|Background Eraser|Wink|Retake|VCUS|ToonMe|Faintv|APTV|audiomack|musixmatch|FoMz|Dofm|SODA|Streamable|Ximalaya|FanFou|Flickr|Flipboard|AnnasArchive|ArchiveOfOurOwn|LibGen/i],
    ["development", /开发|编程|代码|开源|软件仓库|镜像|云计算|云服务|托管|包管理|数据库|框架|数据科学|前端|容器|终端|脚本|抓包|cookie|token|BoxJS|ScriptHub|GitHub|GitLab|Gitee|GitBook|StackOverflow|Stackexchange|Docker|Python|JetBrains|Atlassian|ApiFox|ApiPost|Anaconda|AWS|Azure|DigitalOcean|Vultr|Heroku|Netlify|Vercel|MongoDB|Redis|Nginx|Kubernetes|Terraform|HashiCorp|Homebrew|NPM|Jquery|SourceForge|ReadTheDocs|Fastlane|SegmentFault|CSDN|JueJin|OSChina|Zeplin|Figma|Framer|Blender|Autodesk|Sentry|WIX|Wordpress|YCombinator/i],
    ["network", /网络|局域网|运营商|路由|测速|网速|域名|宽频|电信|联通|移动|组网|节点|代理|分流|订阅管理|搜索|网盘|云盘|云存储|文件托管|快传|推送|下载|加速|Sub.?Store|Tailscale|Cloudflare|Akamai|Fastly|Bootcss|Jsdelivr|Aliyun|Dropbox|\bMEGA\b|Google|Bing|Baidu|Duckduckgo|Qwant|Startpage|Yandex|Yahoo|Gandi|GoDaddy|Namecheap|Mozilla|Opera|Brave|Aloha|Hyperweb|PikPak|TeraBox|Dubox|PStorage|IPFS|LanZou|CTYun|BaiShanYun|WangSu|HurricaneElectric|SoftBank|Verizon|PCCW|HiNet|HKBN|(?:^|[\s_-])(?:Lan|DNS|CDN|VPN|IP|DoH|DDNS|STUN|NTP)(?:$|[\s_-])/i],
    ["system", /Apple|iCloud|Microsoft|Windows|Office|OneDrive|Android|系统|固件|驱动|证书|AppStore|App Store|TestFlight|iRingo|iOS|macOS|Ubuntu|Debian|Fedora|ArchLinux|OpenWrt|Linux|GrapheneOS|华为|小米|三星|联想|魅族|惠普|华硕|宏碁|罗技|索尼|海康威视|智能家居|字体|输入法|键盘|充电|电池|小组件|磁贴|桌面|widget|锁屏|时钟|布丁|电量|Usage|iconKiller|AppRaven|MeiZu|Vivo|OPPO|ASUS|Acer|Logitech|Intel|AMD|Nvidia|Qualcomm|Synology|QNAP|TrueNAS|Westerndigital|DigiCert|GlobalSign|LetsEncrypt|Comodo|Sectigo|Verisign/i],
    ["productivity", /效率|办公|笔记|便签|文档|扫描|PDF|清单|待办|任务|日记|手账|备忘|计算器|表格|简历|思维导图|白板|时间管理|专注|番茄|计划|时光序|倒数|目标|提醒|打卡|考勤|记工|Notion|Evernote|WPS|Documents|\bCraft\b|CUBOX|Notability|熊掌记|Flomo|Drafts|Day One|Agenda|Sorted|Planny|OneTodo|Todo|Meistertask|Trello|Teambition|Zoho|Collabora|WoLai|FlowUs|Xmind|白描|飞鱼计划|过期啦|如期|mindkit|小决定/i],
    ["lifestyle", /生活|天气|预报|油价|地图|定位|指南针|GPS|机票|航空|铁路|交通|出行|快递|物流|购物|零售|电商|银行|家居|服装|护肤|食品|汽车|租房|房产|房屋|健身|运动|健康|冥想|瑜伽|呼吸|睡眠|助眠|减脂|食谱|菜谱|烘焙|衣橱|查妆|婴儿|故事|日历|辟谣|热榜|人生|历史上的今天|节假日|物品指南|足迹|问真|八字|Keep|dailyyoga|myfitnesspal|myplate|WorkOut|FitnessView|Wake|Endel|Calm|Pillow|Bedtime|Lungy|Fabulous|Tangerine|Tenpercent|alarmy|Motivation|AccuWeather|QWeather|OpenWeather|Weather Fit|Windy|\bMoji\b|ColorfulClouds|Booking|Airbnb|Aviasales|DiDi|Uber|DiDi|GaoDe|XieCheng|MaFengWo|TongCheng|FeiZhu|Whoosh|12306|Adidas|Nike|Gucci|IKEA|MUJI|Walmart|Amazon|Alibaba|JingDong|Pinduoduo|Shopee|Shopify|eBay|Costco|Rakuten|Ozon|Wildberries|Taobao|VipShop|MeiTuan|Eleme|SMZDM|Dewu|Anjuke|Ziroom|51Job|LiePin|58TongCheng|AiQiCha|QCC|QiXin|Starbucks|McDonalds|Luckin|FamilyMart|HeMa|DingDong|SFExpress|CaiNiao|JTExpress|YTOExpress|YundaExpress|ZTOExpress|ChinaPost|Canon|Anker|Bestbuy|Newegg/i],
  ];

  function classify(input) {
    const explicit = typeof input.category === "string" ? input.category : "";
    if (sourceCategories.has(explicit)) {
      return { category: sourceCategories.get(explicit), source: "catalog", evidence: explicit };
    }
    const text = [input.name, input.chinese_name, input.description, ...(Array.isArray(input.tags) ? input.tags : [])]
      .filter((value) => typeof value === "string").join(" ");
    const explicitFunctions = [
      ["translation", /双语|字幕翻译|歌词翻译|翻译增强/i],
      ["privacy", /去广告|广告拦截|屏蔽广告|NoAD|AdBlock/i],
      ["purify", /净化|精简|瘦身|去除扰人|移除推广/i],
      ["unlock", /解锁|会员|订阅权益|订阅回执|内购信息|\bVIP\b/i],
    ];
    for (const [category, pattern] of explicitFunctions) {
      const match = text.match(pattern);
      if (match) return { category, source: "inferred", evidence: match[0] };
    }
    // Exact known subjects win over incidental substrings in a description
    // (e.g. TeamSpeak contains "peak", and WISeKey contains "Wise").
    const normalized = String(input.name || "").toLowerCase().replace(/[\s_.-]+/g, "");
    const subjectCategory = normalizedNames.get(normalized);
    if (subjectCategory) return { category: subjectCategory, source: "inferred", evidence: input.name };
    for (const [category, pattern] of groups) {
      const match = text.match(pattern);
      if (match) return { category, source: "inferred", evidence: match[0] };
    }
    return { category: "other", source: "unknown", evidence: "" };
  }

  function fallbackDescription(resource, locale = "zh-CN") {
    const en = locale === "en";
    const kind = resource.type === "widget" ? (en ? "widget" : "小组件") : (en ? "resource" : "资源");
    const hints = [
      [/去广告|AdBlock|NoAD|屏蔽广告/i, ["名称标注广告过滤用途", "Its name indicates ad filtering"]],
      [/双语|字幕|翻译|歌词/i, ["名称标注字幕或翻译用途", "Its name indicates subtitles or translation"]],
      [/解锁|会员|\bVIP\b/i, ["名称标注会员或解锁用途", "Its name indicates membership or unlocking features"]],
      [/测速|网速|检测/i, ["名称标注网络查询或检测用途", "Its name indicates network inspection or testing"]],
      [/磁贴|小组件/i, ["名称标注信息展示用途", "Its name indicates an information display"]],
    ];
    const hint = hints.find(([pattern]) => pattern.test(resource.name));
    if (hint) return en ? `${hint[1][1]}; read the original configuration for its exact behavior.` : `${hint[1][0]}；实际功能与适用版本请查阅原始配置。`;
    return en ? `${kind === "widget" ? "Widget" : "Resource"} for “${resource.name}”. The catalog provides no functional description; check the original configuration.`
      : `面向「${resource.name}」的${kind}。目录未提供功能说明，具体修改内容请查阅原始配置。`;
  }

  function enhance(resource, options = {}) {
    const classification = options.classification || classify(resource);
    const category = options.category || classification.category;
    const hasDescription = typeof resource.description === "string" && resource.description.trim() && !options.missingDescription;
    return {
      ...resource,
      category,
      ...(styles[category] || styles.other),
      ...(resource.type === "widget" ? { icon: "grid" } : {}),
      description: hasDescription ? resource.description : fallbackDescription(resource),
      descriptionSource: hasDescription ? "catalog" : "name",
      categorySource: options.categorySource || classification.source,
      categoryEvidence: options.categoryEvidence ?? classification.evidence,
      mitmKnown: options.mitmKnown ?? typeof resource.mitm === "boolean",
    };
  }

  function inspectContent(content) {
    if (typeof content !== "string" || !content.trim()) return null;
    const head = content.slice(0, 128 * 1024);
    const result = { description: "", author: "", parameters: [], parameterDescription: "", mitm: null };
    // Only explicit metadata declarations count. URL/path names never become authors.
    const directive = (keys) => head.match(new RegExp(`^\\s*#!(?:${keys})\\s*=\\s*(.+)$`, "im"))?.[1]?.trim() || "";
    const yamlScalar = (key) => {
      const match = head.match(new RegExp(`^${key}:[ \\t]*([^\\r\\n]+)$`, "im"));
      const value = match?.[1]?.trim() || "";
      if (/^[|>][+-]?$/.test(value)) {
        const block = head.slice(match.index + match[0].length).match(/^\r?\n((?:[ \t]+[^\n]*\n?|[ \t]*\r?\n)*)/)?.[1] || "";
        return block.trim().replace(/\r?\n[ \t]*/g, value.startsWith(">") ? " " : "\n").slice(0, 2000);
      }
      return value.replace(/^(["'])(.*)\1$/, "$2");
    };
    result.description = directive("desc|description") || yamlScalar("description");
    result.author = directive("author") || yamlScalar("author");
    const argumentsText = directive("arguments");
    result.parameterDescription = directive("arguments-desc|arguments-description");
    if (argumentsText) result.parameters.push(...argumentsText.split(",").map((item) => item.split(":")[0].trim()).filter(Boolean));
    const parameterBlocks = head.matchAll(/^(arguments|parameters|env|environment):[ \t]*(?:#.*)?\r?\n((?:[ \t]+[^\n]*\n?|[ \t]*\r?\n)*)/gim);
    for (const block of parameterBlocks) {
      const lines = block[2].split(/\r?\n/);
      const indents = lines.filter((line) => /^\s+[^\s#]/.test(line)).map((line) => line.match(/^\s*/)[0].length);
      const indent = Math.min(...indents);
      for (const line of lines) {
        const match = /^(\s+)([A-Za-z_][A-Za-z0-9_.-]*):/.exec(line);
        if (match && match[1].length === indent) result.parameters.push(match[2]);
        // Egern arguments can also be lists of explicitly named parameters.
        const named = /^\s*-\s*name:\s*["']?([A-Za-z_][A-Za-z0-9_.-]*)/.exec(line);
        if (named) result.parameters.push(named[1]);
      }
    }
    if (/^\s*\[MITM\]\s*$/im.test(head)) {
      const section = head.match(/^\s*\[MITM\]\s*\r?\n([\s\S]*?)(?=^\s*\[|$(?![\s\S]))/im)?.[1] || "";
      if (/^\s*(?:enable|enabled)\s*=\s*false\b/im.test(section)) result.mitm = false;
      else if (/^\s*(?:hostname\s*=\s*\S|(?:enable|enabled)\s*=\s*true\b)/im.test(section)) result.mitm = true;
    }
    const mitmYaml = head.match(/^mitm:\s*(?:\r?\n([\s\S]*?)(?=^[^\s#]|$(?![\s\S]))|([^\r\n]+))/im);
    if (mitmYaml) {
      const declaration = mitmYaml[1] || mitmYaml[2] || "";
      if (/^\s*(?:enabled|enable):\s*false\b/im.test(declaration) || /^false\b/i.test(declaration)) result.mitm = false;
      else if (/^\s*(?:hostnames?:|(?:enabled|enable):\s*true\b)/im.test(declaration) || /^true\b/i.test(declaration)) result.mitm = true;
    }
    result.parameters = [...new Set(result.parameters)].slice(0, 40);
    return result;
  }

  function detailRows(resource, content, locale = "zh-CN") {
    const en = locale === "en";
    const pick = (zh, english) => en ? english : zh;
    const parsed = inspectContent(content);
    const rows = [];
    if (parsed?.description) rows.push({ label: pick("功能（原文）", "Function (source)"), value: parsed.description });
    else rows.push({ label: pick("功能说明", "Function"), value: resource.descriptionSource === "name"
      ? fallbackDescription(resource, locale) : resource.description || pick("目录未提供功能说明", "No functional description provided by the catalog") });
    const categorySource = resource.categorySource || "curated";
    rows.push({ label: pick("分类依据", "Category basis"), value: categorySource === "catalog"
      ? pick(`上游分类：${resource.categoryEvidence || resource.category}`, `Source category: ${resource.categoryEvidence || resource.category}`)
      : categorySource === "inferred"
        ? pick(`按名称或说明中的「${resource.categoryEvidence}」推断，尚未人工核实`, `Inferred from “${resource.categoryEvidence}” in its name or description; not manually verified`)
        : categorySource === "unknown" ? pick("信息不足，暂归其他", "Insufficient information; left in Other") : pick("本站整理", "Site curated") });
    const maintainerOnly = resource.authorRole === "maintainer" && !parsed?.author;
    rows.push({ label: maintainerOnly ? pick("维护者", "Maintainer") : pick("作者", "Author"), value: parsed?.author
      ? `${parsed.author} · ${pick("原文声明", "source declaration")}`
      : resource.author ? `${resource.author} · ${maintainerOnly ? pick("目录仓库维护者；原始规则作者见来源", "catalog repository maintainer; original rule authors are credited in the source") : pick("目录署名", "catalog credit")}` : pick("上游目录未提供；请查原文署名", "Not provided by the catalog; check the original source") });
    if (resource.type !== "rule") {
      rows.push({ label: pick("参数", "Parameters"), value: parsed?.parameters.length
        ? parsed.parameters.join(", ") + pick("（原文声明，取值见配置说明）", " (source declarations; see setup instructions for values)") + (parsed.parameterDescription ? ` · ${parsed.parameterDescription}` : "")
        : parsed ? pick("已读正文未识别到参数声明；仍需核对作者说明", "No parameter declarations recognized in the loaded source; check the author's instructions")
          : pick("目录未提供参数；打开原始内容后提取声明", "Parameters not provided by the catalog; load the source to inspect declarations") });
    } else {
      rows.push({ label: pick("参数", "Parameters"), value: pick("规则集引用需指定客户端中已有的策略或出站名称", "Reference the rule set with an existing client policy or outbound name") });
    }
    const known = parsed?.mitm ?? (resource.mitmKnown ? resource.mitm : null);
    const origin = parsed?.mitm !== null && parsed?.mitm !== undefined ? pick("原文声明", "source declaration") : pick("目录声明", "catalog declaration");
    rows.push({ label: "MITM", value: known === true
      ? pick(`涉及 MITM（${origin}），证书与主机名以作者配置为准`, `Uses MITM (${origin}); follow the author's certificate and hostname settings`)
      : known === false ? pick(`声明未启用 MITM（${origin}）；其他依赖以作者说明为准`, `MITM is declared disabled (${origin}); check the author's instructions for other dependencies`)
        : resource.type === "rule"
          ? pick("规则集本身不配置 MITM；HTTP 匹配的要求请核对客户端主配置与规则类型", "The rule set does not configure MITM; check the client configuration and rule types for HTTP matching requirements")
          : pick("要求尚未确认；请核对原文，不能据此判断无需证书", "Requirement unconfirmed; inspect the source before deciding whether certificates are needed") });
    rows.push({ label: pick("目录来源", "Catalog source"), value: resource.sourceName || "MultiClientProxyCore" });
    return rows;
  }

  globalThis.ResourceMetadata = Object.freeze({ styles, classify, enhance, inspectContent, detailRows, fallbackDescription });
})();
