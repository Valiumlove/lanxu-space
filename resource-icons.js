/* Public brand favicons. Keep the domain allow-list local: resource metadata never
   becomes an arbitrary remote image URL. Unbranded tools retain their UI glyph. */

const RESOURCE_MODULE_BRANDS = `
pingmeapp.net|PingMe|PingMe
weread.qq.com|微信读书|微信阅读,微信读书,WeRead
smzdm.com|什么值得买|什么值得买
qimai.cn|企迈|企迈,QMAI
revenuecat.com|RevenueCat|Revenuecat
kagi.com|Kagi|Kagi
appraven.net|AppRaven|AppRaven
ilovepdf.com|iLovePDF|i Love PDF,iLovePDF
dualsubs.github.io|DualSubs|DualSubs
apple.com|Apple|,News+
mi.com|小米电视|AdvertisingMiTV
qishui.douyin.com|汽水音乐|汽水
ipinfo.io|IPinfo|IPinfo
ikuuu.org|iKuuu|iKuuu
lorealparis.com.cn|欧莱雅|欧莱雅
bobtranslate.com|Bob|Bob 系统翻译
okaapps.com|VidHub|VidHub
linearity.io|Linearity Curve|linearitcurve,Linearity
meetcarrot.com|CARROT Weather|Carrot
harness.io|Harness|Harness
getmoshi.app|Moshi|Moshi
lovekeyboard.com|Lovekey|Lovekey
`;

// Verified official app favicons, shipped locally to avoid placeholder icons.

const RESOURCE_LOCAL_BRAND_ICONS = Object.freeze({
  "10086.cn": "assets/icons/brand-10086-cn.png",
  "10101111.com": "assets/icons/brand-10101111-com.png",
  "120ask.com": "assets/icons/brand-120ask-com.png",
  "12306.cn": "assets/icons/brand-12306-cn.png",
  "133.cn": "assets/icons/brand-133-cn.jpg",
  "1391.com": "assets/icons/brand-1391-com.jpg",
  "163.com": "assets/icons/brand-163-com.png",
  "17kjs.com": "assets/icons/brand-17kjs-com.png",
  "18183.com": "assets/icons/brand-18183-com.png",
  "1905.com": "assets/icons/brand-1905-com.png",
  "21jingji.com": "assets/icons/brand-21jingji-com.png",
  "2345.com": "assets/icons/brand-2345-com.png",
  "2bulu.com": "assets/icons/brand-2bulu-com.png",
  "360.cn": "assets/icons/brand-360-cn.png",
  "365rili.com": "assets/icons/brand-365rili-com.png",
  "39.net": "assets/icons/brand-39-net.png",
  "3d4medical.com": "assets/icons/brand-3d4medical-com.png",
  "4gtv.tv": "assets/icons/brand-4gtv-tv.png",
  "51credit.com": "assets/icons/brand-51credit-com.png",
  "51wnl.com": "assets/icons/brand-51wnl-com.png",
  "52tt.com": "assets/icons/brand-52tt-com.png",
  "58.com": "assets/icons/brand-58-com.png",
  "5idream.net": "assets/icons/brand-5idream-net.png",
  "95598pay.com": "assets/icons/brand-95598pay-com.png",
  "acfun.cn": "assets/icons/brand-acfun-cn.png",
  "adguard.com": "assets/icons/brand-adguard-com.png",
  "adidas.com": "assets/icons/brand-adidas-com.png",
  "adobe.com": "assets/icons/brand-adobe-com.png",
  "aibank.com": "assets/icons/brand-aibank-com.png",
  "aihuishou.com": "assets/icons/brand-aihuishou-com.png",
  "aipai.com": "assets/icons/brand-aipai-com.png",
  "aiqiangua.com": "assets/icons/brand-aiqiangua-com.png",
  "airship.com": "assets/icons/brand-airship-com.png",
  "airstar.com": "assets/icons/brand-airstar-com.png",
  "aixcoder.com": "assets/icons/brand-aixcoder-com.png",
  "akamai.com": "assets/icons/brand-akamai-com.png",
  "alibaba.com": "assets/icons/brand-alibaba-com.png",
  "alipay.com": "assets/icons/alipay.png",
  "aliyun.com": "assets/icons/brand-aliyun-com.png",
  "amap.com": "assets/icons/brand-amap-com.png",
  "amazon.com": "assets/icons/brand-amazon-com.png",
  "anthropic.com": "assets/icons/brand-anthropic-com.png",
  "aomiapp.com": "assets/icons/brand-aomiapp-com.png",
  "apple.com": "assets/icons/apple.png",
  "appraven.net": "assets/icons/brand-appraven-net.jpg",
  "atlassian.com": "assets/icons/brand-atlassian-com.png",
  "autodesk.com": "assets/icons/brand-autodesk-com.png",
  "azure.microsoft.com": "assets/icons/brand-azure-microsoft-com.png",
  "babytree.com": "assets/icons/brand-babytree-com.png",
  "badmintoncn.com": "assets/icons/brand-badmintoncn-com.jpg",
  "baidu.com": "assets/icons/baidu.png",
  "baike.com": "assets/icons/brand-baike-com.png",
  "baixing.com": "assets/icons/brand-baixing-com.png",
  "bankofbeijing.com.cn": "assets/icons/brand-bankofbeijing-com-cn.png",
  "baomihua.com": "assets/icons/brand-baomihua-com.jpg",
  "bestbuy.com": "assets/icons/brand-bestbuy-com.png",
  "bevol.cn": "assets/icons/brand-bevol-cn.png",
  "bilibili.com": "assets/icons/bilibili.png",
  "binance.com": "assets/icons/brand-binance-com.png",
  "bing.com": "assets/icons/brand-bing-com.png",
  "bitqiu.com": "assets/icons/brand-bitqiu-com.png",
  "blued.com": "assets/icons/brand-blued-com.png",
  "bobtranslate.com": "assets/icons/brand-bobtranslate-com.png",
  "boohee.com": "assets/icons/brand-boohee-com.png",
  "brave.com": "assets/icons/brand-brave-com.png",
  "braze.com": "assets/icons/brand-braze-com.png",
  "bybutter.com": "assets/icons/brand-bybutter-com.png",
  "cad.everdrawing.com": "assets/icons/brand-cad-everdrawing-com.jpg",
  "cainiao.com": "assets/icons/brand-cainiao-com.png",
  "camera360.com": "assets/icons/brand-camera360-com.png",
  "camscanner.com": "assets/icons/brand-camscanner-com.png",
  "caocaokeji.cn": "assets/icons/brand-caocaokeji-cn.png",
  "carlsberg.asia": "assets/icons/brand-carlsberg-asia.png",
  "ccb.com": "assets/icons/brand-ccb-com.png",
  "cctv.com": "assets/icons/brand-cctv-com.png",
  "cdzghome.com": "assets/icons/brand-cdzghome-com.png",
  "cgws.com": "assets/icons/brand-cgws-com.png",
  "chelaile.net.cn": "assets/icons/brand-chelaile-net-cn.jpg",
  "chengdu.gov.cn": "assets/icons/brand-chengdu-gov-cn.png",
  "chinadaily.com.cn": "assets/icons/brand-chinadaily-com-cn.png",
  "chinahxzq.com.cn": "assets/icons/brand-chinahxzq-com-cn.png",
  "chinalife.com.cn": "assets/icons/brand-chinalife-com-cn.png",
  "chippercash.com": "assets/icons/brand-chippercash-com.png",
  "cloudflare.com": "assets/icons/cloudflare.png",
  "clubhouse.com": "assets/icons/brand-clubhouse-com.png",
  "cmbchina.com": "assets/icons/brand-cmbchina-com.png",
  "cnblogs.com": "assets/icons/brand-cnblogs-com.png",
  "cnmo.com": "assets/icons/brand-cnmo-com.png",
  "codeberg.org": "assets/icons/brand-codeberg-org.png",
  "coding.net": "assets/icons/brand-coding-net.png",
  "coolapk.com": "assets/icons/coolapk.png",
  "corel.com": "assets/icons/brand-corel-com.png",
  "costco.com": "assets/icons/brand-costco-com.png",
  "coupang.com": "assets/icons/brand-coupang-com.png",
  "cp.com.cn": "assets/icons/brand-cp-com-cn.jpg",
  "creditcard.ecitic.com": "assets/icons/brand-creditcard-ecitic-com.png",
  "csdn.net": "assets/icons/brand-csdn-net.png",
  "ctfile.com": "assets/icons/brand-ctfile-com.png",
  "ctrip.com": "assets/icons/brand-ctrip-com.png",
  "cursor.com": "assets/icons/brand-cursor-com.png",
  "dangdang.com": "assets/icons/brand-dangdang-com.png",
  "ddpai.com": "assets/icons/brand-ddpai-com.jpg",
  "deepseek.com": "assets/icons/brand-deepseek-com.png",
  "developer.mozilla.org": "assets/icons/brand-developer-mozilla-org.png",
  "dewu.com": "assets/icons/brand-dewu-com.png",
  "dian.so": "assets/icons/brand-dian-so.png",
  "dianping.com": "assets/icons/brand-dianping-com.png",
  "dianshihome.com": "assets/icons/brand-dianshihome-com.png",
  "didapinche.com": "assets/icons/brand-didapinche-com.jpg",
  "didi.com": "assets/icons/brand-didi-com.png",
  "dingdong.com": "assets/icons/brand-dingdong-com.png",
  "dingtalk.com": "assets/icons/brand-dingtalk-com.png",
  "discord.com": "assets/icons/brand-discord-com.png",
  "disneyplus.com": "assets/icons/brand-disneyplus-com.png",
  "dominos.com.cn": "assets/icons/brand-dominos-com-cn.png",
  "douban.com": "assets/icons/douban.png",
  "douyin.com": "assets/icons/douyin.png",
  "douyu.com": "assets/icons/brand-douyu-com.png",
  "dropbox.com": "assets/icons/brand-dropbox-com.png",
  "duckduckgo.com": "assets/icons/brand-duckduckgo-com.png",
  "dxy.com": "assets/icons/brand-dxy-com.png",
  "dzh.com.cn": "assets/icons/brand-dzh-com-cn.png",
  "earth.google.com": "assets/icons/brand-earth-google-com.png",
  "eastday.com": "assets/icons/brand-eastday-com.png",
  "ebay.com": "assets/icons/brand-ebay-com.png",
  "edaijia.cn": "assets/icons/brand-edaijia-cn.png",
  "ele.me": "assets/icons/brand-ele-me.png",
  "elong.com": "assets/icons/brand-elong-com.png",
  "enmonster.com": "assets/icons/brand-enmonster-com.png",
  "etao.com": "assets/icons/brand-etao-com.png",
  "etsy.com": "assets/icons/brand-etsy-com.png",
  "evernote.com": "assets/icons/brand-evernote-com.png",
  "ezviz.com": "assets/icons/brand-ezviz-com.png",
  "facebook.com": "assets/icons/brand-facebook-com.png",
  "fanli.com": "assets/icons/brand-fanli-com.png",
  "fanqienovel.com": "assets/icons/brand-fanqienovel-com.png",
  "fanyi.baidu.com": "assets/icons/brand-fanyi-baidu-com.png",
  "feishu.cn": "assets/icons/brand-feishu-cn.png",
  "fenqile.com": "assets/icons/brand-fenqile-com.png",
  "fetnet.net": "assets/icons/brand-fetnet-net.png",
  "figma.com": "assets/icons/brand-figma-com.png",
  "flowus.cn": "assets/icons/brand-flowus-cn.png",
  "flymodem.com.cn": "assets/icons/brand-flymodem-com-cn.png",
  "fosunhanig.com": "assets/icons/brand-fosunhanig-com.png",
  "gacmotor.com": "assets/icons/brand-gacmotor-com.png",
  "gcores.com": "assets/icons/brand-gcores-com.png",
  "gemini.google.com": "assets/icons/brand-gemini-google-com.png",
  "getmoshi.app": "assets/icons/brand-getmoshi-app.jpg",
  "gitbook.com": "assets/icons/brand-gitbook-com.png",
  "gitee.com": "assets/icons/brand-gitee-com.png",
  "github.com": "assets/icons/github.png",
  "gitlab.com": "assets/icons/brand-gitlab-com.png",
  "go.com": "assets/icons/brand-go-com.png",
  "gome.com.cn": "assets/icons/brand-gome-com-cn.png",
  "goofish.com": "assets/icons/brand-goofish-com.png",
  "google.com": "assets/icons/google.png",
  "gridsum.com": "assets/icons/brand-gridsum-com.png",
  "groq.com": "assets/icons/brand-groq-com.png",
  "gucci.com": "assets/icons/brand-gucci-com.png",
  "guiderank.org": "assets/icons/brand-guiderank-org.png",
  "gwdang.com": "assets/icons/brand-gwdang-com.png",
  "gz-data.com": "assets/icons/brand-gz-data-com.png",
  "hafoo.com": "assets/icons/brand-hafoo-com.png",
  "haixue.com": "assets/icons/brand-haixue-com.png",
  "harness.io": "assets/icons/brand-harness-io.png",
  "hexun.com": "assets/icons/brand-hexun-com.png",
  "hoyoverse.com": "assets/icons/brand-hoyoverse-com.png",
  "hstong.com": "assets/icons/brand-hstong-com.png",
  "huangguoai.com": "assets/icons/brand-huangguoai-com.png",
  "huanqiu.com": "assets/icons/brand-huanqiu-com.png",
  "huawei.com": "assets/icons/brand-huawei-com.png",
  "huggingface.co": "assets/icons/brand-huggingface-co.png",
  "huifu.com": "assets/icons/brand-huifu-com.png",
  "hupu.com": "assets/icons/brand-hupu-com.png",
  "huya.com": "assets/icons/brand-huya-com.png",
  "i3zh.com": "assets/icons/brand-i3zh-com.png",
  "i4.cn": "assets/icons/brand-i4-cn.png",
  "icbc.com.cn": "assets/icons/brand-icbc-com-cn.png",
  "icc.one": "assets/icons/brand-icc-one.png",
  "ifeng.com": "assets/icons/brand-ifeng-com.png",
  "ikea.com": "assets/icons/brand-ikea-com.png",
  "ikuuu.org": "assets/icons/brand-ikuuu-org.png",
  "ilovepdf.com": "assets/icons/brand-ilovepdf-com.png",
  "imdada.cn": "assets/icons/brand-imdada-cn.png",
  "imgur.com": "assets/icons/brand-imgur-com.png",
  "imlaidian.com": "assets/icons/brand-imlaidian-com.png",
  "inke.cn": "assets/icons/brand-inke-cn.png",
  "instagram.com": "assets/icons/brand-instagram-com.png",
  "iqilu.com": "assets/icons/brand-iqilu-com.png",
  "iqiyi.com": "assets/icons/iqiyi.png",
  "iwhalecloud.com": "assets/icons/brand-iwhalecloud-com.png",
  "iyingdi.com": "assets/icons/brand-iyingdi-com.png",
  "iyunmai.com": "assets/icons/brand-iyunmai-com.jpg",
  "izuiyou.com": "assets/icons/brand-izuiyou-com.png",
  "javhd.com": "assets/icons/brand-javhd-com.png",
  "jd.com": "assets/icons/jd.png",
  "jetbrains.com": "assets/icons/brand-jetbrains-com.png",
  "jiediankeji.com": "assets/icons/brand-jiediankeji-com.jpg",
  "jin10.com": "assets/icons/brand-jin10-com.png",
  "jiucaigongshe.com": "assets/icons/brand-jiucaigongshe-com.png",
  "jrj.com.cn": "assets/icons/brand-jrj-com-cn.jpg",
  "jsbchina.cn": "assets/icons/brand-jsbchina-cn.png",
  "juejin.cn": "assets/icons/brand-juejin-cn.png",
  "kagi.com": "assets/icons/brand-kagi-com.png",
  "kakaocorp.com": "assets/icons/brand-kakaocorp-com.png",
  "ke.com": "assets/icons/brand-ke-com.png",
  "kuaiduizuoye.com": "assets/icons/brand-kuaiduizuoye-com.png",
  "kuaishou.com": "assets/icons/brand-kuaishou-com.png",
  "kuaizip.com": "assets/icons/brand-kuaizip-com.png",
  "kugou.com": "assets/icons/brand-kugou-com.png",
  "kuwo.cn": "assets/icons/brand-kuwo-cn.png",
  "laifeng.com": "assets/icons/brand-laifeng-com.png",
  "lanzou.com": "assets/icons/brand-lanzou-com.png",
  "lbdj.com": "assets/icons/brand-lbdj-com.png",
  "le.com": "assets/icons/brand-le-com.png",
  "lechange.cn": "assets/icons/brand-lechange-cn.png",
  "lenovo.com": "assets/icons/brand-lenovo-com.png",
  "leoao.com": "assets/icons/brand-leoao-com.png",
  "line.me": "assets/icons/brand-line-me.png",
  "linearity.io": "assets/icons/brand-linearity-io.jpg",
  "linkedin.com": "assets/icons/brand-linkedin-com.png",
  "linux.do": "assets/icons/brand-linux-do.png",
  "lorealparis.com.cn": "assets/icons/brand-lorealparis-com-cn.png",
  "louisvuitton.com": "assets/icons/brand-louisvuitton-com.png",
  "luckincoffee.com": "assets/icons/brand-luckincoffee-com.png",
  "lucklyworld.com": "assets/icons/brand-lucklyworld-com.png",
  "mackeeper.com": "assets/icons/brand-mackeeper-com.png",
  "maijitv.com": "assets/icons/brand-maijitv-com.png",
  "maoyan.com": "assets/icons/brand-maoyan-com.png",
  "map.baidu.com": "assets/icons/baidu-map.png",
  "maps.google.com": "assets/icons/brand-maps-google-com.png",
  "max.com": "assets/icons/brand-max-com.png",
  "medium.com": "assets/icons/brand-medium-com.png",
  "meetcarrot.com": "assets/icons/brand-meetcarrot-com.png",
  "mega.io": "assets/icons/brand-mega-io.png",
  "meitu.com": "assets/icons/brand-meitu-com.png",
  "meituan.com": "assets/icons/meituan.png",
  "meruki.cn": "assets/icons/brand-meruki-cn.png",
  "mgtv.com": "assets/icons/brand-mgtv-com.png",
  "mi.com": "assets/icons/brand-mi-com.png",
  "microsoft.com": "assets/icons/brand-microsoft-com.png",
  "migu.cn": "assets/icons/brand-migu-cn.png",
  "missevan.com": "assets/icons/brand-missevan-com.jpg",
  "misskey.io": "assets/icons/brand-misskey-io.png",
  "mit.edu": "assets/icons/brand-mit-edu.png",
  "mogujie.com": "assets/icons/brand-mogujie-com.png",
  "momoshop.com.tw": "assets/icons/brand-momoshop-com-tw.png",
  "muji.com": "assets/icons/brand-muji-com.png",
  "music.163.com": "assets/icons/netease-music.png",
  "music.apple.com": "assets/icons/brand-music-apple-com.png",
  "music.migu.cn": "assets/icons/brand-music-migu-cn.png",
  "music.youtube.com": "assets/icons/brand-music-youtube-com.png",
  "myfriday.cn": "assets/icons/brand-myfriday-cn.png",
  "mygolbs.com": "assets/icons/brand-mygolbs-com.png",
  "naver.com": "assets/icons/brand-naver-com.png",
  "netflix.com": "assets/icons/netflix.png",
  "news.apple.com": "assets/icons/brand-news-apple-com.png",
  "nike.com": "assets/icons/brand-nike-com.png",
  "niu.com": "assets/icons/brand-niu-com.png",
  "nodeseek.com": "assets/icons/brand-nodeseek-com.png",
  "notion.so": "assets/icons/brand-notion-so.png",
  "oclean.com": "assets/icons/brand-oclean-com.png",
  "okaapps.com": "assets/icons/brand-okaapps-com.jpg",
  "onedrive.live.com": "assets/icons/brand-onedrive-live-com.png",
  "onewo.com": "assets/icons/brand-onewo-com.png",
  "openai.com": "assets/icons/openai.png",
  "opencat.app": "assets/icons/brand-opencat-app.png",
  "opera.com": "assets/icons/brand-opera-com.png",
  "oppo.com": "assets/icons/brand-oppo-com.png",
  "oschina.net": "assets/icons/brand-oschina-net.png",
  "outfit7.com": "assets/icons/brand-outfit7-com.png",
  "ozan.com": "assets/icons/brand-ozan-com.png",
  "ozon.ru": "assets/icons/brand-ozon-ru.png",
  "pan.baidu.com": "assets/icons/brand-pan-baidu-com.png",
  "panda.tv": "assets/icons/brand-panda-tv.png",
  "pantum.com": "assets/icons/brand-pantum-com.png",
  "pay.weixin.qq.com": "assets/icons/brand-pay-weixin-qq-com.png",
  "pchome.net": "assets/icons/brand-pchome-net.png",
  "perfectlingo.com": "assets/icons/brand-perfectlingo-com.png",
  "perplexity.ai": "assets/icons/brand-perplexity-ai.png",
  "photo.baidu.com": "assets/icons/brand-photo-baidu-com.png",
  "picwish.cn": "assets/icons/brand-picwish-cn.png",
  "pinduoduo.com": "assets/icons/brand-pinduoduo-com.png",
  "pingan.com": "assets/icons/brand-pingan-com.png",
  "pingmeapp.net": "assets/icons/brand-pingmeapp-net.png",
  "pinterest.com": "assets/icons/brand-pinterest-com.png",
  "pipix.com": "assets/icons/brand-pipix-com.png",
  "pocketuni.net": "assets/icons/brand-pocketuni-net.png",
  "podcasts.apple.com": "assets/icons/brand-podcasts-apple-com.png",
  "poe.com": "assets/icons/brand-poe-com.png",
  "primevideo.com": "assets/icons/brand-primevideo-com.png",
  "psy-1.com": "assets/icons/brand-psy-1-com.jpg",
  "ptt.cc": "assets/icons/brand-ptt-cc.jpg",
  "qbb6.com": "assets/icons/brand-qbb6-com.png",
  "qimao.com": "assets/icons/brand-qimao-com.png",
  "qingting.fm": "assets/icons/brand-qingting-fm.png",
  "qinlinkeji.com": "assets/icons/brand-qinlinkeji-com.png",
  "qishui.douyin.com": "assets/icons/brand-qishui-douyin-com.png",
  "qiumibao.com": "assets/icons/brand-qiumibao-com.png",
  "qmai.cn": "assets/icons/brand-qmai-cn.png",
  "qq.com": "assets/icons/qq.png",
  "quark.cn": "assets/icons/brand-quark-cn.png",
  "quora.com": "assets/icons/brand-quora-com.png",
  "rakuten.com": "assets/icons/brand-rakuten-com.png",
  "reddit.com": "assets/icons/brand-reddit-com.png",
  "revenuecat.com": "assets/icons/brand-revenuecat-com.png",
  "sdo.com": "assets/icons/brand-sdo-com.png",
  "seewo.com": "assets/icons/brand-seewo-com.png",
  "seeyouyima.com": "assets/icons/brand-seeyouyima-com.png",
  "shein.com": "assets/icons/brand-shein-com.png",
  "shihuo.cn": "assets/icons/brand-shihuo-cn.png",
  "shopify.com": "assets/icons/brand-shopify-com.png",
  "shouqianba.com": "assets/icons/brand-shouqianba-com.png",
  "shuzilm.cn": "assets/icons/brand-shuzilm-cn.png",
  "signal.org": "assets/icons/brand-signal-org.png",
  "sina.com.cn": "assets/icons/brand-sina-com-cn.png",
  "skyworth.com": "assets/icons/brand-skyworth-com.png",
  "slack.com": "assets/icons/brand-slack-com.png",
  "snapchat.com": "assets/icons/brand-snapchat-com.png",
  "sodalife.xyz": "assets/icons/brand-sodalife-xyz.png",
  "sogou.com": "assets/icons/brand-sogou-com.png",
  "sourceforge.net": "assets/icons/brand-sourceforge-net.png",
  "soutushenqi.com": "assets/icons/brand-soutushenqi-com.png",
  "sparke.cn": "assets/icons/brand-sparke-cn.png",
  "speedtest.net": "assets/icons/brand-speedtest-net.png",
  "spotify.com": "assets/icons/spotify.png",
  "sr.ht": "assets/icons/brand-sr-ht.png",
  "stackoverflow.com": "assets/icons/brand-stackoverflow-com.png",
  "starbucks.com": "assets/icons/brand-starbucks-com.png",
  "store.steampowered.com": "assets/icons/steam.png",
  "suanya.com": "assets/icons/brand-suanya-com.png",
  "suning.com": "assets/icons/brand-suning-com.png",
  "talkatone.com": "assets/icons/brand-talkatone-com.png",
  "tanwan.com": "assets/icons/brand-tanwan-com.png",
  "taobao.com": "assets/icons/taobao.png",
  "taolusm.com": "assets/icons/brand-taolusm-com.png",
  "target.com": "assets/icons/brand-target-com.png",
  "teambition.com": "assets/icons/brand-teambition-com.png",
  "telegram.org": "assets/icons/brand-telegram-org.png",
  "threads.net": "assets/icons/brand-threads-net.png",
  "tieba.baidu.com": "assets/icons/brand-tieba-baidu-com.png",
  "tiktok.com": "assets/icons/brand-tiktok-com.png",
  "tipsoon.com": "assets/icons/brand-tipsoon-com.png",
  "tongdun.cn": "assets/icons/brand-tongdun-cn.png",
  "touker.com": "assets/icons/brand-touker-com.png",
  "trae.ai": "assets/icons/brand-trae-ai.png",
  "trello.com": "assets/icons/brand-trello-com.png",
  "truthsocial.com": "assets/icons/brand-truthsocial-com.png",
  "tujia.com": "assets/icons/brand-tujia-com.png",
  "tumblr.com": "assets/icons/brand-tumblr-com.png",
  "tuniu.com": "assets/icons/brand-tuniu-com.png",
  "tv.apple.com": "assets/icons/brand-tv-apple-com.png",
  "tv.sohu.com": "assets/icons/brand-tv-sohu-com.png",
  "twitch.tv": "assets/icons/brand-twitch-tv.png",
  "twitter.com": "assets/icons/brand-twitter-com.png",
  "u51.com": "assets/icons/brand-u51-com.png",
  "ubisoft.com": "assets/icons/brand-ubisoft-com.png",
  "uc.cn": "assets/icons/brand-uc-cn.png",
  "udn.com": "assets/icons/brand-udn-com.png",
  "usmile.com": "assets/icons/brand-usmile-com.png",
  "v.qq.com": "assets/icons/tencent-video.png",
  "versa-ai.com": "assets/icons/brand-versa-ai-com.png",
  "vip.com": "assets/icons/brand-vip-com.png",
  "vistopia.com.cn": "assets/icons/brand-vistopia-com-cn.png",
  "vivo.com": "assets/icons/brand-vivo-com.png",
  "walmart.com": "assets/icons/brand-walmart-com.png",
  "weather.com.cn": "assets/icons/brand-weather-com-cn.png",
  "webex.com": "assets/icons/brand-webex-com.png",
  "weibo.com": "assets/icons/weibo.png",
  "weidian.com": "assets/icons/brand-weidian-com.png",
  "weixin.qq.com": "assets/icons/wechat.png",
  "weread.qq.com": "assets/icons/brand-weread-qq-com.ico",
  "weshineapp.com": "assets/icons/brand-weshineapp-com.png",
  "whatsapp.com": "assets/icons/brand-whatsapp-com.png",
  "wildberries.ru": "assets/icons/brand-wildberries-ru.png",
  "windsurf.com": "assets/icons/brand-windsurf-com.png",
  "wolai.com": "assets/icons/brand-wolai-com.png",
  "wps.cn": "assets/icons/wps.png",
  "wufazhuce.com": "assets/icons/brand-wufazhuce-com.png",
  "wuta-cam.com": "assets/icons/brand-wuta-cam-com.png",
  "x.ai": "assets/icons/brand-x-ai.png",
  "xcurrency.com": "assets/icons/brand-xcurrency-com.png",
  "xczim.com": "assets/icons/brand-xczim-com.png",
  "xhey.top": "assets/icons/brand-xhey-top.png",
  "xiaofubao.com": "assets/icons/brand-xiaofubao-com.jpg",
  "xiaohongshu.com": "assets/icons/xiaohongshu.png",
  "xiaomiyoupin.com": "assets/icons/brand-xiaomiyoupin-com.png",
  "xiaotucc.com": "assets/icons/brand-xiaotucc-com.png",
  "xiaoxiongmeishu.com": "assets/icons/brand-xiaoxiongmeishu-com.jpg",
  "xiaoyi.com": "assets/icons/brand-xiaoyi-com.png",
  "xiaoyuzhoufm.com": "assets/icons/xiaoyuzhou.png",
  "xiaozujian.com": "assets/icons/brand-xiaozujian-com.jpg",
  "ximalaya.com": "assets/icons/ximalaya.png",
  "xinmin.cn": "assets/icons/brand-xinmin-cn.png",
  "xinpianchang.com": "assets/icons/brand-xinpianchang-com.png",
  "xinyue.qq.com": "assets/icons/brand-xinyue-qq-com.png",
  "xoyo.com": "assets/icons/brand-xoyo-com.png",
  "xunlei.com": "assets/icons/brand-xunlei-com.png",
  "xunyou.com": "assets/icons/brand-xunyou-com.png",
  "xywy.com": "assets/icons/brand-xywy-com.png",
  "xyzq.com.cn": "assets/icons/brand-xyzq-com-cn.png",
  "y.qq.com": "assets/icons/brand-y-qq-com.png",
  "yahoo.com": "assets/icons/brand-yahoo-com.png",
  "yandex.com": "assets/icons/brand-yandex-com.png",
  "yinyuetai.com": "assets/icons/brand-yinyuetai-com.png",
  "ykccn.com": "assets/icons/brand-ykccn-com.png",
  "ylyk.com": "assets/icons/brand-ylyk-com.png",
  "ymm56.com": "assets/icons/brand-ymm56-com.png",
  "yonghuivip.com": "assets/icons/brand-yonghuivip-com.png",
  "youku.com": "assets/icons/youku.png",
  "youmi.net": "assets/icons/brand-youmi-net.png",
  "youmind.com": "assets/icons/brand-youmind-com.png",
  "youonbike.com": "assets/icons/brand-youonbike-com.png",
  "youshu.cc": "assets/icons/brand-youshu-cc.jpg",
  "youtube.com": "assets/icons/youtube.png",
  "ysepay.com": "assets/icons/brand-ysepay-com.png",
  "yunzhijia.com": "assets/icons/brand-yunzhijia-com.png",
  "yy.com": "assets/icons/brand-yy-com.png",
  "z-bank.com": "assets/icons/brand-z-bank-com.png",
  "zhihu.com": "assets/icons/zhihu.png",
  "zhinengxiyifang.cn": "assets/icons/brand-zhinengxiyifang-cn.png",
  "zhuanzhuan.com": "assets/icons/brand-zhuanzhuan-com.png",
  "zhumanggroup.com": "assets/icons/brand-zhumanggroup-com.png",
  "ziwipets.com": "assets/icons/brand-ziwipets-com.png",
  "zol.com.cn": "assets/icons/brand-zol-com-cn.png",
  "zoom.us": "assets/icons/brand-zoom-us.png",
  "dualsubs.github.io": "assets/icons/brand-dualsubs-github-io.png"
});

function normalizeResourceBrandText(value) {
  return String(value || "")
    .normalize("NFKC")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[\uFE0E\uFE0F]/g, "")
    .trim()
    .toLocaleLowerCase("en");
}

function buildResourceBrandAliases(text) {
  return text.trim()
  .split("\n")
  .flatMap((line) => {
    const [domain, label, aliases] = line.split("|");
    if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(domain) || !label || !aliases)
      return [];
    return aliases.split(",").flatMap((alias) => {
      const normalized = normalizeResourceBrandText(alias);
      return [...new Set([normalized, normalized.replace(/\s+/g, "")])].map((text) => {
      const escaped = text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const latin = /^[\x00-\x7f]+$/.test(text);
      return {
        domain,
        label,
        text,
        // ASCII names use word boundaries, so LINE never matches "online"
        // and QQ never matches an unrelated hostname or author identifier.
        pattern: latin
          ? new RegExp(`(^|[^a-z0-9])${escaped}(?=$|[^a-z]|[0-9])`, "i")
          : null,
      };
      });
    });
  })
  .filter((entry) => entry.text)
  .sort((first, second) => second.text.length - first.text.length);
}

let resourceBrandAliases = buildResourceBrandAliases(RESOURCE_MODULE_BRANDS);

// An exact canonical name wins over a longer incidental substring in a title.
let resourceBrandExactAliases = new Map();
function rebuildResourceBrandExactAliases() {
  resourceBrandExactAliases = new Map();
  for (const entry of resourceBrandAliases) {
    if (!resourceBrandExactAliases.has(entry.text)) resourceBrandExactAliases.set(entry.text, entry);
  }
}
rebuildResourceBrandExactAliases();

let RESOURCE_YFAMILY_ICONS = {};

// Lazy data (long-tail brand registry/catalog + yfamily native icons) arrives
// via resource-icons-extra.js after first paint and registers itself here;
// after registration, brand resolution matches the fully loaded data set.
function registerResourceBrandData({ registry = "", catalog = "", yfamilyIcons = null } = {}) {
  resourceBrandAliases = buildResourceBrandAliases(
    RESOURCE_MODULE_BRANDS + "\n" + registry + "\n" + catalog,
  );
  rebuildResourceBrandExactAliases();
  if (yfamilyIcons) RESOURCE_YFAMILY_ICONS = yfamilyIcons;
  resourceBrandCache.clear();
}

// Complete module titles are matched exactly. A module that mentions several apps
// keeps its utility symbol rather than inheriting an arbitrary app's logo.
const RESOURCE_MODULE_EXACT_BRANDS = new Map([["PingMe 签到整合版","pingmeapp.net","PingMe"],["iKuuu 每日签到","ikuuu.org","iKuuu"],["C. Anatomy","3d4medical.com","Complete Anatomy"],["捷停车去广告","jslife.com.cn","捷停车"],["🍿️ DualSubs: 🔣 Universal","dualsubs.github.io","DualSubs"],["海角视频解锁VIP","haijiao.com","海角视频"],["套路SM VIP解锁","taolusm.com","套路SM"],["天府银行小程序","tf.cn","天府银行"],["黄果短剧去广告","huangguoai.com","黄果短剧"],["捷停车签到","jslife.com.cn","捷停车"],["看理想VIP解锁","vistopia.com.cn","看理想"],["HiFini签到","hifini.com","HiFini"],["微付金币","pay.weixin.qq.com","微信支付"],["万达智慧商业","wandawic.com","万达智慧商业"],["晓晓优选","xiaoxiaoyouxuan.com","晓晓优选"],[" Response Geo Services to 🇨🇳CN","apple.com","Apple"],[" Response Geo Services to 🇦🇺AU","apple.com","Apple"],[" Response Geo Services to 🇬🇧UK","apple.com","Apple"],[" Response Geo Services to 🇯🇵JP","apple.com","Apple"],[" Response Geo Services to 🇭🇰HK","apple.com","Apple"],[" Response Geo Services to 🇹🇼TW","apple.com","Apple"],[" Modify Location Services to 🇺🇳I18N","apple.com","Apple"],[" Modify Location Services to 🇺🇳I18N","apple.com","Apple"],[" Redirect Geo Services to 🇺🇸US","apple.com","Apple"],[" Response Geo Services to 🇺🇸US","apple.com","Apple"],["🍿️ DualSubs: 🎦 Streaming Media 🔓","dualsubs.github.io","DualSubs"],["🍿️ DualSubs: 🎦 Streaming Media","dualsubs.github.io","DualSubs"],["🍿️ DualSubs: 🎦 Universal 🔓","dualsubs.github.io","DualSubs"],["牛津高阶词典第十版","cp.com.cn","牛津高阶词典"],["宁聚","nbtv.cn","宁聚"],["Outfit7（会说话的汤姆猫）","outfit7.com","Outfit7"],["牛听听","benewtech.cn","牛听听"],["ONE","wufazhuce.com","ONE"],["皮皮虾","pipix.com","皮皮虾"],["ofo共享单车","ofo.com","ofo共享单车"],["马达出行","17u.cn","马达出行"],["全球购骑士卡","black-unique.com","全球购骑士卡"],["皮皮搞笑","pipigx.com","皮皮搞笑"],["票星球","piaoxingqiu.com","票星球"],["妈妈网","mama.cn","妈妈网"],["票根","txffp.com","票根"],["PeanutWiFi","wifi8.com","PeanutWiFi"],["美味不用等","mwee.cn","美味不用等"],["妈妈网孕育","mama.cn","妈妈网"],["埋堆堆","mddcloud.com.cn","埋堆堆"],["马卡龙玩图","versa-ai.com","马卡龙玩图"],["猫眼","maoyan.com","猫眼"],["猫耳FM","missevan.com","猫耳FM"],["每日优鲜","missfresh.cn","每日优鲜"],["MacKeeper","mackeeper.com","MacKeeper"],["美丽修行","bevol.cn","美丽修行"],["全民生活","cmbc.com.cn","全民生活"],["美柚","seeyouyima.com","美柚"],["蘑菇租房","mgzf.com","蘑菇租房"],["莱充","laichon.com","莱充"],["猫扑 (Mop)","mop.com","猫扑"],["来疯","laifeng.com","来疯"],["奈菲影视","nfmovies.com","奈菲影视"],["快懂百科","baike.com","快懂百科"],["LING Club-原菱菱邦","00bang.cn","LING Club"],["来电","imlaidian.com","来电"],["两步路","2bulu.com","两步路"],["拦截100","hyhuo.com","拦截100"],["快速问医生","120ask.com","快速问医生"],["蓝基因","lanjiyin.com.cn","蓝基因"],["拉卡拉","lakala.com","拉卡拉"],["乐橙","lechange.cn","乐橙"],["乐堡潮玩馆小程序","carlsberg.asia","乐堡潮玩馆"],["MIX","camera360.com","MIX"],["鲁班到家用户版","lbdj.com","鲁班到家"],["懒投资","lantouzi.com","懒投资"],["旅途随身听","1314zhilv.com","旅途随身听"],["LocSim","aa-ab.com","LocSim"],["i3","i3zh.com","i3"],["Lycos","lycos.com","Lycos"],["旅法师营地","iyingdi.com","旅法师营地"],["linxi","internetofcity.cn","linxi"],["江苏银行","jsbchina.cn","江苏银行"],["街电","jiediankeji.com","街电"],["简讯","tipsoon.com","简讯"],["金融界","jrj.com.cn","金融界"],["巨潮资讯","cninfo.com.cn","巨潮资讯"],["吉林银行","jlbank.com.cn","吉林银行"],["金立 (Gionee)","gionee.com","金立"],["机核网","gcores.com","机核网"],["加油广东","gdoil.cn","加油广东"],["极简汇率","xcurrency.com","极简汇率"],["金十数据","jin10.com","金十数据"],["看理想","vistopia.com.cn","看理想"],["韭菜公社","jiucaigongshe.com","韭菜公社"],["口袋校园","pocketuni.net","口袋校园"],["嗨学","haixue.com","嗨学"],["快压zip","kuaizip.com","快压"],["海马爸比","simshine.cn","海马爸比"],["今日水印相机","xhey.top","今日水印相机"],["看天下","vistastory.com","看天下"],["好奇心日报","qdaily.com","好奇心日报"],["韩剧TV","hanju.koudaibaobao.com","韩剧TV"],["海豚优惠","townmalls.cn","海豚优惠"],["杭州公交","ibuscloud.com","杭州公交"],["横店电影小程序","hengdianfilm.com","横店电影"],["杭州市民","96225.com","杭州市民"],["好好住","haohaozhu.cn","好好住"],["合利宝展业通","helipay.com","合利宝展业通"],["和讯网","hexun.com","和讯网"],["好型体重秤","fitdays.cn","好型体重秤"],["红版报","flipchina.cn","红版报"],["华盛通","hstong.com","华盛通"],["花小猪","hongyibo.com.cn","花小猪"],["黄油相机","bybutter.com","黄油相机"],["火猫","huomao.com","火猫"],["汇付天下","huifu.com","汇付天下"],["华宝智投","touker.com","华宝智投"],["华彩生活","hxb.com.cn","华彩生活"],["广汽传祺","gacmotor.com","广汽传祺"],["花生地铁","wifi8.com","花生地铁"],["购物党","gwdang.com","购物党"],["高铁管家","133.cn","高铁管家"],["工时记录","tuitiger.com","工时记录"],["福享太平","cntaiping.com","福享太平"],["盖得排行","guiderank.org","盖得排行"],["国双 (Gridsum)","gridsum.com","国双"],["Go.com","go.com","Go.com"],["公考雷达","gongkaoleida.com","公考雷达"],["国美电器","gome.com.cn","国美"],["赶集网","ganji.com","赶集网"],["挂号网（微医）","guahao.com","微医"],["怪兽充电","enmonster.com","怪兽充电"],["勾正数据（GozenData）","gz-data.com","勾正数据"],["冠寓","guanyu.longfor.com","冠寓"],["故宫博物馆小程序","dpm.org.cn","故宫博物馆"],["环球网","huanqiu.com","环球网"],["电E宝","95598pay.com","电E宝"],["广州农商银行","grcbank.com","广州农商银行"],["国家医保服务平台","nhsa.gov.cn","国家医保服务平台"],["盯盯拍","ddpai.com","盯盯拍"],["哈富证券","hafoo.com","哈富证券"],["低端影视","ddrk.me","低端影视"],["动卡空间","creditcard.ecitic.com","动卡空间"],["国泰君安","gtja.com","国泰君安"],["电视家","dianshihome.com","电视家"],["Dr.Peng","drpeng.com.cn","Dr.Peng"],["东方网","eastday.com","东方网"],["飞猫管家","flymodem.com.cn","飞猫管家"],["丁香医生","dxy.com","丁香医生"],["掌上京彩","bankofbeijing.com.cn","掌上京彩"],["e充电","echargenet.com","e充电"],["分期乐","fenqile.com","分期乐"],["电脑之家","pchome.net","电脑之家"],["奔图","pantum.com","奔图"],["e代驾","edaijia.cn","e代驾"],["返利网","fanli.com","返利网"],["财经杂志","caijing.com.cn","财经杂志"],["车来了","chelaile.net.cn","车来了"],["曹操专车","caocaokeji.cn","曹操出行"],["bshare","bshare.cn","bshare"],["超级课程表","myfriday.cn","超级课程表"],["潮玩宇宙","lucklyworld.com","潮玩宇宙"],["刺猬猫阅读","hbooker.com","刺猬猫"],["长城炼金术","cgws.com","长城炼金术"],["到梦空间","5idream.net","到梦空间"],["天府手机银行","tf.cn","天府银行"],["达达骑士版","imdada.cn","达达骑士"],["创维","skyworth.com","创维"],["天府市民云","chengdu.gov.cn","天府市民云"],["团油","tuanyou.com","团油"],["天山云TV","tsytv.com.cn","天山云TV"],["嘀嗒出行","didapinche.com","嘀嗒出行"],["天府通","cdtft.cn","天府通"],["大智慧","dzh.com.cn","大智慧"],["天星金融","airstar.com","天星金融"],["推栏","xoyo.com","推栏"],["Top Widgets","xiaozujian.com","Top Widgets"],["盛趣游戏","sdo.com","盛趣游戏"],["途家民宿","tujia.com","途家"],["途牛","tuniu.com","途牛"],["搜电充电","zhumanggroup.com","搜电充电"],["首汽约车","01zhuanche.com","首汽约车"],["苏打校园APP","sodalife.xyz","苏打校园"],["识货","shihuo.cn","识货"],["省省回头车","ymm56.com","省省回头车"],["深圳通","shenzhentong.com","深圳通"],["台铃智能","tailgdd.com","台铃智能"],["数盟 (Shuzilm)","shuzilm.cn","数盟"],["四季線上影視","4gtv.tv","四季線上"],["收钱吧","shouqianba.com","收钱吧"],["苏周到","suzhou.gov.cn","苏周到"],["TT语音","52tt.com","TT语音"],["Talkatone","talkatone.com","Talkatone"],["球迷报","qiumibao.com","球迷报"],["Tanwan (贪玩)","tanwan.com","贪玩"],["日淘任意门","meruki.cn","日淘任意门"],["企迈 - QMAI(包含: 挪瓦咖啡、林里柠檬茶、霸王茶姬、陈香贵)","qmai.cn","企迈"],["三联中读","lifeweek.com.cn","三联中读"],["淘票票","taopiaopiao.com","淘票票"],["齐鲁网","iqilu.com","齐鲁网"],["亲宝宝","qbb6.com","亲宝宝"],["闪萌","weshineapp.com","闪萌"],["日产智联","dongfeng-nissan.com.cn","日产智联"],["日日煮","daydaycook.com.cn","日日煮"],["世纪佳缘","jiayuan.com","世纪佳缘"],["手机中国","cnmo.com","手机中国"],["宝宝树","babytree.com","宝宝树"],["闪动校园","huachenjie.com","闪动校园"],["半月谈","banyuetan.org","半月谈"],["澳觅","aomiapp.com","澳觅"],["神舟汽车","10101111.com","神州专车"],["爱卡汽车网","xcar.com.cn","爱卡汽车"],["北京银行","bankofbeijing.com.cn","北京银行"],["爆米花","baomihua.com","爆米花"],["宝宝树孕育","babytree.com","宝宝树"],["百姓网","baixing.com","百姓网"],["贝太厨房","beitaichufang.com","贝太厨房"],["贝壳找房","ke.com","贝壳找房"],["北京首汽","shouqiev.com","北京首汽"],["百信银行","aibank.com","百信银行"],["波点音乐","kuwo.cn","波点音乐"],["比特球云盘","bitqiu.com","比特球云盘"],["币世界","bishijie.com","币世界"],["薄荷健康","boohee.com","薄荷健康"],["18183游戏网","18183.com","18183"],["Braze","braze.com","Braze"],["安吉星","onstar.com.cn","安吉星"],["乐刻","leoao.com","乐刻"],["39健康网","39.net","39健康网"],["21经济网","21jingji.com","21经济网"],["2345天气王","tianqi.2345.com","2345天气王"],["2345网址导航","2345.com","2345网址导航"],["500","500.com","500"],["51CTO学堂","51cto.com","51CTO学堂"],["爱拍","aipai.com","爱拍"],["365日历","365rili.com","365日历"],["51信用卡管家","u51.com","51信用卡"],["智行APP","suanya.com","智行"],["爱回收","aihuishou.com","爱回收"],["58汽车","58che.com","58汽车"],["爱牵挂care","aiqiangua.com","爱牵挂"],["爱桐乡","txcmapp.com","爱桐乡"],["爱思助手","i4.cn","爱思助手"],["中华万年历","51wnl.com","中华万年历"],["爱阅书香","icc.one","爱阅书香"],["众邦银行","z-bank.com","众邦银行"],["安徽掌上10000","ahzs10000.com","安徽掌上10000"],["追书神器","zhuishushenqi.com","追书神器"],["中油优途","95504.net","中油优途"],["中油好客e站小程序","95504.net","中油好客e站"],["中羽在线","badmintoncn.com","中羽在线"],["云麦","iyunmai.com","云麦"],["中关村","zol.com.cn","中关村在线"],["住这儿","onewo.com","住这儿"],["云快充","ykccn.com","云快充"],["最右","izuiyou.com","最右"],["云之家","yunzhijia.com","云之家"],["中国人保","picc.com","中国人保"],["招商证券","cmschina.com","招商证券"],["中华网","china.com","中华网"],["中国人寿","chinalife.com.cn","中国人寿"],["涨乐财富通","htsc.com.cn","涨乐财富通"],["中国日报","chinadaily.com.cn","中国日报"],["掌上公交","mygolbs.com","掌上公交"],["中国天气网小程序","weather.com.cn","中国天气网"],["正气助手","zhengqi100.com","正气助手"],["招财猫直聘","58.com","招财猫直聘"],["浙里办","zjzwfw.gov.cn","浙里办"],["郑好办","zhengzhou.gov.cn","郑好办"],["指点天下","zhidiantianxia.cn","指点天下"],["职工普惠","cdzghome.com","职工普惠"],["一号店","yhd.com","一号店"],["映客直播","inke.cn","映客"],["游久网","uuu9.com","游久网"],["一淘","etao.com","一淘"],["曜影医疗","suh.cn","曜影医疗"],["一起考教师","17kjs.com","一起考教师"],["易捷加油","sinopecsales.com","易捷加油"],["悠视网","uusee.com","悠视网"],["一刻相册","photo.baidu.com","一刻相册"],["医考帮","yikaobang.com.cn","医考帮"],["易校园","xiaofubao.com","易校园"],["翼支付","bestpay.com.cn","翼支付"],["盈宝证券","winbull8.com","盈宝证券"],["一点资讯","yidianzixun.com","一点资讯"],["音悦Tai","yinyuetai.com","音悦Tai"],["易查","yicha.cn","易查"],["银盛小Y管家","ysepay.com","银盛小Y管家"],["银盛通","ysepay.com","银盛通"],["永辉","yonghuivip.com","永辉"],["盈立智投","yxzq.com","盈立智投"],["悠洗APP","ulife.group","悠洗"],["友邻优课","ylyk.com","友邻优课"],["永安行","youonbike.com","永安行"],["有米","youmi.net","有米"],["优书","youshu.cc","优书"],["育学园","yuxueyuan.cn","育学园"],["云宝宝大数据","cloudbae.cn","云宝宝大数据"],["元聚网络（漫画岛，追书神器，甜瓜小说）","1391.com","元聚网络"],["晓晓优选","xiaoxiaoyouxuan.com","晓晓优选"],["小熊拦截","zeekstudio.com","小熊拦截"],["悠易互通","yoyi.com.cn","悠易互通"],["新片场","xinpianchang.com","新片场"],["小熊艺术","xiaoxiongmeishu.com","小熊艺术"],["小艺","xiaoyi.com","小艺"],["兴业证券","xyzq.com.cn","兴业证券"],["心悦俱乐部","xinyue.qq.com","心悦俱乐部"],["星火英语","sparke.cn","星火英语"],["星财富","fosunhanig.com","星财富"],["亚朵开屏","yaduo.com","亚朵"],["新民网","xinmin.cn","新民网"],["萤石","ezviz.com","萤石"],["亚信科技","asiainfo.com","亚信科技"],["熊猫直播","panda.tv","熊猫直播"],["友邦","aia.com.cn","友邦"],["寻医问药","xywy.com","寻医问药"],["艺龙旅行网","elong.com","艺龙"],["艺龙","elong.com","艺龙"],["米读","midukanshu.com","米读"],["悟空遥控器","wukongtv.com","悟空遥控器"],["无他相机","wuta-cam.com","无他相机"],["我爱卡社区管家","51credit.com","我爱卡"],["迅游加速器","xunyou.com","迅游加速器"],["小蚕霸王餐","xiaocantech.com","小蚕霸王餐"],["西窗烛","xczim.com","西窗烛"],["星途 starway","chinahxzq.com.cn","星途"],["下厨房","xiachufang.com","下厨房"],["小芒","mgtv.com","小芒"],["小白学习打印机","xbxxhz.com","小白学习打印机"],["小Biu智家","suning.com","小Biu智家"],["希沃白板5","seewo.com","希沃白板"],["小牛","niu.com","小牛"],["小电充电","dian.so","小电充电"],["小利生活","helipay.com","小利生活"],["小桔科技","xiaojukeji.com","小桔科技"],["小佩宠物","petkit.cn","小佩宠物"],["小睡眠","psy-1.com","小睡眠"],["小兔充充","xiaotucc.com","小兔充充"],["笑容加","usmile.com","笑容加"],["万词王","perfectlingo.com","万词王"],["U净","zhinengxiyifang.cn","U净"],["小象超市","meituan.com","小象超市"],["Urban Airship","airship.com","Urban Airship"],["Vista看天下","vistastory.com","Vista看天下"],["Whale Cloud (鲸云)","iwhalecloud.com","Whale Cloud"],["蜗牛睡眠","snailsleep.net","蜗牛睡眠"],["微店","weidian.com","微店"],["本来生活","benlailife.com","本来生活"],["udn news","udn.com","udn news"],["万达电影","wandafilm.com","万达电影"],["豌豆荚","wandoujia.com","豌豆荚"],["Waps（无线广告交易中心）","wapx.cn","Waps"],["JAVHD解锁VIP","javhd.com","JAVHD"],["同盾","tongdun.cn","同盾"],["Ozan 取得 UUID","ozan.com","Ozan"],["Chipper 取得入金地址","chippercash.com","Chipper"],["遠傳心生活取得 token","fetnet.net","遠傳心生活"],["PTT 跳過年齡驗證","ptt.cc","PTT"],["Ozan 偽造 UUID","ozan.com","Ozan"],["遠傳心生活自動簽到","fetnet.net","遠傳心生活"],["FutaDNS (futa.gg)","futa.gg","FutaDNS"],["Momo 每日簽到","momoshop.com.tw","Momo"],["预览 QX 资源","quantumult.app","Quantumult X"],["搜图神器","soutushenqi.com","搜图神器"],["波点音乐","kuwo.cn","波点音乐"],["i Love PDF","ilovepdf.com","iLovePDF"],["Block Qinlin AD","qinlinkeji.com","Block Qinlin AD"],["v2free机场签到cookie获取 @zqzess","v2free.top","v2free"],["Safari Kagi 搜尋","kagi.com","Kagi"],["OpenCat 自訂模型","opencat.app","OpenCat"],["FutaDNS 檢查面板","futa.gg","FutaDNS"],["波点音乐","kuwo.cn","波点音乐"],["极简汇率解锁","xcurrency.com","极简汇率"],["佐糖","picwish.cn","佐糖"],["oclean","oclean.com","Oclean"],["dlm","dominos.com.cn","达美乐"],["Carrot解锁订阅","meetcarrot.com","CARROT Weather"],["CAD快速看图","cad.everdrawing.com","CAD快速看图"],["Revenuecat","revenuecat.com","RevenueCat"],["麦咭TV","maijitv.com","麦咭TV"],["AppRaven 邀请助手","appraven.net","AppRaven"],["JAVHD解锁VIP","javhd.com","JAVHD"],["Harness Enhance","harness.io","Harness"],["linearitcurve","linearity.io","Linearity Curve"],["蓝基因医学","lanjiyin.com.cn","蓝基因"],["快对答案","kuaiduizuoye.com","快对"],["v2free机场签到 @zqzess","v2free.top","v2free"],["Moshi","getmoshi.app","Moshi"],["Lovekey键盘","lovekeyboard.com","Lovekey"],["卫岗天天订签到","4008618618.com","卫岗天天订"],["莱充充电签到","laichon.com","莱充"],["Bob 系统翻译","bobtranslate.com","Bob"],["欧莱雅会员俱乐部签到","lorealparis.com.cn","欧莱雅"],["ziwi签到","ziwipets.com","ZIWI"],["活力伊利签到","yili.com","伊利"],["VidHub替换user-agent","okaapps.com","VidHub"]]
  .map(([name, domain, label]) => [normalizeResourceBrandText(name), {domain, label}]));

const resourceBrandCache = new Map();

/** Resolve an app's brand; null means the existing semantic glyph is correct. */
function getResourceBrand(resource) {
  if (!resource || typeof resource !== "object") return null;
  const yfamilyStem = resource.type === "module" && resource.sourceUrl?.match(
    /^https:\/\/yfamilys\.com\/(?:module|rewrite|stoverride)\/([^/?#]+)\.(?:module|sgmodule|conf|stoverride)$/i,
  )?.[1].toLowerCase();
  const nativeIcon = yfamilyStem && RESOURCE_YFAMILY_ICONS[yfamilyStem];
  if (nativeIcon) return { src: nativeIcon[0], label: nativeIcon[1], fallbackSrc: null };
  const name = normalizeResourceBrandText(resource.name);
  const identity = normalizeResourceBrandText(resource.upstreamName);
  const cacheKey = `${resource.type || ""}\n${identity}\n${name}`;
  if (resourceBrandCache.has(cacheKey)) return resourceBrandCache.get(cacheKey);

  // A rule's canonical name is authoritative. Avoid authors and descriptions:
  // generic modules often mention several apps only as usage examples.
  const candidates = [...new Set([identity, name, identity.replace(/\s+/g, ""), name.replace(/\s+/g, "")])].filter(Boolean);
  const exact = candidates.map((candidate) => resourceBrandExactAliases.get(candidate)).find(Boolean);
  const moduleIdentity = resource.type === "module" ? RESOURCE_MODULE_EXACT_BRANDS.get(name) : null;
  const match = moduleIdentity || exact || resourceBrandAliases.find((entry) =>
    candidates.some((candidate) =>
      ["mini", "code", "fonts"].includes(entry.text)
        ? candidate === entry.text
        : entry.pattern ? entry.pattern.test(candidate) : candidate.includes(entry.text),
    ),
  );
  const result = match
    ? Object.freeze({
        domain: match.domain,
        src: RESOURCE_LOCAL_BRAND_ICONS[match.domain] || `https://www.google.com/s2/favicons?domain=${encodeURIComponent(match.domain)}&sz=128`,
        fallbackSrc: RESOURCE_LOCAL_BRAND_ICONS[match.domain]
          ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(match.domain)}&sz=128`
          : null,
        label: match.label,
      })
    : null;
  resourceBrandCache.set(cacheKey, result);
  return result;
}

/** Generic rules and utility modules use a symbol for what they actually do. */
function getResourceGlyph(resource) {
  const name = normalizeResourceBrandText(resource?.name);
  const identity = normalizeResourceBrandText(resource?.upstreamName);
  const text = name + " " + identity;
  const genericRules = {
    acg: "box", anime: "play-circle", asianmedia: "play-circle",
    cas: "shield", china: "globe", chinaasn: "globe", chinaips: "globe",
    chinagame: "box", chinaiptv: "play-circle", chinamedia: "play-circle",
    communication: "message", connectivitycheck: "globe", container: "terminal",
    cryptocurrency: "currency", ddns: "globe", developer: "terminal", direct: "network",
    dns: "globe", doh: "globe", download: "download", ecommerce: "box", game: "box",
    gamedownload: "download", global: "globe", globalai: "sparkles", globalcdn: "network",
    globalcloud: "network", globalgame: "box", globaliptv: "play-circle", globalmedia: "play-circle",
    globalnetdisk: "download", globalscholar: "book", govcn: "globe", lan: "wifi",
    ntpservice: "calendar", privatetracker: "download", remotecontrol: "network",
    socialmediaglobal: "message", stun: "network", tempmail: "mail", urlshortener: "link", voip: "message",
  };
  const canonical = (identity || name).replace(/\s+/g, "");
  if (resource?.type === "rule" && genericRules[canonical]) return genericRules[canonical];
  const groups = [
    ["fuel", /油价|汽油|gasoline|oil[ -]?price/],
    ["calendar", /节假日|黄历|倒计时|倒数日|签到|timecard|almanac|days[ -]?matter|check[ -]?in/],
    ["sun", /天气|weather/],
    ["currency", /汇率|加密货币|入账|余额|exchange[ -]?rate|crypto|salary|api[ -]?balance/],
    ["cpu", /内存|电池|memory|monitor|battery|mini[ -]?watts/],
    ["gauge", /测速|速度|速率|speed|performance|性能测试|rule[ -]?ma(?:tc|ct)hing/],
    ["chart", /流量|traffic|订阅信息|机场信息|面板合集|panels|group[ -]?panel|grouppanel|functionstatus|sub[ -]?info/],
    ["wifi", /wi[ -]?fi|无线|snat|local[ -]?device|局域网|^lan /],
    ["bell", /地震|提醒|通知|earthquake|notification|episode[ -]?watch|release[ -]?radar/],
    ["repeat", /定时|重连|reconnect|auto[ -]?outbound|flush|清理缓存|dns[ -]?refresh/],
    ["key", /cookie|token|uuid|password|密码/],
    ["link", /短链接|直跳|外链|重定向|redirect|url[ -]?rewrite|url[ -]?shortener/],
    ["mail", /邮箱|temp[ -]?mail/],
    ["book", /阅读|小说|词典|学术|教育|scholar|novel|dictionary|rss/],
    ["download", /下载|安装|应用安装|app[ -]?install|ipa[ -]?install|game[ -]?download/],
    ["shield", /去广告|广告屏蔽|广告拦截|防火墙|纯净度|隐私|反劫持|antivirus|hijacking|privacy|ad[ -]?block|advertising|block.*(?:ads|httpdns|quic)|firewall|ip[ -]?(?:quality|purity)|ip[ -]?pure/],
    ["lock", /解锁|unlock|streaming/],
    ["globe", /网络|ip[ -]?(?:info|check)|dns|doh|doq|ipv6|stun|connectivity|ntp|网络接口|network|proxy|tun[ -]?only|skip[ -]?check/],
    ["play-circle", /流媒体|影视|视频|media|anime|m3u8/],
    ["terminal", /开发|脚本|工具|developer|script|container|general[ -]?settings|troubleshoot/],
    ["message", /翻译|字幕|通信|社交|translation|social|communication|voip/],
    ["box", /游戏|game|acg/],
  ];
  return groups.find(([, pattern]) => pattern.test(text))?.[0] || resource?.icon || "layers";
}
