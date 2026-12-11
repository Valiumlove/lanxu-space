/* Lazy icon data: long-tail brand registry/catalog + yfamily native icons.
   Loaded by app.js after first paint; registers into resource-icons.js. */
(() => {
const RESOURCE_BRAND_REGISTRY = `
apple.com|Apple|Apple,苹果,AppleCDN,AppleDev,AppleDirect,AppleFirmware,AppleHardware,AppleIntelligence,AppleMedia,ApplePKI,AppleProxy,AppleUpdate,iCloud,iPhone,iPad,macOS,iRingo,WeatherKit,MapKit,Siri,TestFlight,AppStore,App Store,iTunes,TV,News,Maps,Weather,Fitness
music.apple.com|Apple Music|AppleMusic,Apple Music
tv.apple.com|Apple TV|AppleTV,Apple TV
podcasts.apple.com|Apple Podcasts|ApplePodcasts,Apple Podcasts
news.apple.com|Apple News|AppleNews,Apple News
openai.com|OpenAI|OpenAI,ChatGPT,GPT
anthropic.com|Anthropic|Anthropic,Claude
gemini.google.com|Gemini|Gemini
deepseek.com|DeepSeek|DeepSeek
x.ai|Grok|Grok
groq.com|Groq|Groq
perplexity.ai|Perplexity|Perplexity
poe.com|Poe|Poe
huggingface.co|Hugging Face|HuggingFace,Hugging Face
cursor.com|Cursor|Cursor
windsurf.com|Windsurf|Windsurf
trae.ai|Trae|Trae
youmind.com|YouMind|YouMind
aixcoder.com|AiXcoder|AiXcoder
github.com|GitHub|GitHub
gitlab.com|GitLab|GitLab
gitee.com|Gitee|Gitee,码云
codeberg.org|Codeberg|Codeberg
coding.net|Coding|Coding
gitbook.com|GitBook|GitBook
sourceforge.net|SourceForge|SourceForge
sr.ht|SourceHut|SourceHut
stackoverflow.com|Stack Overflow|Stackexchange,Stack Exchange,StackOverflow,Stack Overflow
developer.mozilla.org|MDN|MDN
csdn.net|CSDN|CSDN
cnblogs.com|博客园|CnBlogs,博客园
oschina.net|开源中国|OSChina,开源中国
juejin.cn|掘金|JueJin,掘金
segmentfault.com|思否|SegmentFault,思否
v2ex.com|V2EX|V2EX
linux.do|Linux Do|LinuxDo,Linux Do
nodeseek.com|NodeSeek|NodeSeek
youtube.com|YouTube|YouTube,YTNoProxy
music.youtube.com|YouTube Music|YouTubeMusic,YouTube Music,Youtube (Music)
netflix.com|Netflix|Netflix,奈飞
spotify.com|Spotify|Spotify
telegram.org|Telegram|Telegram,Nicegram,TG链接,TG/X,电报
twitter.com|Twitter / X|Twitter,推特,X节点
threads.net|Threads|Threads
instagram.com|Instagram|Instagram
facebook.com|Facebook|Facebook
whatsapp.com|WhatsApp|Whatsapp,WhatsApp
signal.org|Signal|Signal
discord.com|Discord|Discord
reddit.com|Reddit|Reddit
snapchat.com|Snapchat|Snap,Snapchat
tiktok.com|TikTok|TikTok
twitch.tv|Twitch|Twitch
tumblr.com|Tumblr|Tumblr
pinterest.com|Pinterest|Pinterest
linkedin.com|LinkedIn|LinkedIn,领英
line.me|LINE|Line,LINE
clubhouse.com|Clubhouse|Clubhouse,ClubhouseIP
naver.com|Naver|Naver,NaverTV
kakaocorp.com|KakaoTalk|KakaoTalk
quora.com|Quora|Quora
medium.com|Medium|Medium
substack.com|Substack|Substack
misskey.io|Misskey|Misskey
truthsocial.com|Truth Social|TruthSocial
weixin.qq.com|微信|WeChat,微信,微信公众号,微信小程序
weibo.com|微博|Weibo,微博,VVebo,Weico
xiaohongshu.com|小红书|XiaoHongShu,小红书
bilibili.com|哔哩哔哩|BiliBili,哔哩哔哩,B站,BiliBiliGame
zhihu.com|知乎|Zhihu,知乎
tieba.baidu.com|百度贴吧|贴吧,Tieba
douyin.com|抖音|DouYin,抖音
kuaishou.com|快手|KuaiShou,快手
iqiyi.com|爱奇艺|iQIYI,iQIYIIntl,爱奇艺
v.qq.com|腾讯视频|TencentVideo,腾讯视频
youku.com|优酷|Youku,优酷
mgtv.com|芒果 TV|HunanTV,芒果TV,芒果 TV,湖南TV,湖南卫视
migu.cn|咪咕|Migu,咪咕
ximalaya.com|喜马拉雅|XiMaLaYa,喜马拉雅
xiaoyuzhoufm.com|小宇宙|XiaoYuZhou,小宇宙
music.163.com|网易云音乐|NetEaseMusic,网易云音乐,网易云svip
y.qq.com|QQ 音乐|QQ音乐,qq音乐,QQ Music
qq.com|腾讯 QQ|Tencent,腾讯系,QQ,QQ空间,QQ钱包,qq空间,TencentDev,TencentTME
kugou.com|酷狗音乐|KugouKuwo,酷狗
kuwo.cn|酷我音乐|酷我
qianqian.com|千千音乐|TaiheMusic,千千音乐,太合音乐
music.migu.cn|咪咕音乐|咪咕音乐
qishui.douyin.com|汽水音乐|汽水音乐
qingting.fm|蜻蜓 FM|QingTingFM,蜻蜓
douban.com|豆瓣|DouBan,豆瓣
huya.com|虎牙直播|HuYa,虎牙
douyu.com|斗鱼直播|Douyu,斗鱼
yy.com|YY 直播|YY,YY直播
acfun.cn|AcFun|AcFun
cctv.com|央视|CCTV,央视,央视频,CBox
wasu.cn|华数 TV|HuaShuTV,Wasu,华数
pptv.com|PPTV|PPTV
le.com|乐视|LeTV,乐视
tv.sohu.com|搜狐视频|搜狐视频
fun.tv|风行|Funshion,FengXing,风行
baofeng.com|暴风影音|BaoFengYingYin,暴风影音
1905.com|1905 电影网|1905电影网
rr.tv|人人视频|YYeTs,人人视频,人人影视
taobao.com|淘宝|TaoBao,淘宝,TB搜索
tmall.com|天猫|天猫,Taobao/Tmall
jd.com|京东|JingDong,京东,JD,京喜
jdcloud.com|京东云|JingDongCloud,京东云
alipay.com|支付宝|AliPay,支付宝
alibaba.com|阿里巴巴|Alibaba,阿里巴巴
aliyun.com|阿里云|Aliyun,阿里云,阿里 DNS,Ali-DNS,Ali-DoH,Ali-DoQ
alipan.com|阿里云盘|AliyunDrive,阿里云盘,阿里网盘
pinduoduo.com|拼多多|Pinduoduo,拼多多,多多视频
meituan.com|美团|MeiTuan,美团
dianping.com|大众点评|大众点评
ele.me|饿了么|Eleme,饿了么
freshippo.com|盒马|HeMa,盒马
dingdong.com|叮咚买菜|DingDong,叮咚买菜
pupumall.com|朴朴超市|朴朴超市
samsclub.cn|山姆会员商店|samsclub,山姆
costco.com|Costco|Costco,好市多,开市客
vip.com|唯品会|VipShop,唯品会
suning.com|苏宁易购|SuNing,苏宁
dangdang.com|当当|DangDang,当当
dewu.com|得物|Dewu,得物
goofish.com|闲鱼|XianYu,闲鱼,咸鱼
zhuanzhuan.com|转转|ZhuanZhuan,转转
smzdm.com|什么值得买|SMZDM,什么值得买
kaola.com|网易考拉|网易考拉
yanxuan.163.com|网易严选|网易严选
mogujie.com|蘑菇街|Mogujie,蘑菇街
xiaomiyoupin.com|小米有品|小米有品
shopee.com|Shopee|Shopee,蝦皮,蝦蝦果園
shein.com|SHEIN|SHEIN
amazon.com|Amazon|Amazon,AmazonCloud,AWS,Kindle
primevideo.com|Prime Video|AmazonPrimeVideo,PrimeVideo,Prime Video
ebay.com|eBay|eBay
etsy.com|Etsy|Etsy
rakuten.com|Rakuten|Rakuten,乐天
coupang.com|Coupang|Coupang
ozon.ru|Ozon|Ozon
wildberries.ru|Wildberries|Wildberries
walmart.com|Walmart|Walmart
target.com|Target|Target
bestbuy.com|Best Buy|Bestbuy,Best Buy
newegg.com|Newegg|Newegg
shopify.com|Shopify|Shopify
ikea.com|IKEA|IKEA,宜家
muji.com|MUJI|MUJI,无印良品
nike.com|Nike|Nike,耐克
adidas.com|Adidas|Adidas,阿迪达斯
gucci.com|Gucci|Gucci,古驰
louisvuitton.com|Louis Vuitton|LouisVuitton,路易威登
starbucks.com|Starbucks|Starbucks,星巴克
luckincoffee.com|瑞幸咖啡|LuckinCoffee,瑞幸
mcdonalds.com.cn|麦当劳|McDonalds,麦当劳,麥當勞
kfc.com.cn|肯德基|肯德基
pizzahut.com.cn|必胜客|必胜客
dominos.com.cn|达美乐|达美乐
mixuebingcheng.com|蜜雪冰城|蜜雪冰城
naixue.com|奈雪|奈雪
familymart.com.cn|全家|FamilyMart,全家便利店
lawson.com.cn|罗森|罗森
google.com|Google|Google,Alphabet,AMP,GoogleDeepMind,GoogleFCM,GooglePlay,GoogleRegistry,GoogleVoice,gstatic
earth.google.com|Google Earth|GoogleEarth,Google Earth
maps.google.com|Google Maps|Google Maps
bing.com|Bing|Bing,必应,Copilot
baidu.com|百度|Baidu,百度,Hao123,爱企查,AiQiCha
pan.baidu.com|百度网盘|百度网盘,BaiduCloud,百度云,Dubox,TeraBox
map.baidu.com|百度地图|百度地图
fanyi.baidu.com|百度翻译|百度翻译
duckduckgo.com|DuckDuckGo|Duckduckgo,DuckDuckGo,DDG
yahoo.com|Yahoo|Yahoo
yandex.com|Yandex|Yandex
sogou.com|搜狗|Sogou,搜狗
360.cn|奇虎 360|360,360Cloud
quark.cn|夸克|夸克,quarkV2,Quark
uc.cn|UC 浏览器|UC,UC浏览器
opera.com|Opera|Opera,OuPeng,Oupeng,欧朋
brave.com|Brave|Brave
microsoft.com|Microsoft|Microsoft,MicrosoftDev,MicrosoftPKI,MicrosoftProxy,Windows,Office
microsoftedge.com|Microsoft Edge|MicrosoftEdge,Edge
outlook.com|Outlook|Outlook
onedrive.live.com|OneDrive|OneDrive
azure.microsoft.com|Azure|Azure
adobe.com|Adobe|Adobe,AdobeActivation,Typekit
autodesk.com|Autodesk|Autodesk
corel.com|Corel|Corel,会声会影
jetbrains.com|JetBrains|Jetbrains,JetBrainsAI
figma.com|Figma|Figma
canva.com|Canva|Canva
framer.com|Framer|Framer
sketch.com|Sketch|Sketch
notion.so|Notion|Notion
flowus.cn|FlowUs|FlowUs
wolai.com|我来|WoLai,我来
feishu.cn|飞书|Feishu,飞书
dingtalk.com|钉钉|DingTalk,钉钉
slack.com|Slack|Slack
zoom.us|Zoom|Zoom
webex.com|WebEx|WebEx
atlassian.com|Atlassian|Atlassian
trello.com|Trello|Trello
teambition.com|Teambition|Teambition
wps.cn|WPS|WPS
evernote.com|Evernote|Evernote,印象笔记
dropbox.com|Dropbox|Dropbox
mega.io|MEGA|MEGA
jianguoyun.com|坚果云|JianGuoYun,坚果云
lanzou.com|蓝奏云|LanZou,蓝奏
ctfile.com|城通网盘|ChengTongWangPan,城通网盘
115.com|115 网盘|115,115网盘
123pan.com|123 云盘|123云盘
mypikpak.com|PikPak|PikPak
cowtransfer.com|奶牛快传|CowTransfer,奶牛快传
wenshushu.cn|文叔叔|WenShuShu,文叔叔
cloud.189.cn|天翼云盘|天翼云盘,cloud.189.cn
189.cn|中国电信|ChinaTelecom,中国电信,电信
10010.com|中国联通|ChinaUnicom,中国联通,联通
10086.cn|中国移动|ChinaMobile,中国移动,青海移动
10099.com.cn|中国广电|ChinaBroadnet,中国广电
chinamobileltd.com|中国移动云盘|中国移动云盘
cloudflare.com|Cloudflare|Cloudflare,CloudflareIPFS,CF IP,CF 二合一
dnspod.cn|DNSPod|DNSPod
adguard.com|AdGuard|AdGuard,AdGuardSDNSFilter,AdGuardSDNSFilterDirect
nssurge.com|Surge|Surge,ASurge,SurgePro
loon.app|Loon|Loon
sub.store|Sub-Store|Sub-Store,SubStore
github.com|Script Hub|Script Hub,BoxJs,Box.js
speedtest.net|Speedtest|Speedtest
openspeedtest.com|OpenSpeedTest|OpenSpeedTest
ipinfo.io|IPinfo|ipInfo
cloudconvert.com|CloudConvert|CloudConvert
paypal.com|PayPal|PayPal
stripe.com|Stripe|Stripe
wise.com|Wise|Wise
visa.com|Visa|VISA
mastercard.com|Mastercard|Mastercard
unionpay.com|云闪付|UnionPay,云闪付,中国银联
binance.com|Binance|Binance,币安,幣安
okx.com|OKX|OKX
bybit.com|Bybit|Bybit
kraken.com|Kraken|Kraken
coinbase.com|Coinbase|Coinbase
gate.io|Gate.io|GateIO
kucoin.com|KuCoin|KuCoin
deribit.com|Deribit|Deribit
schwab.com|Charles Schwab|Schwab
interactivebrokers.com|Interactive Brokers|IBKR
futunn.com|富途牛牛|富途
longbridge.com|长桥|LongBridge,长桥
itigerup.com|老虎证券|TigerFintech
eastmoney.com|东方财富|EastMoney,东方财富,天天基金
10jqka.com.cn|同花顺|同花顺
xueqiu.com|雪球|XueQiu,雪球
cmbchina.com|招商银行|CMB,招商银行,掌上生活
icbc.com.cn|工商银行|ICBC,工商银行,工银
ccb.com|建设银行|CCB,建设银行,建行生活
boc.cn|中国银行|BOC,中国银行,中银
bankcomm.com|交通银行|BOCOM,交通银行,买单吧
abchina.com|农业银行|ABC,农业银行
cebbank.com|光大银行|CEB,光大银行
citicbank.com|中信银行|CITIC,中信银行
cgbchina.com.cn|广发银行|CGB,广发银行,发现精彩
psbc.com|邮储银行|PSBC,邮储银行
pingan.com|中国平安|PingAn,中国平安,平安
spdb.com.cn|浦发银行|浦发银行,浦大喜奔
cib.com.cn|兴业银行|兴业银行
cmbc.com.cn|民生银行|民生银行
hsbc.com|HSBC|HSBC,汇丰
sc.com|渣打银行|StandardChartered,渣打
hsbc.com|汇丰集团|HSBC
store.steampowered.com|Steam|Steam,SteamCN,Steam中国
steampy.com|Steampy|Steampy
epicgames.com|Epic Games|Epic
gog.com|GOG|Gog
blizzard.com|Blizzard|Blizzard,暴雪
battle.net|Battle.net|Battle.net
ea.com|Electronic Arts|EA,Origin
ubisoft.com|Ubisoft|Ubisoft,UBI,Assassin'sCreed,AssassinsCreed
playstation.com|PlayStation|PlayStation
xbox.com|Xbox|Xbox
nintendo.com|Nintendo|Nintendo,switch游戏
supercell.com|Supercell|Supercell
riotgames.com|Riot Games|Riot
roblox.com|Roblox|Roblox
minecraft.net|Minecraft|Mojang,Minecraft
rockstargames.com|Rockstar|Rockstar
2k.com|2K Games|2KGames
take2games.com|Take-Two|TakeTwo
bethesda.net|Bethesda|Bethesda
garena.com|Garena|Garena
konami.com|Konami|Konami
snk-corp.co.jp|SNK|SNK
cygames.co.jp|Cygames|Cygames,Purikonejp
neteasegames.com|网易游戏|网易大神,网易游戏
wanmei.com|完美世界|WanMeiShiJie,完美世界
hoyoverse.com|HoYoverse|HoYoverse,米游社,崩坏
kurogames.com|库洛游戏|KuroGames
seasungames.com|西山居|Seasun
taptap.cn|TapTap|TapTap
4399.com|4399|4399
17173.com|17173|17173
178.com|178 游戏网|178,178游戏网
gamersky.com|游民星空|GamerSky,游民星空
vgtime.com|游戏时光|VGTime,游戏时光
nga.cn|NGA|NGA
xiaoheihe.cn|小黑盒|XiaoHeihe,小黑盒
bahamut.com.tw|巴哈姆特|Bahamut,巴哈姆特,动画疯
gamer.com.tw|巴哈姆特动画疯|动画疯
steamunlocked.net|SteamUnlocked|SteamUnlocked
humblebundle.com|Humble Bundle|HumbleBundle
itch.io|itch.io|ItchIo
curseforge.com|CurseForge|CurseForge
modrinth.com|Modrinth|Modrinth
faceit.com|FACEIT|FACEIT
pubg.com|PUBG|PUBG
wargaming.net|Wargaming|WarGaming
escapefromtarkov.com|Escape from Tarkov|EscapeFromTarkov
pcgamer.com|PC Gamer|PCGamer
youxun.com|游迅网|游迅网
9game.cn|九游|九游
7k7k.com|7k7k|7k7k
dota2.com|Dota 2|Dota2
disneyplus.com|Disney+|Disney,DisneyPlus,Disney+
max.com|HBO Max|HBO,HBOHK,HBOUSA
hulu.com|Hulu|Hulu,HuluUSA
hulu.jp|Hulu Japan|HuluJP
abema.tv|ABEMA|AbemaTV
dazn.com|DAZN|DAZN
deezer.com|Deezer|Deezer
tidal.com|TIDAL|TIDAL
qobuz.com|Qobuz|Qobuz
soundcloud.com|SoundCloud|SoundCloud
bandcamp.com|Bandcamp|Bandcamp
last.fm|Last.fm|LastFM
musixmatch.com|Musixmatch|Musixmatch
kkbox.com|KKBOX|KKBOX
joox.com|JOOX|JOOX
pandora.com|Pandora|Pandora
plex.tv|Plex|Plex
emby.media|Emby|Emby
pluto.tv|Pluto TV|PlutoTV
tubi.tv|Tubi|Tubi
crunchyroll.com|Crunchyroll|crunchyroll
dailymotion.com|Dailymotion|Dailymotion
vimeo.com|Vimeo|Vimeo
niconico.jp|Niconico|Niconico
tver.jp|TVer|TVer
nhk.or.jp|NHK|NHK
itv.com|ITV|ITV
channel4.com|Channel 4|All4
channel5.com|Channel 5|My5
paramountplus.com|Paramount+|ParamountPlus
discoveryplus.com|Discovery+|DiscoveryPlus
fubo.tv|Fubo|FuboTV
sling.com|Sling|Sling
nowtv.com|Now TV|NowTV
sky.com|Sky|Sky,SkyGO
bbc.com|BBC|BBC
cnn.com|CNN|CNN
cbs.com|CBS|CBS
nbc.com|NBC|NBC,NBCUniversal
fox.com|FOX|Fox,FOXNOW
pbs.org|PBS|PBS
espn.com|ESPN|Espn
tvb.com|TVB|TVB,EncoreTVB
viu.com|Viu|Viu
viu.tv|ViuTV|ViuTV
mytvsuper.com|myTV SUPER|myTVSUPER
litv.tv|LiTV|LiTV
kktv.me|KKTV|KKTV
linetv.tw|LINE TV|LineTV
hamivideo.hinet.net|Hami Video|HamiVideo
friday.tw|friDay|friDay
wetv.vip|WeTV|WeTV
me.watch|meWATCH|MeWatch
newrelic.com|New Relic|New Relic
qidian.com|起点读书|起点
fanqienovel.com|番茄小说|番茄小说
qimao.com|七猫小说|QiMao,七猫
weread.qq.com|微信读书|微信阅读,微信读书
jjwxc.net|晋江文学|JinJiangWenXue,晋江
ireader.com|掌阅|ZhangYue,掌阅
shuqi.com|书旗小说|书旗
manhuaren.com|漫画人|漫画人
manhua.bilibili.com|哔哩哔哩漫画|哔哩哔哩漫画
kuaikanmanhua.com|快看漫画|快看
sfacg.com|菠萝包轻小说|菠萝包
lofter.com|LOFTER|lofter
yuque.com|语雀|语雀
jianshu.com|简书|JianShu,简书
dedao.cn|得到|Dedao,得到
dushu365.com|樊登读书|樊登
duolingo.com|Duolingo|Duolingo,多邻国
coursera.org|Coursera|Coursera
edx.org|edX|edX
udemy.com|Udemy|Udemy
udacity.com|Udacity|Udacity
khanacademy.org|Khan Academy|KhanAcademy
freecodecamp.org|freeCodeCamp|FreeCodeCamp
codecademy.com|Codecademy|Codecademy
codeforces.com|Codeforces|Codeforces
nowcoder.com|牛客网|NowCoder,牛客
fkw.com|凡科|凡科
fenbi.com|粉笔|粉笔
baicizhan.com|百词斩|百词斩
shanbay.com|扇贝|Shanbay,扇贝
bubei.com|不背单词|BuBeiDanCi,不背单词
youdao.com|有道|有道
iciba.com|金山词霸|金山词霸
dict.eudic.net|欧路词典|欧路
ximalaya.com|懒人听书|懒人听书
hujiang.com|沪江|HuJiang,沪江
chaoxing.com|超星|ShiJiChaoXing,超星
17zuoye.com|一起作业|17zuoye,一起作业
zuoyebang.com|作业帮|ZuoYeBang,作业帮
yuanfudao.com|猿辅导|YuanFuDao,猿辅导
100tal.com|学而思|XueErSi,学而思
cnki.net|中国知网|CNKI,中国知网
wanfangdata.com.cn|万方|WanFang,万方
zotero.org|Zotero|Zotero
elsevier.com|Elsevier|Elsevier,ScienceDirect
springer.com|Springer|Springer
ieee.org|IEEE|IEEE
oreilly.com|O'Reilly|Oreilly
archive.org|Internet Archive|WebArchive
archiveofourown.org|Archive of Our Own|ArchiveOfOurOwn
wikipedia.org|Wikipedia|Wikipedia,维基
wikimedia.org|Wikimedia|Wikimedia
wikihow.com|wikiHow|WikiHow
wikidot.com|Wikidot|WikiDot
wikiwand.com|Wikiwand|Wikiwand
goodreads.com|Goodreads|Goodreads
book.com.tw|博客来|Books,博客来
imdb.com|IMDb|IMDB
themoviedb.org|TMDB|TMDB
thetvdb.com|TheTVDB|TVDB
metacritic.com|Metacritic|Metacritic
reuters.com|Reuters|Reuters,ThomsonReuters
bloomberg.com|Bloomberg|Bloomberg
nytimes.com|The New York Times|NYTimes
wsj.com|The Wall Street Journal|WSJ
ft.com|Financial Times|FT
economist.com|The Economist|Economist
theguardian.com|The Guardian|TheGuardian
apnews.com|AP|AP
afp.com|AFP|AFP
aljazeera.com|Al Jazeera|AlJazeera
scmp.com|South China Morning Post|SCMP
forbes.com|Forbes|Forbes
cnet.com|CNET|CNET
theverge.com|The Verge|Voxmedia
9to5mac.com|9to5Mac|9to5
neowin.net|Neowin|Neowin
nikkei.com|Nikkei|Nikkei
asahi.com|朝日新闻|Asahi
kyodonews.jp|共同社|KyodoNews
yomiuri.co.jp|读卖新闻|Yomiuri
mainichi.jp|每日新闻|Mainichi
sankei.com|产经新闻|Sankei
zaobao.com|联合早报|Zaobao
people.com.cn|人民网|人民网,人民日报
xinhuanet.com|新华网|新华网
chinanews.com.cn|中国新闻网|ChinaNews,中国新闻网
thepaper.cn|澎湃新闻|澎湃
caixin.com|财新|CaiXinChuanMei,财新
cls.cn|财联社|财联社
wallstreetcn.com|华尔街见闻|华尔街见闻
jiemian.com|界面新闻|JieMian,界面新闻
36kr.com|36 氪|36kr
huxiu.com|虎嗅|虎嗅
ithome.com|IT 之家|IT之家
ifanr.com|爱范儿|ifanr,AppSo
sspai.com|少数派|少数派
zol.com.cn|中关村在线|中关村在线
pconline.com.cn|太平洋电脑|太平洋电脑,太平洋知科技
guancha.cn|观察者网|观察者
toutiao.com|今日头条|今日头条
ifeng.com|凤凰网|Phoenix,凤凰
sina.com.cn|新浪|Sina,新浪
sohu.com|搜狐|Sohu,搜狐
163.com|网易|NetEase,NeteaseCloud,网易
netease.com|网易公司|网易公司
zaker.com|ZAKER|ZAKER
ctexcel.com|CTExcel|CTExcel
12306.cn|铁路 12306|12306
12123.gov.cn|交管 12123|12123
ctrip.com|携程|XieCheng,携程
qunar.com|去哪儿|去哪儿
ly.com|同程旅行|TongCheng,同程
fliggy.com|飞猪|FeiZhu,飞猪
mafengwo.cn|马蜂窝|MaFengWo,马蜂窝
qyer.com|穷游|穷游
booking.com|Booking.com|Booking
airbnb.com|Airbnb|Airbnb
trip.com|Trip.com|Trip.com
didi.com|滴滴出行|DiDi,滴滴
uber.com|Uber|Uber
amap.com|高德地图|GaoDe,高德地图,amap
meituan.com|美团买菜|美团买菜
airchina.com.cn|中国国航|AirChina,中国国际航空
csair.com|南方航空|南方航空
ceair.com|东方航空|东方航空
hnair.com|海南航空|HainanAirlines,海南航空
xiamenair.com|厦门航空|厦门航空
sichuanair.com|四川航空|四川航空
umetrip.com|航旅纵横|航旅纵横
variflight.com|飞常准|飞常准
hilton.com|Hilton|希尔顿
marriott.com|Marriott|Marriott
huazhu.com|华住会|华住会
homeinns.com|首旅如家|首旅如家
ziroom.com|自如|Ziroom,自如
lianjia.com|链家|Lianjia,链家
anjuke.com|安居客|Anjuke,安居客
fang.com|房天下|SouFang,房天下
58.com|58 同城|58TongCheng,58同城
51job.com|前程无忧|51Job,前程无忧
liepin.com|猎聘|LiePin,猎聘
zhipin.com|BOSS 直聘|BOSS直聘
maimai.cn|脉脉|脉脉
zhuanzhuan.com|转转|ZhuanZhuan
autohome.com.cn|汽车之家|汽车之家
dongchedi.com|懂车帝|DongCheDi,懂车帝
bitauto.com|易车|BitAuto,易车
tuhu.cn|途虎养车|途虎
bmw.com|BMW|BMW,宝马
tesla.com|Tesla|Tesla,特斯拉
byd.com|比亚迪|比亚迪
geely.com|吉利汽车|Geely,吉利
honda.com.cn|本田|广汽本田
chery.cn|奇瑞|奇瑞
volkswagen.com.cn|大众汽车|一汽大众,上汽大众
sf-express.com|顺丰速运|SFExpress,顺丰
cainiao.com|菜鸟|CaiNiao,菜鸟
zto.com|中通快递|ZTOExpress,中通
ytoglobal.com|圆通速递|YTOExpress,圆通
yundaex.com|韵达|YundaExpress,韵达
sto.cn|申通|STOExpress,申通
deppon.com|德邦|Deppon,德邦
jtexpress.com.cn|极兔速递|JTExpress,极兔
fcbox.com|丰巢|FCBox,丰巢
huawei.com|华为|Huawei,华为
huaweicloud.com|华为云|HuaweiCloud
mi.com|小米|XiaoMi,XiaomiAI,小米,米家,小爱音箱
oppo.com|OPPO|OPPO
vivo.com|vivo|Vivo
oneplus.com|OnePlus|OnePlus,一加
meizu.com|魅族|MeiZu,魅族
samsung.com|Samsung|Samsung,三星
sony.com|Sony|Sony,索尼
lenovo.com|Lenovo|Lenovo,联想
asus.com|ASUS|ASUS,华硕
acer.com|Acer|Acer,宏碁
dell.com|Dell|Dell,戴尔
hp.com|HP|HP,惠普
intel.com|Intel|Intel,英特尔
amd.com|AMD|AMD
nvidia.com|NVIDIA|Nvidia,英伟达
qualcomm.com|Qualcomm|Qualcomm,高通
ibm.com|IBM|IBM
cisco.com|Cisco|Cisco,思科
gigabyte.com|Gigabyte|Gigabyte,技嘉
razer.com|Razer|Razer,雷蛇
logitech.com|Logitech|Logitech,罗技
anker.com|Anker|Anker
dji.com|DJI|DJI,大疆
canon.com|Canon|Canon,佳能
haier.com|Haier|Haier,海尔
midea.com|Midea|Midea,美的
tcl.com|TCL|TCL
lg.com|LG|LG
motorola.com|Motorola|Motorola,摩托罗拉
zte.com.cn|ZTE|ZTE,中兴
synology.com|Synology|Synology,群晖,QuickConnect
qnap.com|QNAP|QNAP,威联通
westerndigital.com|Western Digital|Westerndigital,西部数据
mikrotik.com|MikroTik|MikroTik
truenas.com|TrueNAS|IXsystems,TrueNAS
openwrt.org|OpenWrt|OpenWrt
tailscale.com|Tailscale|Tailscale
zerotier.com|ZeroTier|ZeroTier
teamviewer.com|TeamViewer|TeamViewer
sunlogin.oray.com|向日葵|向日葵,Oray
rustdesk.com|RustDesk|RustDesk
ubuntu.com|Ubuntu|Ubuntu
ubuntukylin.com|优麒麟|UbuntuKylin,优麒麟
archlinux.org|Arch Linux|ArchLinux
debian.org|Debian|Debian
fedoraproject.org|Fedora|Fedora
deepin.org|Deepin|Deepin,深度科技
linux.org|Linux|Linux
mozilla.org|Mozilla|Mozilla,Firefox
android.com|Android|Android,AndroidDownload
docker.com|Docker|Docker
kubernetes.io|Kubernetes|Kubernetes
nodejs.org|Node.js|Node.js,NodeJS
npmjs.com|npm|NPM
python.org|Python|Python
anaconda.com|Anaconda|Anaconda
golang.org|Go|Golang
rust-lang.org|Rust|Rust
ruby-lang.org|Ruby|Ruby
ruby-china.org|Ruby China|RubyChina
dart.dev|Dart|Dart
flutter.dev|Flutter|Flutter
swift.org|Swift|Swift
scala-lang.org|Scala|Scala
perl.org|Perl|Perl
haskell.org|Haskell|Haskell
qt.io|Qt|Qt
electronjs.org|Electron|Electron
v8.dev|V8|V8
nginx.org|Nginx|Nginx
redis.io|Redis|Redis
mongodb.com|MongoDB|MongoDB
sentry.io|Sentry|Sentry
hashicorp.com|HashiCorp|HashiCorp
fastlane.tools|Fastlane|Fastlane
getbootstrap.com|Bootstrap|Bootcss
jquery.com|jQuery|Jquery
jsdelivr.com|jsDelivr|Jsdelivr
fontawesome.com|Font Awesome|FontAwesome
readthedocs.org|Read the Docs|ReadTheDocs
apifox.com|Apifox|ApiFox
apipost.cn|ApiPost|ApiPost
postman.com|Postman|Postman
blender.org|Blender|Blender
dribbble.com|Dribbble|Dribbble
artstation.com|ArtStation|ArtStation
deviantart.com|DeviantArt|DeviantArt
pixiv.net|Pixiv|Pixiv
flickr.com|Flickr|Flickr
imgur.com|Imgur|Imgur
wallhaven.cc|Wallhaven|Wallhaven
gettyimages.com|Getty Images|Gettyimages
inshot.com|InShot|InShot
meitu.com|美图|MeiTu,美图,美颜相机
gaoding.com|稿定设计|稿定设计
chuangkit.com|创客贴|ChuangKeTie,创客贴
camscanner.com|扫描全能王|CamScanner,扫描全能王
intsig.com|合合信息|IntSig
baimiaoapp.com|白描|白描
picsew.app|Picsew|Picsew
notability.com|Notability|Notability
flexibits.com|Fantastical|Fantastical
vsco.co|VSCO|VSCO
cubox.pro|Cubox|Cubox
gotokeep.com|Keep|Keep
hupu.com|虎扑|Hupu,虎扑
dongqiudi.com|懂球帝|懂球帝
zhibo8.com|直播吧|ZB,直播吧
flomoapp.com|flomo|flomo
1password.com|1Password|1Password
bitwarden.com|Bitwarden|Bitwarden
lastpass.com|LastPass|LastPass
proton.me|Proton|Protonmail,ProtonMail
tuta.com|Tuta|Tutanota
keybase.io|Keybase|Keybase
duckduckgo.com|DuckDuckGo|DuckDuckGo
letsencrypt.org|Let's Encrypt|LetsEncrypt
digicert.com|DigiCert|DigiCert
globalsign.com|GlobalSign|GlobalSign
sectigo.com|Sectigo|Sectigo
comodoca.com|Comodo|Comodo
trustasia.com|TrustAsia|TrustAsia
verisign.com|Verisign|Verisign
cloudinary.com|Cloudinary|Cloudinary
akamai.com|Akamai|Akamai,AkamaiCloud
fastly.com|Fastly|Fastly
digitalocean.com|DigitalOcean|DigitalOcean
vultr.com|Vultr|Vultr
hetzner.com|Hetzner|Hetzner
netlify.com|Netlify|Netlify
vercel.com|Vercel|Vercel
heroku.com|Heroku|Heroku
oracle.com|Oracle|Oracle
tencentcloud.com|腾讯云|TencentCloud,腾讯云
ctyun.cn|天翼云|CTYun,天翼云
kingsoft.com|金山|Kingsoft,金山系
ksyun.com|金山云|KingsoftCloud
volcengine.com|火山引擎|Volcengine,火山引擎
qiniu.com|七牛云|QiNiuYun,七牛云
upyun.com|又拍云|UPYun,又拍云
qingcloud.com|青云|QingCloud,青云
ucloud.cn|UCloud|UCloud,优刻得
godaddy.com|GoDaddy|GoDaddy
gandi.net|Gandi|Gandi
spaceship.com|Spaceship|Spaceship
zendesk.com|Zendesk|Zendesk
salesforce.com|Salesforce|Salesforce
intercom.com|Intercom|Intercom
zoho.com|Zoho|Zoho
wix.com|Wix|WIX
wordpress.com|WordPress|Wordpress
patreon.com|Patreon|Patreon
buymeacoffee.com|Buy Me a Coffee|BuyMeACoffee
opencollective.com|Open Collective|OpenCollective
liberapay.com|Liberapay|Liberapay
rsshub.app|RSSHub|RSSHub
feedly.com|Feedly|Feedly
inoreader.com|Inoreader|InoReader
pocketcasts.com|Pocket Casts|PocketCasts
accuweather.com|AccuWeather|AccuWeather
qweather.com|和风天气|QWeather,和风天气
caiyunapp.com|彩云天气|ColorfulClouds,彩云天气
moji.com|墨迹天气|Moji,墨迹天气
windy.com|Windy|Windy
openweathermap.org|OpenWeather|OpenWeather
ipfs.tech|IPFS|IPFS
openstreetmap.org|OpenStreetMap|OpenStreetMap
organicmaps.app|Organic Maps|OrganicMaps
mapbox.com|Mapbox|Mapbox
geocaching.com|Geocaching|Geocaching
wiktionary.org|Wiktionary|Wiktionary
damai.cn|大麦|大麦,大麦网
iflytek.com|讯飞|讯飞,讯飞输入法
bestv.com.cn|百视 TV|看东方,百视TV,百视 TV
weiphone.net|威锋|威锋
yixia.com|秒拍|秒拍
3839.com|好游快爆|好游快爆
jiakaobaodian.com|驾考宝典|驾考宝典
jxedt.com|驾校一点通|驾校一点通
soulapp.cn|Soul|Soul
hongguoapp.com|红果短剧|红果短剧
kg.qq.com|全民 K 歌|全民K歌,全民 K 歌
map.qq.com|腾讯地图|腾讯地图
news.qq.com|腾讯新闻|腾讯新闻
guanjia.qq.com|腾讯手机管家|腾讯手机管家
game.qq.com|腾讯游戏|腾讯游戏,掌上英雄联盟,掌上道具城,闪现一下
pvp.qq.com|王者荣耀|王者荣耀
95598.cn|网上国网|网上国网
coolapk.com|酷安|酷安
iqiyi.com|爱奇艺|奇艺

`;

// Canonical names and translated titles from the shipped upstream catalog.
// Long-tail domains were cross-checked against their public DOMAIN-SUFFIX rules.

const RESOURCE_BRAND_CATALOG = `
115.com|115网盘|115,115网盘
12306.cn|铁路12306|12306,铁路12306
17173.com|17173|17173
178.com|178游戏网|178,178游戏网
17zuoye.com|一起作业|17zuoye,一起作业
1password.com|1Password密码管理|1Password,1Password密码管理
2k.com|2K Games游戏|2KGames,2K Games游戏
360.cn|奇虎360|360,奇虎360
360.cn|360云计算|360Cloud,360云计算
36kr.com|36氪|36kr,36氪
4399.com|4399小游戏|4399,4399小游戏,4399小
51job.com|前程无忧|51Job,前程无忧
56.com|56网|56,56网
58.com|58同城|58TongCheng,58同城
6rooms.com|六间房|6JianFang,六间房
800best.com|800best电商|800Best,800best电商
8btc.com|8btc|8btc
9news.com.au|9News|9News
9to5mac.com|9to5Mac|9to5,9to5Mac
aamgame.com|AAMGame游戏平台|AAMGame,AAMGame游戏平台,AAMGame游戏
abchina.com|农业银行|ABC,农业银行
abema.tv|AbemaTV|AbemaTV
accuweather.com|AccuWeather天气|AccuWeather,AccuWeather天气
acer.com|宏碁|Acer,宏碁
acfun.cn|AcFun弹幕视频网|AcFun,AcFun弹幕视频网
actalis.com|Actalis证书|Actalis,Actalis证书
adguard.com|AdGuard 广告拦截与隐私保护|AdGuard,AdGuard 广告拦截与隐私保护
adguard.com|AdGuard DNS Filter|AdGuardSDNSFilter,AdGuard DNS Filter
adguard.com|AdGuardS DNS Filter Direct|AdGuardSDNSFilterDirect,AdGuardS DNS Filter Direct
adidas.com|阿迪达斯|Adidas,阿迪达斯
adobe.com|Adobe|Adobe
adobe.com|Adobe激活验证|AdobeActivation,Adobe激活验证
aerogard.com.au|Aerogard驱蚊|Aerogard,Aerogard驱蚊
afp.com|法新社|AFP,法新社
agora.io|声网|Agora,声网
baidu.com|爱企查|AiQiCha,爱企查
airbnb.com|Airbnb|Airbnb
airchina.com.cn|中国国际航空|AirChina,中国国际航空
airwick.com|Air Wick空气清新剂|AirWick,Air Wick空气清新剂
aixcoder.com|AiXcoder AI 编程助手|AiXcoder,AiXcoder AI 编程助手
akamai.com|Akamai|Akamai
akamai.com|Akamai云计算|AkamaiCloud,Akamai云计算
akikocorp.cn|Akiko服装|Akiko,Akiko服装
alibaba.com|阿里巴巴|Alibaba,阿里巴巴
aligames.com|阿里游戏|AliGames,阿里游戏
alipay.com|支付宝|AliPay,支付宝
aliyun.com|阿里云|Aliyun,阿里云
alipan.com|阿里云盘|AliyunDrive,阿里云盘
aljazeera.com|半岛电视台|AlJazeera,半岛电视台
channel4.com|All 4|All4,All 4
google.com|Alphabet 集团|Alphabet,Alphabet 集团
amazon.com|Amazon|Amazon
amazon.com|Amazon云计算|AmazonCloud,Amazon云计算
primevideo.com|Amazon Prime Video|AmazonPrimeVideo,Amazon Prime Video
amd.com|AMD|AMD
google.com|Google AMP|AMP,Google AMP
anaconda.com|Anaconda Python 数据科学平台|Anaconda,Anaconda Python 数据科学平台,Anaconda Python 数据科学
anandtech.com|AnandTech科技|AnandTech,AnandTech科技
android.com|Android|Android
android.com|Android 应用下载|AndroidDownload,Android 应用下载
anexia.com|Anexia云|Anexia,Anexia云
anjuke.com|安居客|Anjuke,安居客
anker.com|Anker|Anker
annas-archive.gd|Anna's Archive电子书检索|AnnasArchive,Anna's Archive电子书检索
anthropic.com|Anthropic|Anthropic
antiy.com|安天科技|AnTianKeJi,安天科技
aol.com|AOL|AOL
apnews.com|美联社|AP,美联社
apifox.com|Apifox|ApiFox,Apifox
apipost.cn|ApiPost|ApiPost
apkpure.com|APKPure|Apkpure,APKPure
apple.com|Apple|Apple
apple.com|Apple APNs|Apple APNs
apple.com|Apple CDN|AppleCDN,Apple CDN
apple.com|Apple开发者|AppleDev,Apple开发者
apple.com|Apple 直连|AppleDirect,Apple 直连
apple.com|Apple固件|AppleFirmware,Apple固件
apple.com|Apple硬件|AppleHardware,Apple硬件
apple.com|Apple 智能服务|AppleIntelligence,Apple 智能服务,Apple 智能
apple.com|Apple媒体服务|AppleMedia,Apple媒体服务,Apple媒体
music.apple.com|Apple Music|AppleMusic,Apple Music
news.apple.com|Apple News|AppleNews,Apple News
apple.com|Apple证书|ApplePKI,Apple证书
podcasts.apple.com|Apple 播客|ApplePodcasts,Apple 播客
apple.com|Apple代理|AppleProxy,Apple代理
tv.apple.com|Apple TV|AppleTV,Apple TV
apple.com|Apple 更新服务|AppleUpdate,Apple 更新服务,Apple 更新
apple.com|App Store|AppStore,App Store
archiveofourown.org|AO3同人作品存档|ArchiveOfOurOwn,AO3同人作品存档
archive.fo|Archive.today网页快照|ArchiveToday,Archive.today网页快照
archlinux.org|Arch Linux|ArchLinux,Arch Linux
arphic.com|文鼎科技|Arphic,文鼎科技
artstation.com|ArtStation|ArtStation
asahi.com|朝日新闻|Asahi,朝日新闻
asobostudio.com|Asobo游戏工作室|Asobo,Asobo游戏工作室
ubisoft.com|刺客教条 奥德赛|Assassin'sCreed-Odyssey,AssassinsCreed-Odyssey,刺客教条 奥德赛
ubisoft.com|刺客教条 起源|Assassin'sCreed-Origins,AssassinsCreed-Origins,刺客教条 起源
asus.com|华硕|ASUS,华硕
atlassian.com|Atlassian|Atlassian
att.com|AT&T|ATT,AT&T
attwatchtv.com|AT&T WatchTV|ATTWatchTV,AT&T WatchTV
autodesk.com|Autodesk 欧特克|Autodesk,Autodesk 欧特克
aviasales.com|Aviasales机票|Aviasales,Aviasales机票
amazon.com|Amazon Web Services|AWS,Amazon Web Services
azure.microsoft.com|Microsoft Azure|Azure,Microsoft Azure
bahamut.com.tw|巴哈姆特|Bahamut,巴哈姆特
baidu.com|百度|Baidu,百度
pan.baidu.com|百度云计算|BaiduCloud,百度云计算
baifendian.com|百分点|BaiFenDian,百分点
baishan.com|白山耘科技|BaiShanYunKeJi,白山耘科技,白山耘
bandcamp.com|Bandcamp音乐|Bandcamp,Bandcamp音乐
bangumi.tv|Bangumi番组|Bangumi,Bangumi番组
baofeng.com|暴风影音|BaoFengYingYin,暴风影音
barrons.com|巴伦周刊|Barrons,巴伦周刊
bbc.com|BBC|BBC
beatsbydre.com|Beats|Beats
beget.com|Beget托管|Beget,Beget托管
beisen.com|北森|Beisen,北森
bestbuy.com|百思买|Bestbuy,百思买
lppz.com|良品铺子|BeStore,良品铺子
bestv.com.cn|百视通|BestTV,百视通
bethesda.net|Bethesda游戏|Bethesda,Bethesda游戏
betterexplained.com|BetterExplained数学编程|BetterExplained,BetterExplained数学编程
bianfeng.com|边锋网络|BianFeng,边锋网络
bilibili.com|哔哩哔哩|BiliBili,哔哩哔哩
bilibili.com|B站游戏平台|BiliBiliGame,B站游戏平台,B站游戏
binance.com|币安交易所|Binance,币安交易所
bing.com|必应|Bing,必应
bitauto.com|易车|BitAuto,易车
bitsquare.io|Bisq交易所|BitSquare,Bisq交易所
bitwarden.com|Bitwarden 密码管理|Bitwarden,Bitwarden 密码管理
bjyouth.gov.cn|北京青年报|BJYouth,北京青年报
blender.org|Blender三维|Blender,Blender三维
blizzard.com|暴雪娱乐|Blizzard,暴雪娱乐
blogspot.com|Blogger / Blogspot|Blogspot,Blogger / Blogspot
bloomberg.com|彭博|Bloomberg,彭博
bluearchive.jp|蔚蓝档案|BlueArchive,蔚蓝档案
blued.com|Blued|Blued
sl916.com|深蓝互动游戏|BluepochGames,深蓝互动游戏,深蓝互动
blurams.com|Blurams 智能安防|Blurams,Blurams 智能安防
bmw.com|宝马|BMW,宝马
boc.cn|中国银行|BOC,中国银行
bankcomm.com|交通银行|BOCOM,交通银行
bohemia.net|Bohemia游戏|Bohemia,Bohemia游戏
booking.com|Booking预订|Booking,Booking预订
book.com.tw|博客来|Books,博客来
getbootstrap.com|BootCDN|Bootcss,BootCDN
boxun.com|博讯|BoXun,博讯
brave.com|Brave 浏览器|Brave,Brave 浏览器
bridgestone.com|普利司通轮胎|Bridgestone,普利司通轮胎
brightcove.com|BrightCove|BrightCove
brilliant.org|Brilliant 在线学习|Brilliant,Brilliant 在线学习
bubei.com|不背单词|BuBeiDanCi,不背单词
bushiroad.com|Bushiroad娱乐|Bushiroad,Bushiroad娱乐
buymeacoffee.com|Buy Me a Coffee|BuyMeACoffee,Buy Me a Coffee
buypass.com|Buypass|Buypass
bybit.com|Bybit交易所|Bybit,Bybit交易所
bytedance.com|字节跳动|ByteDance,字节跳动
cici.com|字节跳动国际 AI|ByteDanceAI,字节跳动国际 AI
cabletv.com.hk|Cable TV|CableTV,Cable TV
cainiao.com|菜鸟裹裹|CaiNiao,菜鸟裹裹
caixin.com|财新传媒|CaiXinChuanMei,财新传媒
calgoncarbon.com|Calgon Carbon|CalgonCarbon,Calgon Carbon
camera360.com|Camera360|Camera360
canon.com|佳能|Canon,佳能
canva.com|Canva 在线设计|Canva,Canva 在线设计
capitalonline.net|资本在线|CapitalOnline,资本在线
casimages.com|Casimages图片托管|CasImages,Casimages图片托管
cbs.com|CBS|CBS
ccb.com|建设银行|CCB,建设银行
cctv.com|央视|CCTV,央视
cdek.ru|CDEK快递|CDEK,CDEK快递
cdn77.com|CDN77|CDN77
cebbank.com|光大银行|CEB,光大银行
certinomis.com|Certinomis证书|Certinomis,Certinomis证书
certum.pl|Certum证书|Certum,Certum证书
cgbchina.com.cn|广发银行|CGB,广发银行
changyou.com|畅游|ChangYou,畅游
chegg.com|Chegg学习平台|Chegg,Chegg学习平台,Chegg学习
ctfile.com|城通网盘|ChengTongWangPan,城通网盘
10099.com.cn|中国广电|ChinaBroadnet,中国广电
10086.cn|中国移动|ChinaMobile,中国移动
chinanews.com.cn|中国新闻网|ChinaNews,中国新闻网
chinapost.cn|中国邮政|ChinaPost,中国邮政
chinaso.com|中国搜索|ChinaSo,中国搜索
189.cn|中国电信|ChinaTelecom,中国电信
10010.com|中国联通|ChinaUnicom,中国联通
chinaz.com|站长之家|Chinaz,站长之家
las.ac.cn|中国科学院文献情报中心|ChineseAcademyOfSciences,中国科学院文献情报中心
cht.com.tw|中华电信|CHT,中华电信
chuangkit.com|创客贴|ChuangKeTie,创客贴
cibn.cc|CIBN互联网电视|CIBN,CIBN互联网电视
cisco.com|思科|Cisco,思科
citicbank.com|中信银行|CITIC,中信银行
cityu.edu.hk|香港城市大学|CityUHK,香港城市大学
51ckjr.com|创客匠人|CKJR,创客匠人
clarivate.com|科睿唯安|Clarivate,科睿唯安
clearasil.cn|Clearasil护肤|Clearasil,Clearasil护肤
cloudcone.com|CloudCone VPS|CloudCone,CloudCone VPS
cloudconvert.com|格式转换|CloudConvert,格式转换
cloudflare.com|Cloudflare|Cloudflare
cloudflare.com|Cloudflare IPFS|CloudflareIPFS,Cloudflare IPFS
cloudinary.com|Cloudinary图片管理|Cloudinary,Cloudinary图片管理
cloudns.nz|ClouDNS|CloudNS,ClouDNS
clubhouse.com|Clubhouse|Clubhouse
clubhouse.com|Clubhouse IP|ClubhouseIP,Clubhouse IP
cmbchina.com|招商银行|CMB,招商银行
cnb.cool|CNB代码托管|CNB,CNB代码托管
cnblogs.com|博客园|CnBlogs,博客园
cnet.com|CNET科技|CNET,CNET科技
cnki.net|中国知网|CNKI,中国知网
cnn.com|CNN|CNN
cnnic.cn|中国互联网络信息中心|CNNIC,中国互联网络信息中心
code.org|Code.org编程教育|Code,Code.org编程教育
codeberg.org|Codeberg 代码托管|Codeberg,Codeberg 代码托管
codecademy.com|Codecademy编程学习|Codecademy,Codecademy编程学习
codeforces.com|Codeforces 编程竞赛|Codeforces,Codeforces 编程竞赛
coding.net|Coding.net代码托管|Coding,Coding.net代码托管
coinone.co.kr|Coinone交易所|Coinone,Coinone交易所
collabora.com|Collabora办公|Collabora,Collabora办公
caiyunapp.com|彩云天气|ColorfulClouds,彩云天气
comodoca.com|Comodo|Comodo
comss.club|Comss资讯|ComssOne,Comss资讯
contentful.com|Contentful CMS|Contentful,Contentful CMS
coolapk.com|酷安|CoolAPK,酷安
bing.com|Microsoft Copilot|Copilot,Microsoft Copilot
copy-manga.com|拷贝漫画|CopyManga,拷贝漫画
corel.com|Corel软件|Corel,Corel软件
costco.com|好市多/开市客|Costco,好市多/开市客
coupang.com|Coupang电商|Coupang,Coupang电商
coursera.org|Coursera 在线课程|Coursera,Coursera 在线课程
cowlevel.net|CowLevel游戏社区|CowLevel,CowLevel游戏社区
cowtransfer.com|奶牛快传|CowTransfer,奶牛快传
csdn.net|CSDN|CSDN
c-span.org|C-SPAN国会|CSPAN,C-SPAN国会
ctyun.cn|天翼云|CTYun,天翼云
cuhk.edu.hk|香港中文大学|CUHK,香港中文大学
curseforge.com|CurseForge游戏模组|CurseForge,CurseForge游戏模组
cursor.com|Cursor AI 编程工具|Cursor,Cursor AI 编程工具
cwseed.com|CW Seed|CWSeed,CW Seed
cybertrust.co.jp|CyberTrust证书认证|CyberTrust,CyberTrust证书认证
cygames.co.jp|Cygames游戏|Cygames,Cygames游戏
dailymail.com|每日邮报|Dailymail,每日邮报
dailymotion.com|Dailymotion|Dailymotion
damai.cn|红马传媒(大麦网)|DaMai,红马传媒(大麦网),红马传媒
dandanplay.com|弹弹Play|Dandanplay,弹弹Play
dandanzan.com|蛋蛋赞|DanDanZan,蛋蛋赞
dangdang.com|当当|DangDang,当当
dart.dev|Dart编程语言|Dart,Dart编程语言
dazn.com|DAZN|DAZN
debian.org|Debian|Debian
dedao.cn|得到|Dedao,得到
deepin.org|深度科技|Deepin,深度科技
deepseek.com|DeepSeek AI|DeepSeek,DeepSeek AI
deezer.com|Deezer|Deezer
dell.com|戴尔|Dell,戴尔
deppon.com|德邦快递|Deppon,德邦快递
deribit.com|Deribit期权|Deribit,Deribit期权
dettol.com|滴露|Dettol,滴露
deviantart.com|DeviantArt|DeviantArt
dewu.com|得物|Dewu,得物
pgyer.com|点测网科|DianCeWangKe,点测网科
didi.com|滴滴出行|DiDi,滴滴出行
digicert.com|DigiCert|DigiCert
digitalocean.com|DigitalOcean|DigitalOcean
dnion.com|帝联网络|DiLianWangLuo,帝联网络
dingdatech.com|丁丁地图|DingDaTech,丁丁地图
dingdong.com|叮咚买菜|DingDong,叮咚买菜
dingtalk.com|钉钉|DingTalk,钉钉
dxy.com|丁香园|DingXiangYuan,丁香园
discord.com|Discord|Discord
discourse.group|Discourse论坛平台|Discourse,Discourse论坛平台,Discourse论坛
discoveryplus.com|Discovery+|DiscoveryPlus,Discovery+
discuz.net|Discuz论坛|Discuz,Discuz论坛
4paradigm.com|第四范式|DiSiFanShi,第四范式
disneyplus.com|Disney|Disney
disqus.com|Disqus|Disqus
dji.com|大疆|DJI,大疆
dmit.io|DMIT云服务器|DMIT,DMIT云服务器
dmm.com|DMM|DMM
dnspod.cn|DNSPod|DNSPod
docker.com|Docker|Docker
domob.cn|多盟|Domob,多盟
dongchedi.com|懂车帝|DongCheDi,懂车帝
dood.so|Dood|Dood
douban.com|豆瓣|DouBan,豆瓣
douyin.com|抖音|DouYin,抖音
douyu.com|斗鱼|Douyu,斗鱼
dowjones.com|道琼斯|DowJones,道琼斯
dribbble.com|Dribbble设计|Dribbble,Dribbble设计
dropbox.com|Dropbox|Dropbox
dtdns.com|DtDNS|DtDNS
pan.baidu.com|百度网盘国际版|Dubox,百度网盘国际版
duckduckgo.com|DuckDuckGo|Duckduckgo,DuckDuckGo
duitang.com|堆糖图片|DuiTang,堆糖图片
duolingo.com|多邻国|Duolingo,多邻国
duowan.com|多玩|DuoWan,多玩
durex.com|杜蕾斯|Durex,杜蕾斯
duyaoss.com|虎牙斗鱼CDN|DuyaoSS,虎牙斗鱼CDN
dwion.com|Dwion CDN|Dwion,Dwion CDN
dyndns.org|DynDNS|DynDNS
dynu.com|Dynu|Dynu
ea.com|EA|EA
eastmoney.com|东方财富|EastMoney,东方财富
ebay.com|eBay|eBay
ebuyer.com|Ebuyer电子|Ebuyer,Ebuyer电子
economist.com|经济学人|Economist,经济学人
eduhk.edu.hk|香港教育大学|EduHK,香港教育大学
edx.org|edX 在线课程|edX,edX 在线课程
egghead.io|Egghead编程教程|Egghead,Egghead编程教程
electronjs.org|Electron跨平台框架|Electron,Electron跨平台框架
ele.me|饿了么|Eleme,饿了么
elsevier.com|Elsevier学术|Elsevier,Elsevier学术
embark.games|Embark游戏工作室|Embark,Embark游戏工作室
embl.de|EMBL|Embl,EMBL
emby.media|Emby|Emby
emojipedia.org|Emojipedia|Emojipedia
tvb.com|Encore TVB|EncoreTVB,Encore TVB
eneba.com|Eneba游戏交易|Eneba,Eneba游戏交易
enfaaplus.com|美赞臣|Enfa,美赞臣
entrust.cn|Entrust证书认证|Entrust,Entrust证书认证
envato.com|Envato创意|Envato,Envato创意
epicgames.com|Epic Games|Epic,Epic Games
epicgames.com|Epic隐私浏览器|EpicBrowser,Epic隐私浏览器,Epic隐私
escapefromtarkov.com|逃离塔科夫|EscapeFromTarkov,逃离塔科夫
eset.com|ESET杀毒|ESET,ESET杀毒
espn.com|ESPN|Espn,ESPN
everbright.com|光大集团|Everbright,光大集团
evernote.com|印象笔记|Evernote,印象笔记
facebook.com|Facebook|Facebook
faceit.com|FACEIT电竞平台|FACEIT,FACEIT电竞平台,FACEIT电竞
familymart.com.cn|全家便利店|FamilyMart,全家便利店
fandom.com|Fandom百科|Fandom,Fandom百科
fanfou.com|饭否科技|FanFou,饭否科技
fangzhengshufa.com|方正电子|FangZhengDianZi,方正电子
farfetch.com|Farfetch奢侈品|Farfetch,Farfetch奢侈品
faronics.com|Faronics|Faronics
fastlane.tools|Fastlane自动化发布|Fastlane,Fastlane自动化发布
fastly.com|Fastly CDN|Fastly,Fastly CDN
faststone.org|FastStone看图|FastStone,FastStone看图
fcbox.com|菜鸟丰巢|FCBox,菜鸟丰巢
fedoraproject.org|Fedora Linux|Fedora,Fedora Linux
feedly.com|Feedly阅读器|Feedly,Feedly阅读器
feishu.cn|飞书 字节跳动企业协作办公平台|Feishu,飞书 字节跳动企业协作办公平台,飞书 字节跳动企业协作办公
fliggy.com|飞猪|FeiZhu,飞猪
158c.com|凤侠网络|FengXiaWangLuo,凤侠网络
fun.tv|风行视频|FengXing,风行视频
fibank.bg|FIBank银行|FIBank,FIBank银行
figma.com|Figma 设计协作|Figma,Figma 设计协作
fiio.com|飞傲|Fiio,飞傲
finish.at|Finish亮碟|Finish,Finish亮碟
flickr.com|Flickr相册|Flickr,Flickr相册
flipboard.com|Flipboard|FlipBoard,Flipboard
flowus.cn|FlowUs协作|FlowUs,FlowUs协作
flowwow.com|Flowwow鲜花|Flowwow,Flowwow鲜花
flutter.dev|Flutter跨平台框架|Flutter,Flutter跨平台框架
fontawesome.com|FontAwesome图标|FontAwesome,FontAwesome图标
fontexplorerx.com|FontExplorer字体|FontExplorer,FontExplorer字体
fonts.com|Fonts.com字体|Fonts,Fonts.com字体
fontshop.com|FontShop字体|FontShop,FontShop字体
fontsinuse.com|FontsInUse|FontsInUse
forbes.com|福布斯|Forbes,福布斯
forza.net|Forza赛车游戏|Forza,Forza赛车游戏,Forza赛车
fox.com|Fox|Fox
fox.com|FOX NOW|FOXNOW,FOX NOW
framer.com|Framer设计|Framer,Framer设计
freecodecamp.org|FreeCodeCamp编程学习|FreeCodeCamp,FreeCodeCamp编程学习
freenode.net|Freenode IRC网络|Freenode,Freenode IRC网络
friday.tw|friDay影音|friDay,friDay影音
ft.com|金融时报|FT,金融时报
fubo.tv|FuboTV|FuboTV
funpay.com|FunPay游戏交易|FunPay,FunPay游戏交易
fun.tv|风行网|Funshion,风行网
fzdm.com|泛宅|FZDM,泛宅
gaijin.net|Gaijin游戏|Gaijin,Gaijin游戏
gamersky.com|游民星空|GamerSky,游民星空
gamesplanet.com|Gamesplanet游戏销售|Gamesplanet,Gamesplanet游戏销售
gandi.net|Gandi域名|Gandi,Gandi域名
gannett.com|Gannett传媒|Gannett,Gannett传媒
amap.com|高德|GaoDe,高德
garena.com|Garena|Garena
gate.io|Gate.io交易所|GateIO,Gate.io交易所
geely.com|吉利|Geely,吉利
geetest.com|极验验证|GeeTest,极验验证
gemini.google.com|Gemini|Gemini
gettyimages.com|Getty Images|Gettyimages,Getty Images
getui.com|个推|Getui,个推
ggsel.com|GGsel游戏账号|GGSel,GGsel游戏账号
gigabyte.com|技嘉|Gigabyte,技嘉
gismeteo.com|Gismeteo天气|Gismeteo,Gismeteo天气
gitbook.com|GitBook|GitBook
gitee.com|Gitee 码云|Gitee,Gitee 码云
github.com|GitHub|GitHub
gitlab.com|GitLab|GitLab
globalsign.com|Globalsign|GlobalSign,Globalsign
globo.com|Globo传媒|Globo,Globo传媒
glyphsapp.com|Glyphs字体|Glyphs,Glyphs字体
gmo.jp|GMO互联网|GMOInternet,GMO互联网
godaddy.com|GoDaddy域名|GoDaddy,GoDaddy域名
gog.com|GOG|Gog,GOG
golang.org|Go编程语言|Golang,Go编程语言
goodreads.com|Goodreads|Goodreads
google.com|Google|Google
google.com|Google DeepMind|GoogleDeepMind,Google DeepMind
earth.google.com|Google Earth|GoogleEarth,Google Earth
google.com|谷歌推送|GoogleFCM,谷歌推送
google.com|Google Play 商店|GooglePlay,Google Play 商店
google.com|Google 域名注册服务|GoogleRegistry,Google 域名注册服务,Google 域名注册
google.com|Google Voice|GoogleVoice,Google Voice
gracg.com|Gracg插画|Gracg,Gracg插画
grapheneos.com|GrapheneOS|GrapheneOS
x.ai|Grok AI|Grok,Grok AI
groq.com|Groq AI|Groq,Groq AI
gucci.com|古驰|Gucci,古驰
enet.com.cn|硅谷动力|GuiGuDongLi,硅谷动力
guokr.com|果壳|Guokr,果壳
haier.com|海尔|Haier,海尔
hnair.com|海南航空|HainanAirlines,海南航空
hamivideo.hinet.net|Hami Video|HamiVideo,Hami Video
hanyi.com|汉仪|HanYi,汉仪
hashicorp.com|HashiCorp|HashiCorp
haskell.org|Haskell编程语言|Haskell,Haskell编程语言
max.com|HBO|HBO
max.com|HBO(香港)|HBOHK,HBO(香港)
max.com|HBO(美国)|HBOUSA,HBO(美国)
hcaptcha.com|hCaptcha验证|HCaptcha,hCaptcha验证
freshippo.com|盒马|HeMa,盒马
herogame.com|英雄互娱|HeroGame,英雄互娱
heroku.com|Heroku|Heroku
hetzner.com|Hetzner云|Hetzner,Hetzner云
hibymusic.com|海贝音乐|HibyMusic,海贝音乐
hikvision.com|海康威视|Hikvision,海康威视
hinet.net|HiNet|HiNet
hkbn.com.hk|香港宽频|HKBN,香港宽频
hkbu.edu.hk|香港浸会大学|HKBU,香港浸会大学
hkedcity.net|香港教育城|HKedcity,香港教育城
hketgroup.com|香港经济日报|HKETGroup,香港经济日报
hkopentv.com|香港开电视|HKOpenTV,香港开电视
hku.edu.hk|香港大学|HKU,香港大学
hkust.edu.hk|香港科技大学|HKUST,香港科技大学
hm.com|H&M|HM,H&M
brew.sh|Homebrew包管理器|Homebrew,Homebrew包管理器
homedepot.com|Home Depot|HomeDepot,Home Depot
ecert.gov.hk|香港邮政证书|HongKongPost,香港邮政证书,香港邮政
hoyoverse.com|米哈游HoYoverse|HoYoverse,米哈游HoYoverse
hp.com|惠普|HP,惠普
hpplay.cn|乐播投屏|Hpplay,乐播投屏
hsbc.com|汇丰银行|HSBC,汇丰银行
wasu.cn|华数TV|HuaShuTV,华数TV
huawei.com|华为|Huawei,华为
huaweicloud.com|华为云计算|HuaweiCloud,华为云计算
huffpost.com|赫芬顿邮报|Huffpost,赫芬顿邮报
huggingface.co|Hugging Face|HuggingFace,Hugging Face
hujiang.com|沪江教育|HuJiang,沪江教育
hulu.com|Hulu|Hulu
hulu.jp|Hulu(日本)|HuluJP,Hulu(日本)
hulu.com|Hulu(美国)|HuluUSA,Hulu(美国)
humblebundle.com|Humble Bundle|HumbleBundle,Humble Bundle
mgtv.com|湖南TV|HunanTV,湖南TV
hupu.com|虎扑|Hupu,虎扑
hupun.com|湖畔直播|HuPun,湖畔直播
he.net|Hurricane Electric|HurricaneElectric,Hurricane Electric
huya.com|虎牙|HuYa,虎牙
ocnttv.com|HWTV|HWTV
interactivebrokers.com|盈透证券|IBKR,盈透证券
ibm.com|IBM|IBM
i-cable.com|香港有线电视|ICable,香港有线电视
icbc.com.cn|中国工商银行|ICBC,中国工商银行
apple.com|iCloud|iCloud
apple.com|iCloud Private Relay|iCloudPrivateRelay,iCloud Private Relay
identrust.com|Identrust|Identrust
idg.com|IDG集团|IDG,IDG集团
ieee.org|IEEE|IEEE
ifanr.com|爱范儿|ifanr,爱范儿
ifastcorp.com|iFAST金融|IFast,iFAST金融
iflytek.com|科大讯飞|iFlytek,科大讯飞
ihuman.com|洪恩教育|IHuman,洪恩教育
iina.io|IINA播放器|IINA,IINA播放器
ikea.com|宜家|IKEA,宜家
imagebam.com|ImageBam图片|ImageBam,ImageBam图片
imagecurl.com|ImageCurl图片|ImageCurl,ImageCurl图片
imageshack.com|ImageShack图片|ImageShack,ImageShack图片
imagetwist.com|ImageTwist图片|ImageTwist,ImageTwist图片
imdb.com|IMDb|IMDB,IMDb
imgbb.com|ImgBB图片|ImgBB,ImgBB图片
imgix.com|Imgix图片CDN|Imgix,Imgix图片CDN
imgur.com|Imgur|Imgur
imperial.ac.uk|帝国理工|ImperialCollege,帝国理工
inoreader.com|Inoreader阅读器|InoReader,Inoreader阅读器
inshot.com|InShot编辑|InShot,InShot编辑
insider.com|Insider商业|Insider,Insider商业
instagram.com|Instagram|Instagram
intel.com|英特尔|Intel,英特尔
intercom.com|Intercom|Intercom
intsig.com|合合信息|IntSig,合合信息
intuit.com|Intuit财务|Intuit,Intuit财务
ipfs.tech|IPFS 分布式存储|IPFS,IPFS 分布式存储
iqiyi.com|爱奇艺|iQIYI,爱奇艺
iqiyi.com|爱奇艺国际版|iQIYIIntl,爱奇艺国际版
ishumei.com|数美安全|IShuMei,数美安全
italkbb.com|iTalkBB|iTalkBB
itch.io|itch.io独立游戏|ItchIo,itch.io独立游戏,itch.io独立
apple.com|Apple iTunes|iTunes,Apple iTunes
itv.com|ITV|ITV
truenas.com|TrueNAS存储|IXsystems,TrueNAS存储
japonx.com|Japonx|Japonx
jetbrains.com|JetBrains|Jetbrains,JetBrains
jetbrains.com|JetBrains AI|JetBrainsAI,JetBrains AI
jfrog.com|JFrog|Jfrog,JFrog
jianguoyun.com|坚果云|JianGuoYun,坚果云
jianshu.com|简书|JianShu,简书
jibencaozuo.com|基本操作|JiBenCaoZuo,基本操作
jiemian.com|界面新闻|JieMian,界面新闻
jiguang.cn|极光推送|JiGuang,极光推送
jd.com|京东|JingDong,京东
jdcloud.com|京东云计算|JingDongCloud,京东云计算
jjwxc.net|晋江文学|JinJiangWenXue,晋江文学
jiyu-kobo.co.jp|积蓄工房|JiyuKobo,积蓄工房
jlc.com|嘉立创|JLC,嘉立创
johren.games|Johren游戏平台|Johren,Johren游戏平台,Johren游戏
joox.com|JOOX|JOOX
jquery.com|jQuery|Jquery,jQuery
jsdelivr.com|jsDelivr|Jsdelivr,jsDelivr
jtexpress.com.cn|极兔速递|JTExpress,极兔速递
juejin.cn|掘金|JueJin,掘金
jushuitan.com|聚水潭ERP|JuShuiTan,聚水潭ERP
jwplayer.com|JW Player|Jwplayer,JW Player
kaggle.com|Kaggle 数据科学|Kaggle,Kaggle 数据科学
kakaocorp.com|KakaoTalk|KakaoTalk
imkan.tv|Kan TV|Kantv,Kan TV
kechuang.org|科创|KeChuang,科创
gotokeep.com|Keep|Keep
keybase.io|Keybase加密|Keybase,Keybase加密
khanacademy.org|可汗学院|KhanAcademy,可汗学院
kick.com|Kick直播|Kick,Kick直播
amazon.com|Amazon Kindle|Kindle,Amazon Kindle
kingsmith.cn|金史密斯|KingSmith,金史密斯
kingsoft.com|金山软件|Kingsoft,金山软件
ksyun.com|金山云计算|KingsoftCloud,金山云计算
kkbox.com|KKBOX|KKBOX
kktv.me|KKTV|KKTV
konami.com|Konami科乐美|Konami,Konami科乐美
koolearn.com|新东方在线|KooLearn,新东方在线
koudai.com|口袋时尚|KouDaiShiShang,口袋时尚
kraken.com|Kraken交易所|Kraken,Kraken交易所
ku6.com|酷6|Ku6,酷6
kuaidi100.com|快递100|KuaiDi100,快递100
kuaishou.com|快手|KuaiShou,快手
kuangshitech.com|旷视|KuangShi,旷视
kubernetes.io|Kubernetes|Kubernetes
kucoin.com|KuCoin交易所|KuCoin,KuCoin交易所
kugou.com|酷狗/酷我|KugouKuwo,酷狗/酷我
kuke.com|库客音乐|KuKeMusic,库客音乐
kurogames.com|库洛游戏|KuroGames,库洛游戏
kyodonews.jp|共同通讯社|KyodoNews,共同通讯社
lanzou.com|蓝奏云|LanZou,蓝奏云
laracasts.com|Laracasts教程|Laracasts,Laracasts教程
last.fm|Last.fm|LastFM,Last.fm
lastpass.com|LastPass|LastPass
launchpad.net|Launchpad代码托管|Launchpad,Launchpad代码托管
leju.com|乐居|LeJu,乐居
lenovo.com|联想|Lenovo,联想
letsencrypt.org|Let's Encrypt SSL证书|LetsEncrypt,Let's Encrypt SSL证书
le.com|乐视|LeTV,乐视
lg.com|LG|LG
lianjia.com|链家|Lianjia,链家
liberapay.com|Liberapay赞助|Liberapay,Liberapay赞助
libgen.fun|Library Genesis|LibGen,Library Genesis
liepin.com|猎聘|LiePin,猎聘
lighter.exchange|Lighter DeFi|Lighter,Lighter DeFi
likee.com|Likee短视频|Likee,Likee短视频
limelight.com|Limelight|Limelight
linakesi.com|乐言科技|LinakeSi,乐言科技
line.me|Line|Line
linetv.tw|Line TV|LineTV,Line TV
linguee.com|Linguee翻译|Linguee,Linguee翻译
linkedin.com|领英|LinkedIn,领英
linotype.com|Linotype字体|Linotype,Linotype字体
linux.org|Linux操作系统|Linux,Linux操作系统
linux.do|Linux技术社区|LinuxDo,Linux技术社区
litv.tv|LiTV|LiTV
liveperson.com|LivePerson|LivePerson
lizhi.fm|荔枝FM|LiZhi,荔枝FM
localbitcoins.com|LocalBitcoins|LocalBitcoins
logitech.com|罗技|Logitech,罗技
londonreal.tv|London Real|LondonReal,London Real
longbridge.com|长桥证券|LongBridge,长桥证券
louisvuitton.com|路易威登|LouisVuitton,路易威登
lowiro.com|Lowiro Arcaea|Lowiro,Lowiro Arcaea
luckincoffee.com|瑞幸咖啡|LuckinCoffee,瑞幸咖啡
ludashi.com|鲁大师|LuDaShi,鲁大师
lumion.com|Lumion渲染|Lumion,Lumion渲染
aqara.com|绿米联创|LvMiLianChuang,绿米联创
lysol.com|来苏尔|Lysol,来苏尔
madshi.net|Madshi渲染|Madshi,Madshi渲染
mafengwo.cn|马蜂窝|MaFengWo,马蜂窝
magnit.com|Magnit零售|Magnit,Magnit零售
mail.com|mail.com邮件|MailCom,mail.com邮件
mail.ru|Mail.ru|Mailru,Mail.ru
mainichi.jp|每日新闻|Mainichi,每日新闻
manorama.com|Manorama|Manorama
maoyun.com|猫云|MaoCloud,猫云
mapbox.com|Mapbox地图|Mapbox,Mapbox地图
makeding.com|思杰马克丁软件|Marketing,思杰马克丁软件,思杰马克丁
marvel.com|漫威|Marvel,漫威
mastercard.com|万事达卡|Mastercard,万事达卡
masterclass.com|MasterClass|MasterClass
matrix.org|Matrix 即时通信|Matrix,Matrix 即时通信
mcdonalds.com.cn|麦当劳|McDonalds,麦当劳
developer.mozilla.org|MDN Web文档|MDN,MDN Web文档
meadjohnson.com|美赞臣营养|MeadJohnson,美赞臣营养
medium.com|Medium写作平台|Medium,Medium写作平台,Medium写作
mega.io|MEGA|MEGA
meitu.com|美图|MeiTu,美图
meituan.com|美团|MeiTuan,美团
meizu.com|魅族|MeiZu,魅族
metabrainz.org|MetaBrainz数据|MetaBrainz,MetaBrainz数据
metacritic.com|Metacritic|Metacritic
me.watch|MeWatch|MeWatch
microsoft.com|Microsoft|Microsoft
microsoft.com|Microsoft 开发服务|MicrosoftDev,Microsoft 开发服务,Microsoft 开发
microsoftedge.com|Microsoft Edge|MicrosoftEdge,Microsoft Edge
microsoft.com|微软证书|MicrosoftPKI,微软证书
microsoft.com|Microsoft 代理|MicrosoftProxy,Microsoft 代理
midea.com|美的|Midea,美的
migu.cn|咪咕|Migu,咪咕
mikrotik.com|MikroTik路由|MikroTik,MikroTik路由
miaozhen.com|明略昭辉|MingLueZhaoHui,明略昭辉
mini.com|MINI汽车|Mini,MINI汽车
miniso.com|名创优品|Miniso,名创优品
misskey.io|Misskey社交|Misskey,Misskey社交
mit.edu|麻省理工|MIT,麻省理工
miiiw.com|米物|MiWu,米物
mochajs.org|Mocha.js测试框架|Mocha,Mocha.js测试框架
modrinth.com|Modrinth模组|Modrinth,Modrinth模组
mogujie.com|蘑菇街|Mogujie,蘑菇街
minecraft.net|Mojang游戏|Mojang,Mojang游戏
moji.com|墨迹天气|Moji,墨迹天气
momoshop.com.tw|MOMO購物網|MOMOShop,MOMO購物網
mongodb.com|MongoDB|MongoDB
monotype.com|Monotype字体|Monotype,Monotype字体
moo.qq.com|MOO音乐|MOOMusic,MOO音乐
moonvy.com|Moonvy视频|Moonvy,Moonvy视频
moov.hk|MOOV|MOOV
morisawa.co.jp|森泽字体|Morisawa,森泽字体
mortein.com|Mortein杀虫|Mortein,Mortein杀虫
motorola.com|摩托罗拉|Motorola,摩托罗拉
move-free.net|MoveFree维骨力|MoveFree,MoveFree维骨力
mozilla.org|Mozilla|Mozilla
mucinex.com|Mucinex感冒药|Mucinex,Mucinex感冒药
muji.com|无印良品|MUJI,无印良品
musixmatch.com|Musixmatch歌词|Musixmatch,Musixmatch歌词
mvideo.ru|M.Video电子|MVideo,M.Video电子
mxroute.com|MXRoute邮件|MXRoute,MXRoute邮件
channel5.com|My5|My5
myfonts.com|MyFonts字体|MyFonts,MyFonts字体
myradio.com.hk|MyRadio电台|MyRadio,MyRadio电台
mytvsuper.com|myTV SUPER|myTVSUPER,myTV SUPER
mzed.com|MZed影视教育|MZed,MZed影视教育
n26.com|N26银行|N26,N26银行
narwal.com|云鲸扫地机|Narwal,云鲸扫地机
naver.com|Naver|Naver
naver.com|Naver TV|NaverTV,Naver TV
nbc.com|NBC|NBC
nbc.com|NBC环球|NBCUniversal,NBC环球
neowin.net|Neowin科技|Neowin,Neowin科技
netcup.com|NetCup托管|NetCup,NetCup托管
163.com|网易|NetEase,网易
163.com|网易云计算|NeteaseCloud,网易云计算
music.163.com|网易云音乐|NetEaseMusic,网易云音乐
netflix.com|Netflix|Netflix
netlify.com|Netlify网站托管|Netlify,Netlify网站托管
newegg.com|新蛋|Newegg,新蛋
newscorp.com|新闻集团|NewsCorp,新闻集团
nexo.com|Nexo借贷|Nexo,Nexo借贷
nexon.com|Nexon网游|Nexon,Nexon网游
nga.cn|NGA|NGA
ngaa.cn|新流云|NGAA,新流云
nginx.org|Nginx|Nginx
nhk.or.jp|日本放送协会|NHK,日本放送协会
niconico.jp|Niconico|Niconico
nic.ru|RU域名注册|NICru,RU域名注册
nike.com|耐克|Nike,耐克
nikkei.com|日经|Nikkei,日经
nintendo.com|任天堂|Nintendo,任天堂
nodeseek.com|NodeSeek VPS社区|NodeSeek,NodeSeek VPS社区
noip.com|No-IP 动态 DNS|NoIP,No-IP 动态 DNS
nordstrom.com|Nordstrom|Nordstrom
notion.so|Notion|Notion
nowcoder.com|牛客网|NowCoder,牛客网
nowtv.com|Now TV|NowTV,Now TV
npmjs.com|NPM 包管理|NPM,NPM 包管理
nurofen.com|Nurofen布洛芬|Nurofen,Nurofen布洛芬
nvidia.com|英伟达|Nvidia,英伟达
nypost.com|纽约邮报|NYPost,纽约邮报
nytimes.com|纽约时报|NYTimes,纽约时报
oculus.com|Oculus VR|Oculus,Oculus VR
okaapps.com|OKA Apps|OKAApps,OKA Apps
okjike.com|即刻|OkJike,即刻
okx.com|OKX交易所|OKX,OKX交易所
onedrive.live.com|OneDrive|OneDrive
onekey.so|OneKey钱包|OneKey,OneKey钱包
oneplus.com|一加|OnePlus,一加
op.gg|OnePiece|OP,OnePiece
openai.com|OpenAI|OpenAI
opencollective.com|Open Collective|OpenCollective,Open Collective
openjsf.org|OpenJS基金会|OpenJSFoundation,OpenJS基金会
opensourceinsights.dev|开源分析|OpenSourceInsights,开源分析
openspeedtest.com|OpenSpeedTest|OpenSpeedTest
openstreetmap.org|OpenStreetMap|OpenStreetMap
openweathermap.org|OpenWeather|OpenWeather
openwrt.org|OpenWrt|OpenWrt
opera.com|Opera浏览器|Opera,Opera浏览器
oppo.com|OPPO|OPPO
oreilly.com|O'Reilly|Oreilly,O'Reilly
organicmaps.app|Organic Maps|OrganicMaps,Organic Maps
ea.com|Origin|Origin
oschina.net|开源中国|OSChina,开源中国
osu.ppy.sh|osu!音游|Osu,osu!音游
otpbank.al|OTP银行|OTPBank,OTP银行
oup.com|牛津大学出版|OUP,牛津大学出版
opera.com|欧朋浏览器|OuPeng,欧朋浏览器
ozon.ru|Ozon电商|Ozon,Ozon电商
pagecdn.com|PageCDN|PageCDN
pandora.com|Pandora|Pandora
pandora.com|Pandora TV|PandoraTV,Pandora TV
pastebin.com|Pastebin文本分享|Pastebin,Pastebin文本分享
patreon.com|Patreon创作者赞助|Patreon,Patreon创作者赞助
pawchive.pw|Pawchive图片|Pawchive,Pawchive图片
paypal.com|PayPal|PayPal
pbs.org|PBS|PBS
pccw.com|电讯盈科|PCCW,电讯盈科
pchome.com.tw|PChome Online 網路家庭|PChomeTW,PChome Online 網路家庭
pearson.com|培生教育|Pearson,培生教育
osu.ppy.sh|peppy音游|Peppy,peppy音游
perl.org|Perl编程语言|Perl,Perl编程语言
perplexity.ai|Perplexity AI|Perplexity,Perplexity AI
pgyer.com|蒲公英内测|Pgyer,蒲公英内测
ifeng.com|凤凰网|Phoenix,凤凰网
picsee.co|PicSee|Picsee,PicSee
mypikpak.com|PikPak|PikPak
pinduoduo.com|拼多多|Pinduoduo,拼多多
pingan.com|平安|PingAn,平安
pinterest.com|Pinterest|Pinterest
pixhost.to|PixHost图片|PixHost,PixHost图片
pixiv.net|Pixiv|Pixiv
pixnet.cc|痞客邦|Pixnet,痞客邦
playcover.io|PlayCover游戏运行|PlayCover,PlayCover游戏运行
playstation.com|PlayStation|PlayStation
plex.tv|Plex媒体服务器|Plex,Plex媒体服务器
pluto.tv|Pluto TV|PlutoTV,Pluto TV
pocketcasts.com|Pocket Casts|PocketCasts,Pocket Casts
poe.com|Poe AI|Poe,Poe AI
polocloud.net|PoloCloud|PoloCloud
polymer-project.org|Google Polymer|Polymer,Google Polymer
polyu.edu.hk|香港理工|PolyU,香港理工
polyv.net|Polyv视频云|Polyv,Polyv视频云
postimages.org|PostImages图片|PostImages,PostImages图片
potato.im|Potato Chat|PotatoChat,Potato Chat
pptv.com|PPTV|PPTV
primevideo.com|Prime Video|PrimeVideo,Prime Video
progress.com|Progress软件|Progress,Progress软件
pjsekai.sega.jp|世界计划音游|ProjectSekai,世界计划音游
proquest.com|ProQuest学术|ProQuest,ProQuest学术
proton.me|ProtonMail|Protonmail,ProtonMail
psbc.com|中国邮政储蓄银行|PSBC,中国邮政储蓄银行
pstorage.space|PStorage云存储|PStorage,PStorage云存储
pubg.com|PUBG绝地求生|PUBG,PUBG绝地求生
pugpig.com|Pugpig出版|Pugpig,Pugpig出版
cygames.co.jp|公主连结|Purikonejp,公主连结
python.org|Python|Python
qcc.com|企查查|QCC,企查查
qianxin.com|奇安信|QiAnXin,奇安信
qimao.com|七猫小说|QiMao,七猫小说
qingcloud.com|青云QingCloud|QingCloud,青云QingCloud
qingting.fm|蜻蜓 FM|QingTingFM,蜻蜓 FM
qiniu.com|七牛云|QiNiuYun,七牛云
qixin.com|企查宝|QiXin,企查宝
qnap.com|威联通QNAP|QNAP,威联通QNAP
qobuz.com|Qobuz|Qobuz
qt.io|Qt跨平台框架|Qt,Qt跨平台框架
qualcomm.com|高通|Qualcomm,高通
quantil.com|Quantil CDN|Quantil,Quantil CDN
synology.com|QuickConnect|QuickConnect
quora.com|Quora|Quora
qwant.com|Qwant搜索|Qwant,Qwant搜索
qweather.com|和风天气|QWeather,和风天气
radiko.jp|Radiko日本电台|Radiko,Radiko日本电台
raiffeisenbank.ba|Raiffeisen银行|RaiffeisenBank,Raiffeisen银行
rakuten.com|乐天|Rakuten,乐天
rarbg.is|RARBG|Rarbg,RARBG
razer.com|雷蛇|Razer,雷蛇
rb.com|利洁时|RB,利洁时
readthedocs.org|Read the Docs 文档服务|ReadTheDocs,Read the Docs 文档服务,Read the Docs 文档
rea-group.com|REA房产|REAGroup,REA房产
realtype.co.jp|RealType字体|RealType,RealType字体
reddit.com|Reddit|Reddit
redis.io|Redis|Redis
redotpay.com|RedotPay支付|RedotPay,RedotPay支付
reg.com|REG.RU域名|REGru,REG.RU域名
renren.com|人人网|Renren,人人网
reuters.com|路透社|Reuters,路透社
riotgames.com|Riot Games|Riot,Riot Games
roblox.com|Roblox|Roblox
rockstargames.com|Rockstar Games|Rockstar,Rockstar Games
roku.com|Roku流媒体|Roku,Roku流媒体
rsshub.app|RSSHub聚合工具|RSSHub,RSSHub聚合工具
rthk.hk|香港电台|RTHK,香港电台
ruanmei.com|软媒|RuanMei,软媒
ruby-lang.org|Ruby编程语言|Ruby,Ruby编程语言
ruby-china.org|Ruby China社区|RubyChina,Ruby China社区
rumble.com|Rumble视频|Rumble,Rumble视频
rust-lang.org|Rust 语言生态|Rust,Rust 语言生态
ruten.com.tw|露天拍卖|Ruten,露天拍卖
safepal.com|SafePal钱包|SafePal,SafePal钱包
salesforce.com|Salesforce|Salesforce
samsung.com|三星|Samsung,三星
sankei.com|产经新闻|Sankei,产经新闻
sb.sb|SB DNS服务|SB,SB DNS服务
scala-lang.org|Scala编程语言|Scala,Scala编程语言
scaleflex.com|Scaleflex|Scaleflex
schoopia.com|同学派|Schoopia,同学派
schwab.com|嘉信理财|Schwab,嘉信理财
webofscience.com|Web of Science|SCI,Web of Science
elsevier.com|ScienceDirect 科学文献|ScienceDirect,ScienceDirect 科学文献
sci-hub.ee|Sci-Hub学术|SciHub,Sci-Hub学术
scmp.com|南华早报|SCMP,南华早报
seasungames.com|西山居|Seasun,西山居
sectigo.com|Sectigo|Sectigo
segmentfault.com|思否开发者社区|SegmentFault,思否开发者社区
selectel.com|Selectel云|Selectel,Selectel云
sentry.io|Sentry 错误监控|Sentry,Sentry 错误监控
servicepipe.ru|ServicePipe|ServicePipe
sf-express.com|顺丰速运|SFExpress,顺丰速运
shanbay.com|扇贝|Shanbay,扇贝
mdvdns.com|上海聚效|ShangHaiJuXiao,上海聚效
shanling.com|山灵音响|Shanling,山灵音响
sharethis.com|ShareThis分享|ShareThis,ShareThis分享
sm.cn|神马|ShenMa,神马
chaoxing.com|世纪超星|ShiJiChaoXing,世纪超星
senseagro.com|识农智能科技|ShiNongZhiKe,识农智能科技,识农智能
shopee.com|Shopee|Shopee
shopify.com|Shopify|Shopify
showtime.com|Showtime流媒体|Showtime,Showtime流媒体
signal.org|Signal|Signal
sina.com.cn|新浪|Sina,新浪
singtao.com|星岛日报|SingTaoNews,星岛日报
apple.com|Siri|Siri
sitepoint.com|SitePoint|SitePoint
skillshare.com|Skillshare|Skillshare
sky.com|Sky|Sky
sky.com|Sky GO|SkyGO,Sky GO
slack.com|Slack|Slack
sling.com|Sling TV|Sling,Sling TV
smartone.com|数码通|SmarTone,数码通
smzdm.com|什么值得买|SMZDM,什么值得买
snapchat.com|Snapchat|Snap,Snapchat
snk-corp.co.jp|SNK游戏|SNK,SNK游戏
snodehome.com|SNode智能家居|SNodeHome,SNode智能家居
softbank.jp|软银|SoftBank,软银
sogou.com|搜狗|Sogou,搜狗
sohu.com|搜狐|Sohu,搜狐
sony.com|索尼|Sony,索尼
fang.com|搜房|SouFang,搜房
soundcloud.com|SoundCloud|SoundCloud
sourceforge.net|SourceForge|SourceForge
sr.ht|SourceHut代码托管|SourceHut,SourceHut代码托管
spacemail.com|SpaceMail邮件|SpaceMail,SpaceMail邮件
spaceship.com|Spaceship域名|Spaceship,Spaceship域名
spacex.com|SpaceX|SpaceX
sparkmailapp.com|Spark|Spark
speedtest.net|Speedtest|Speedtest
spiceworks.com|Spiceworks社区|Spiceworks,Spiceworks社区
spotify.com|Spotify|Spotify
springer.com|Springer学术|Springer,Springer学术
squareup.com|Square支付|SquareUp,Square支付
sslcom.cn|SSL.com证书|SSLCom,SSL.com证书
stackoverflow.com|Stack Exchange|Stackexchange,Stack Exchange
stackpath.com|StackPath CDN|StackPath,StackPath CDN
stage1st.com|Stage1st论坛|Stage1st,Stage1st论坛
sc.com|渣打银行|StandardChartered,渣打银行
starbucks.com|星巴克|Starbucks,星巴克
starfieldtech.com|Starfield SSL|StarfieldTech,Starfield SSL
starplus.com|Star+流媒体|StarPlus,Star+流媒体
startpage.com|Startpage搜索|Startpage,Startpage搜索
starworldgames.com|StarWorld游戏平台|StarWorld,StarWorld游戏平台,StarWorld游戏
staticfile.net|Staticfile前端CDN|StaticFile,Staticfile前端CDN
store.steampowered.com|Steam|Steam
store.steampowered.com|Steam中国|SteamCN,Steam中国
steamunlocked.net|SteamUnlocked游戏资源|SteamUnlocked,SteamUnlocked游戏资源
steemit.com|Steemit|Steemit
sto.cn|申通快递|STOExpress,申通快递
straitsx.com|StraitsX支付|StraitsX,StraitsX支付
streamable.com|Streamable视频|Streamable,Streamable视频
strepsils.at|Strepsils润喉|Strepsils,Strepsils润喉
stripe.com|Stripe 支付服务|Stripe,Stripe 支付服务,Stripe 支付
sublimetext.com|Sublime Text|SublimeText,Sublime Text
sumkoo.com|数木科技|SumKoo,数木科技
suning.com|苏宁|SuNing,苏宁
supercell.com|Supercell|Supercell
suruga-ya.com|駿河屋|SurugaYa,駿河屋
svp-team.com|SVP视频增强|SVP,SVP视频增强
swift.org|Swift|Swift
swisssign.com|SwissSign证书|SwissSign,SwissSign证书
symantec.com|赛门铁克证书|SymantecPKI,赛门铁克证书,赛门铁克
synology.com|群晖|Synology,群晖
qianqian.com|太合音乐|TaiheMusic,太合音乐
taikang.com|泰康|TaiKang,泰康
tailscale.com|Tailscale 组网|Tailscale,Tailscale 组网
skyking.com.tw|台湾好|TaiWanGood,台湾好
take2games.com|Take-Two Interactive|TakeTwo,Take-Two Interactive
taomee.com|淘米|Taomee,淘米
taptap.cn|TapTap|TapTap
target.com|Target零售|Target,Target零售
taylorfrancis.com|Taylor&Francis|TaylorFrancis,Taylor&Francis
tcl.com|TCL|TCL
teambition.com|Teambition|Teambition
teamspeak.com|TeamSpeak语音通讯|TeamSpeak,TeamSpeak语音通讯
teamviewer.com|TeamViewer|TeamViewer
technogym.com|Technogym健身|Technogym,Technogym健身
techtimes.com|TechTimes|TechTimes
telegram.org|Telegram|Telegram
qq.com|腾讯|Tencent,腾讯
tencentcloud.com|腾讯云计算|TencentCloud,腾讯云计算
qq.com|腾讯开发服务|TencentDev,腾讯开发服务,腾讯开发
qq.com|腾讯英雄联盟手游|TencentLoLMobile,腾讯英雄联盟手游
qq.com|腾讯音乐娱乐|TencentTME,腾讯音乐娱乐
v.qq.com|腾讯视频|TencentVideo,腾讯视频
tendcloud.com|腾云数据|TendCloud,腾云数据
pan.baidu.com|TeraBox|TeraBox
termux.com|Termux终端|Termux,Termux终端
tesla.com|特斯拉|Tesla,特斯拉
apple.com|TestFlight|TestFlight
latex-project.org|TeX排版|TeX,TeX排版
tgbus.com|电玩巴士|TGBus,电玩巴士
theguardian.com|卫报|TheGuardian,卫报
linux.org|Linux基金会|TheLinuxFoundation,Linux基金会
thesun.co.uk|太阳报|TheSun,太阳报
thetimes.co.uk|泰晤士报|TheTimes,泰晤士报
thetype.com|TheType字体|TheType,TheType字体
reuters.com|汤森路透|ThomsonReuters,汤森路透
threads.net|Threads社交|Threads,Threads社交
tiancity.com|天畅网络|TianCity,天畅网络
kankan.com|天天看看|TianTianKanKan,天天看看
6rencn.com|天威诚信|TianWeiChengXin,天威诚信
tianya.cn|天涯社区|TianYaForum,天涯社区
tidal.com|TIDAL|TIDAL
tidelift.com|Tidelift赞助|Tidelift,Tidelift赞助
itigerup.com|老虎证券|TigerFintech,老虎证券
tiktok.com|TikTok|TikTok
timeweb.com|Timeweb托管|Timeweb,Timeweb托管
themoviedb.org|TMDB 影视数据库|TMDB,TMDB 影视数据库
tmtpost.com|钛媒体|TMTPost,钛媒体
tokyo-sports.co.jp|东京体育|TokyoSports,东京体育
tonec.com|IDM下载器|Tonec,IDM下载器
ly.com|同程|TongCheng,同程
thetrackernetwork.com|Tracker游戏统计|TrackerNetwork,Tracker游戏统计
trae.ai|Trae AI 编程|Trae,Trae AI 编程
translatewiki.net|Translatewiki|TranslateWiki,Translatewiki
trello.com|Trello 项目管理|Trello,Trello 项目管理
trustasia.com|天威诚信证书|TrustAsia,天威诚信证书,天威诚信
trustwave.com|Trustwave安全|Trustwave,Trustwave安全
tubi.tv|Tubi流媒体|Tubi,Tubi流媒体
tumblr.com|Tumblr|Tumblr
tuta.com|Tuta 加密邮件|Tutanota,Tuta 加密邮件
tvb.com|TVB|TVB
thetvdb.com|TVDB 影视数据库|TVDB,TVDB 影视数据库
tver.jp|TVer|TVer
twca.com.tw|TWCA证书|TWCA,TWCA证书
twilio.com|Twilio通信|Twilio,Twilio通信
twitch.tv|Twitch|Twitch
twitter.com|Twitter|Twitter
adobe.com|Adobe Fonts|Typekit,Adobe Fonts
typenetwork.com|TypeNetwork字体|TypeNetwork,TypeNetwork字体
typography.com|Typography字体|Typography,Typography字体
u17.com|有妖气|U17,有妖气
uber.com|Uber|Uber
ubisoft.com|育碧|UBI,育碧
ubisoft.com|育碧游戏|Ubisoft,育碧游戏
ubuntu.com|Ubuntu|Ubuntu
ubuntukylin.com|优麒麟|UbuntuKylin,优麒麟
uc.cn|UC浏览器|UC,UC浏览器
ucloud.cn|优刻得|UCloud,优刻得
udacity.com|Udacity教育|Udacity,Udacity教育
udemy.com|Udemy 在线课程|Udemy,Udemy 在线课程
umeng.com|友盟+|Umeng,友盟+
unionpay.com|中国银联|UnionPay,中国银联
unity.cn|Unity|Unity
liv.ac.uk|利物浦大学|UOLiv,利物浦大学
upyun.com|又拍云|UPYun,又拍云
usersdrive.com|UsersDrive文件托管|UsersDrive,UsersDrive文件托管
uug22.com|UU游戏语音|UUChat,UU游戏语音
v8.dev|V8 JavaScript引擎|V8,V8 JavaScript引擎
vancl.com|凡客|Vancl,凡客
vanish.at|Vanish衣物护理|Vanish,Vanish衣物护理
vaptcha.com|Vaptcha验证|Vaptcha,Vaptcha验证
veet.com|Veet脱毛|Veet,Veet脱毛
vercel.com|Vercel|Vercel
verisign.com|Verisign|Verisign
verizon.com|Verizon|Verizon
vgtime.com|VGTime游戏资讯|VGTime,VGTime游戏资讯
vidol.tv|Vidol TV|VidolTV,Vidol TV
vikacg.com|VikACG|VikACG
viki.com|Viki|Viki
vimeo.com|Vimeo|Vimeo
vip.com|唯品会|VipShop,唯品会
visa.com|VISA|VISA
visual-arts.jp|Visual Arts游戏|VisualArts,Visual Arts游戏
viu.com|Viu视频|Viu,Viu视频
viu.tv|ViuTV|ViuTV
vivo.com|vivo|Vivo,vivo
vk.com|VK|VK
vmware.com|VMware虚拟化|VMware,VMware虚拟化
volcengine.com|火山引擎|Volcengine,火山引擎
theverge.com|Vox Media|Voxmedia,Vox Media
vrcdn.cloud|VRCDN直播|VRCDN,VRCDN直播
vrchat.com|VRChat社交|VRChat,VRChat社交
vultr.com|Vultr云服务器|Vultr,Vultr云服务器
wallhaven.cc|Wallhaven壁纸|Wallhaven,Wallhaven壁纸
walmart.com|Walmart|Walmart
wanfangdata.com.cn|万方数据|WanFang,万方数据
wangsu.com|网宿科技|WangSuKeJi,网宿科技
onethingcloud.com|网心科技|WangXinKeJi,网心科技
daxianglingke.com|玩咖欢聚|WanKaHuanJu,玩咖欢聚
wanmei.com|完美世界|WanMeiShiJie,完美世界
wargaming.net|Wargaming游戏|WarGaming,Wargaming游戏
wasu.cn|华数传媒|Wasu,华数传媒
wbgames.com|WB Games|WBGames,WB Games
weathercn.com|华风天气|WeatherCN,华风天气
archive.org|网络存档|WebArchive,网络存档
webex.com|WebEx会议|WebEx,WebEx会议
webtype.com|WebType字体|WebType,WebType字体
weixin.qq.com|微信|WeChat,微信
weibo.com|微博|Weibo,微博
weiphone.net|威锋网|WeiPhone,威锋网
dicom365.com|微至云动|WeiZhiYunDong,微至云动
sojump.com|问卷星|WenJuanXing,问卷星
wenshushu.cn|文叔叔传输|WenShuShu,文叔叔传输
westerndigital.com|西部数据|Westerndigital,西部数据
wetv.vip|WeTV|WeTV
whatsapp.com|WhatsApp|Whatsapp,WhatsApp
wholefoods.com|Whole Foods|WholeFoods,Whole Foods
whoosh.bike|Whoosh出行|Whoosh,Whoosh出行
wifi.com|WiFi万能钥匙|WiFiMaster,WiFi万能钥匙
moegirl.org.cn|中文百科|WikiCN,中文百科
wikidot.com|Wikidot|WikiDot,Wikidot
wikihow.com|WikiHow百科|WikiHow,WikiHow百科
wikimedia.org|维基媒体|Wikimedia,维基媒体
wikipedia.org|维基|Wikipedia,维基
wildberries.ru|Wildberries|Wildberries
riotgames.com|英雄联盟手游|WildRift,英雄联盟手游
windsurf.com|Windsurf AI 编程|Windsurf,Windsurf AI 编程
windy.com|Windy 天气预报与可视化平台|Windy,Windy 天气预报与可视化平台,Windy 天气预报与可视化
wise.com|Wise汇款|Wise,Wise汇款
wisekey.com|WISeKey安全|WISeKey,WISeKey安全
wish.com|Wish电商|Wish,Wish电商
wistia.com|Wistia视频|Wistia,Wistia视频
wix.com|WIX|WIX
wolai.com|我来|WoLai,我来
woolite.com|Woolite洗涤|Woolite,Woolite洗涤
wordpress.com|WordPress|Wordpress,WordPress
wps.cn|WPS Office|WPS,WPS Office
wsj.com|华尔街日报|WSJ,华尔街日报
x5.ru|X5零售|X5,X5零售
xbox.com|Xbox|Xbox
xd.com|XD设计社区|XD,XD设计社区
xda-developers.com|XDA开发者社区|XDA,XDA开发者社区
xedge.cc|XEdge加速|XEdge,XEdge加速
xiami.com|虾米音乐|XiamiMusic,虾米音乐
goofish.com|闲鱼|XianYu,闲鱼
xiaoheihe.cn|小黑盒|XiaoHeihe,小黑盒
xiaohongshu.com|小红书|XiaoHongShu,小红书
mi.com|小米|XiaoMi,小米
mi.com|小米 AI|XiaomiAI,小米 AI
xiaoyuzhoufm.com|小宇宙播客|XiaoYuZhou,小宇宙播客
ctrip.com|携程|XieCheng,携程
ximalaya.com|喜马拉雅|XiMaLaYa,喜马拉雅
xtom.com|xTom服务器|XTom,xTom服务器
100tal.com|学而思|XueErSi,学而思
xueqiu.com|雪球|XueQiu,雪球
xunlei.com|迅雷|Xunlei,迅雷
yahoo.com|Yahoo|Yahoo
yandex.com|Yandex|Yandex
ycombinator.com|Y Combinator|YCombinator,Y Combinator
yixia.com|一下科技|YiXiaKeJi,一下科技
yizhibo.com|易直播|YiZhiBo,易直播
ynet.com|Ynet传媒|YNet,Ynet传媒
ynoproject.net|Yno同人游戏|YnoProject,Yno同人游戏,Yno同人
yokaverse.com|姚记乐元素|Yokaverse,姚记乐元素
yomiuri.co.jp|读卖新闻|Yomiuri,读卖新闻
yo-star.com|Yostar游戏|YoStar,Yostar游戏
youku.com|优酷|Youku,优酷
youmengchuangxiang.com|游梦创想|YouMengChuangXiang,游梦创想
youmind.com|YouMind|YouMind
youtube.com|YouTube|YouTube
music.youtube.com|YouTube Music|YouTubeMusic,YouTube Music
youzan.com|有赞|YouZan,有赞
ytoglobal.com|圆通速递|YTOExpress,圆通速递
yuanbei.biz|圆贝信息|YuanBei,圆贝信息
yuanfudao.com|猿辅导|YuanFuDao,猿辅导
yuketang.cn|雨课堂|YuKeTang,雨课堂
yundaex.com|韵达快递|YundaExpress,韵达快递
mogecloud.com|云帆加速|YunFanJiaSu,云帆加速
yy.com|YY 直播|YY,YY 直播
rr.tv|人人影视|YYeTs,人人影视
zaobao.com|联合早报|Zaobao,联合早报
zhibo8.com|直播吧|ZB,直播吧
zdns.cn|国家工程研究中心|ZDNS,国家工程研究中心
zee.com|Zee|Zee
zeetv.com|Zee TV|ZeeTV,Zee TV
zendesk.com|Zendesk|Zendesk
zeplin.dev|Zeplin设计交付|Zeplin,Zeplin设计交付
ireader.com|掌阅|ZhangYue,掌阅
zhihu.com|知乎|Zhihu,知乎
zhiyinmanke.com|知音漫客|ZhiYinManKe,知音漫客
sinopec.com|中国石化|ZhongGuoShiHua,中国石化
cloudsee.com|中维世纪|ZhongWeiShiJi,中维世纪
zhuanzhuan.com|转转|ZhuanZhuan,转转
zbj.com|猪八戒|ZhuBaJie,猪八戒
ziroom.com|自如|Ziroom,自如
zoho.com|Zoho|Zoho
zoom.us|Zoom 视频会议|Zoom,Zoom 视频会议
zotero.org|Zotero 文献管理|Zotero,Zotero 文献管理
zscaler.com|Zscaler安全|Zscaler,Zscaler安全
zte.com.cn|中兴通讯|ZTE,中兴通讯
zto.com|中通快递|ZTOExpress,中通快递
zuoyebang.com|作业帮|ZuoYeBang,作业帮
zynga.com|Zynga社交游戏|Zynga,Zynga社交游戏,Zynga社交
`;


// Apps and projects with their own identity, including modules whose titles use
// localized names. Sources are the module's MITM hostname or its published icon.

// Fixed local icons from yfamily metadata and its published icon collection.
// Only the three known resource directories can select these cached assets.
const RESOURCE_YFAMILY_ICONS = Object.freeze({
  "1blocker": [
    "assets/icons/yfamily-538553753dc6586d.png",
    "1blocker"
  ],
  "7dong": [
    "assets/icons/yfamily-3448f753a3b038c6.png",
    "7动"
  ],
  "absqgs": [
    "assets/icons/yfamily-fcadca06c5087b68.png",
    "阿布睡前故事"
  ],
  "accu": [
    "assets/icons/yfamily-627dd0437a6d1e1f.png",
    "accuweather解锁"
  ],
  "adblock": [
    "assets/icons/yfamily-ed4566a4a01e56c4.png",
    "AdBlock"
  ],
  "adguard": [
    "assets/icons/yfamily-0032fc4f67619597.png",
    "AdGuard"
  ],
  "adlite": [
    "assets/icons/yfamily-e4c05fdd88c03f29.png",
    "去广告轻量版"
  ],
  "adultra": [
    "assets/icons/yfamily-e4c05fdd88c03f29.png",
    "去广告融合版ultra"
  ],
  "adultramax": [
    "assets/icons/yfamily-e4c05fdd88c03f29.png",
    "去广告融合版ultra max"
  ],
  "adultraplus": [
    "assets/icons/yfamily-e4c05fdd88c03f29.png",
    "去广告融合版ultra+"
  ],
  "agenda": [
    "assets/icons/yfamily-579389fbefdadf73.png",
    "Agenda"
  ],
  "ai": [
    "assets/icons/yfamily-22f73942edd20145.png",
    "AI换脸秀"
  ],
  "alarmy": [
    "assets/icons/yfamily-8019bf2edeb6f8b8.png",
    "alarmy"
  ],
  "aliyun": [
    "assets/icons/yfamily-b682790aec82ec43.png",
    "阿里云盘签到"
  ],
  "aloha": [
    "assets/icons/yfamily-ce6385748eb432c2.png",
    "aloha"
  ],
  "amj": [
    "assets/icons/yfamily-c8d9cca80fb5d7d9.png",
    "爱美剧"
  ],
  "apowersoft": [
    "assets/icons/yfamily-557f4b0af18b97aa.png",
    "傲软抠图会员"
  ],
  "appraven": [
    "assets/icons/yfamily-1fd0c0956791b477.png",
    "appraven"
  ],
  "aptv": [
    "assets/icons/yfamily-0a1d7b068401039d.png",
    "APTV"
  ],
  "aqc": [
    "assets/icons/yfamily-32335771309f8ce2.png",
    "爱企查"
  ],
  "arpdfbj": [
    "assets/icons/yfamily-57cf69845051b5e9.png",
    "傲软PDF编辑"
  ],
  "artp": [
    "assets/icons/yfamily-8cadf04317cf386e.png",
    "傲软投屏"
  ],
  "atc": [
    "assets/icons/yfamily-56ade35ff387773d.png",
    "爱提词"
  ],
  "atlcz": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "凹凸啦查妆"
  ],
  "audiomack": [
    "assets/icons/yfamily-b8c17342bb0e6ffc.png",
    "audiomack"
  ],
  "axtq": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "安心天气"
  ],
  "azj": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "爱证件"
  ],
  "b612": [
    "assets/icons/yfamily-3dbe3818d867be46.png",
    "b612相机"
  ],
  "baiducloud": [
    "assets/icons/yfamily-87c3abf18bce4263.png",
    "百度云倍速"
  ],
  "baimiao": [
    "assets/icons/yfamily-22e5e648ef4dd6e1.png",
    "白描"
  ],
  "bazaart": [
    "assets/icons/yfamily-f127d0973071832a.png",
    "bazaart"
  ],
  "bdsp": [
    "assets/icons/yfamily-3291c009039201fe.png",
    "布丁锁屏"
  ],
  "bdwk": [
    "assets/icons/yfamily-d420554a674106c2.png",
    "百度文库"
  ],
  "bedtime-fan": [
    "assets/icons/yfamily-41582116830c42e1.png",
    "bedtime fan"
  ],
  "bedtimefan": [
    "assets/icons/yfamily-41582116830c42e1.png",
    "BedtimeFan助眠风扇"
  ],
  "beelinguapp": [
    "assets/icons/yfamily-59c765e534302323.png",
    "Beelinguapp"
  ],
  "bfs": [
    "assets/icons/yfamily-3266a55a9618de07.png",
    "BingAI for Safari"
  ],
  "bgds": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "表格大师"
  ],
  "bili": [
    "assets/icons/yfamily-3085196f1a36cc5d.png",
    "bilibili HD"
  ],
  "biliad": [
    "assets/icons/yfamily-df3e40b95cf5407b.png",
    "bilibili NoAD"
  ],
  "bodian": [
    "assets/icons/yfamily-0dd003ab41f21abe.png",
    "波点音乐"
  ],
  "boom": [
    "assets/icons/yfamily-2b0639609d140d8e.png",
    "BOOM"
  ],
  "bsxm": [
    "assets/icons/yfamily-01d92122e9b7da53.png",
    "博商小麦"
  ],
  "caixin": [
    "assets/icons/yfamily-64a00d8f0bb974d5.png",
    "财新文章解锁"
  ],
  "caiyun": [
    "assets/icons/yfamily-c1b46e7b15031c2a.png",
    "彩云天气"
  ],
  "calculator": [
    "assets/icons/yfamily-70425ca3e5c19e8f.png",
    "计算器HD"
  ],
  "calm": [
    "assets/icons/yfamily-02548b44d83a8e2e.png",
    "Calm解锁"
  ],
  "camscanner": [
    "assets/icons/yfamily-327adb29379ec83b.png",
    "扫描全能王"
  ],
  "cdzs": [
    "assets/icons/yfamily-402056c3dcc73053.png",
    "充电助手"
  ],
  "ceo": [
    "assets/icons/yfamily-a586c7b09dc00150.png",
    "CEO周课"
  ],
  "chic": [
    "assets/icons/yfamily-734e7a4f09903e01.png",
    "chic"
  ],
  "cjjl": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "超级简历"
  ],
  "clarity": [
    "assets/icons/yfamily-da5c846120f02842.png",
    "克拉壁纸"
  ],
  "clica": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "Clica"
  ],
  "collart": [
    "assets/icons/yfamily-6028814a598dc6ef.png",
    "collart"
  ],
  "colorwidgets": [
    "assets/icons/yfamily-3787cb55422010d6.png",
    "colorwidgets"
  ],
  "cp": [
    "assets/icons/yfamily-51305fe991f0bb71.png",
    "香哈菜谱大全"
  ],
  "cpp": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "车票票"
  ],
  "craft": [
    "assets/icons/yfamily-171d566d919463b5.png",
    "Craft"
  ],
  "cubox": [
    "assets/icons/yfamily-0cb8e3b4e603b9c6.png",
    "CUBOX"
  ],
  "currency": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "Currency"
  ],
  "cxs": [
    "assets/icons/yfamily-d21988625b69e609.png",
    "长相思"
  ],
  "czz": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "查妆妆"
  ],
  "daily-yoga": [
    "assets/icons/yfamily-e97b12e8dc5deca3.png",
    "DailyYoga解锁"
  ],
  "dailyyoga": [
    "assets/icons/yfamily-e97b12e8dc5deca3.png",
    "dailyyoga"
  ],
  "dalanjing": [
    "assets/icons/yfamily-646c33c4e304156d.png",
    "大蓝鲸"
  ],
  "danbo": [
    "assets/icons/yfamily-e56aa98324784e2d.png",
    "蛋啵"
  ],
  "darkroom": [
    "assets/icons/yfamily-bebfa2a5976612a6.png",
    "darkroom"
  ],
  "dayone": [
    "assets/icons/yfamily-1c056db184d720bf.png",
    "Day One"
  ],
  "ddsyxj": [
    "assets/icons/yfamily-5844eac8ebc58964.png",
    "叮叮水印相机"
  ],
  "dftz": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "倒放挑战"
  ],
  "dgjsj": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "电工计算器"
  ],
  "doc": [
    "assets/icons/yfamily-2e164b8f05ba4c24.png",
    "WPS稻壳会员"
  ],
  "documents": [
    "assets/icons/yfamily-09b842457b93f5e9.png",
    "Documents"
  ],
  "dofm": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "Dofm"
  ],
  "drafts": [
    "assets/icons/yfamily-4f4c95be1f17a7b0.png",
    "Drafts"
  ],
  "dsbj": [
    "assets/icons/yfamily-7fe7a6b20ef1aff0.png",
    "读书笔记"
  ],
  "dsj": [
    "assets/icons/yfamily-16fcb92dad573a17.png",
    "电视家"
  ],
  "duitang": [
    "assets/icons/yfamily-df80e2dd95d9a44c.png",
    "堆糖"
  ],
  "duoman": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "多漫"
  ],
  "dvd": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "DVD相机"
  ],
  "dyd": [
    "assets/icons/yfamily-7a8a16409505354a.png",
    "第一弹"
  ],
  "dzqj": [
    "assets/icons/yfamily-591a85171994d6e3.png",
    "电子请柬制作"
  ],
  "egdd": [
    "assets/icons/yfamily-2ea97a3908b54c66.png",
    "儿哥点点"
  ],
  "ego": [
    "assets/icons/yfamily-f128f5ecb151e195.png",
    "Ego Reader"
  ],
  "ellabook": [
    "assets/icons/yfamily-18461c4677d9cdd0.png",
    "ellabook"
  ],
  "emby": [
    "assets/icons/yfamily-66266e2e3f0725d8.png",
    "emby"
  ],
  "emmo": [
    "assets/icons/yfamily-31f83ce5ea657c92.png",
    "emmo"
  ],
  "emote": [
    "assets/icons/yfamily-98b5c7c59839f809.png",
    "Emote"
  ],
  "endel": [
    "assets/icons/yfamily-b536022943dc9e30.png",
    "Endel"
  ],
  "fabulous": [
    "assets/icons/yfamily-ff67cec06b92760b.png",
    "fabulous"
  ],
  "faintv": [
    "assets/icons/yfamily-c9ca1b05aa2ec534.png",
    "Faintv"
  ],
  "fanqie": [
    "assets/icons/yfamily-417e35e223583af5.png",
    "番茄小说"
  ],
  "fantastical": [
    "assets/icons/yfamily-772319b92328a4bf.png",
    "fantastical"
  ],
  "fileball": [
    "assets/icons/yfamily-a46485f36ccebb65.png",
    "Fileball"
  ],
  "fimo": [
    "assets/icons/yfamily-28fd881944c71955.png",
    "fimo"
  ],
  "flomo": [
    "assets/icons/yfamily-e3293a398ec62abf.png",
    "Flomo"
  ],
  "flowkey": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "Flowkey钢琴"
  ],
  "fnv": [
    "assets/icons/yfamily-b6498e9ce7be6c9f.png",
    "FitnessView"
  ],
  "fomz": [
    "assets/icons/yfamily-f096df6bee2ec552.png",
    "FoMz"
  ],
  "fyjh": [
    "assets/icons/yfamily-586283600d3e62e4.png",
    "飞鱼计划"
  ],
  "fyqnw": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "翻译全能王"
  ],
  "gddt": [
    "assets/icons/yfamily-269e23bf184c8a25.png",
    "高德地图去广告"
  ],
  "gdrj": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "工地记工"
  ],
  "gglqm": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "瓜瓜龙启蒙"
  ],
  "giftr": [
    "assets/icons/yfamily-07787acb449da6a8.png",
    "忆飞Gif解锁"
  ],
  "gql": [
    "assets/icons/yfamily-5a9eeac1d79c04b0.png",
    "过期啦"
  ],
  "grammarly": [
    "assets/icons/yfamily-f1679401e94744d0.png",
    "grammarly"
  ],
  "grow": [
    "assets/icons/yfamily-25d37ff0df45fe16.png",
    "grow"
  ],
  "gscdq": [
    "assets/icons/yfamily-04a0c5a46fef9574.png",
    "古诗词大全"
  ],
  "gsfc": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "故事飞船"
  ],
  "guga": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "GUGA一超级白板"
  ],
  "gzrj": [
    "assets/icons/yfamily-b1a21d9c54068d21.png",
    "格至日记"
  ],
  "happydays": [
    "assets/icons/yfamily-99527ce08d2c6bb2.png",
    "Happy:Days"
  ],
  "hbetgs": [
    "assets/icons/yfamily-18743b36fa829672.png",
    "汉堡儿童故事"
  ],
  "hbgc": [
    "assets/icons/yfamily-66b3e16cd9689df7.png",
    "海报工厂"
  ],
  "hbxw": [
    "assets/icons/yfamily-82718ceaa202fbea.png",
    "烘焙小屋"
  ],
  "histoday": [
    "assets/icons/yfamily-730e02fa09f1d723.png",
    "🎨磁贴·历史上的今天"
  ],
  "hkzx": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "慧考智学"
  ],
  "hsfs": [
    "assets/icons/yfamily-299ec4013fda4c18.png",
    "好事发生"
  ],
  "htetyy": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "海豚儿童英语"
  ],
  "htjzb": [
    "assets/icons/yfamily-36f1e2fe79526854.png",
    "海豚记账本"
  ],
  "https": [
    "assets/icons/yfamily-61d0eaf54fb47e16.png",
    "HTTPS抓包"
  ],
  "hx": [
    "assets/icons/yfamily-210c314d041f799b.png",
    "幻休"
  ],
  "hyperweb": [
    "assets/icons/yfamily-f2c6585bb32ee4f1.png",
    "hyperweb"
  ],
  "hyxc": [
    "assets/icons/yfamily-a7c7204668292201.png",
    "幻影相册"
  ],
  "hyxj": [
    "assets/icons/yfamily-fd106b4ab51924b6.png",
    "黄油相机"
  ],
  "hyzm": [
    "assets/icons/yfamily-3fcc027c363f3754.png",
    "绘影字幕"
  ],
  "hzk": [
    "assets/icons/yfamily-2cc0b8b9a6cff68f.png",
    "汇中考"
  ],
  "iconkiller": [
    "assets/icons/yfamily-52638017f2cbdba8.png",
    "iconKiller"
  ],
  "ilovepdf": [
    "assets/icons/yfamily-5fddb01280b7339b.png",
    "ilovepdf"
  ],
  "imuseum": [
    "assets/icons/yfamily-fae30db49c4ebecd.png",
    "imuseum"
  ],
  "invideo": [
    "assets/icons/yfamily-6ca3692116c15ce1.png",
    "invideo"
  ],
  "iscreen": [
    "assets/icons/yfamily-5be4f3d589ec31b1.png",
    "iScreen"
  ],
  "jfsp": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "减脂食谱"
  ],
  "jgjsq": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "建工计算器"
  ],
  "jianxun": [
    "assets/icons/yfamily-e9c3cb47e230bb8d.png",
    "简讯"
  ],
  "jibjab": [
    "assets/icons/yfamily-ff33af9c74794939.png",
    "jibjab"
  ],
  "jihu": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "记乎"
  ],
  "jjrj": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "极简日记"
  ],
  "jjsz": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "极简时钟"
  ],
  "jjyc": [
    "assets/icons/yfamily-efd53b0c7dab7661.png",
    "尽简衣橱"
  ],
  "jkyd": [
    "assets/icons/yfamily-de69582354891a38.png",
    "即刻运动"
  ],
  "jsgx": [
    "assets/icons/yfamily-82d3c0b20c1adfee.png",
    "精塾国学"
  ],
  "jssmy": [
    "assets/icons/yfamily-ac1658511bd4c204.png",
    "极速扫描仪"
  ],
  "judou": [
    "assets/icons/yfamily-89b92b4840bfab48.png",
    "句读"
  ],
  "jybg": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "简易表格"
  ],
  "jzdj": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "九州短剧"
  ],
  "keep": [
    "assets/icons/yfamily-f5c764370884b9e4.png",
    "Keep"
  ],
  "kepai": [
    "assets/icons/yfamily-95b024fbc2ea1c6d.png",
    "可拍"
  ],
  "kika": [
    "assets/icons/yfamily-2967e943bd9f7be6.png",
    "kika"
  ],
  "klx": [
    "assets/icons/yfamily-6a470b79cdc35664.png",
    "看理想"
  ],
  "kprj": [
    "assets/icons/yfamily-6b24825fb3152c90.png",
    "卡片日记"
  ],
  "kuaiying": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "快影"
  ],
  "kuwo-unlock": [
    "assets/icons/yfamily-ad7bbee7697fe742.png",
    "酷我音乐"
  ],
  "ky": [
    "assets/icons/yfamily-e34a40e34a2d74db.png",
    "咖映"
  ],
  "laika": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "徕卡水印相机"
  ],
  "lgtcq": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "灵敢提词器"
  ],
  "lgzj": [
    "assets/icons/yfamily-763b24f3e205c7be.png",
    "灵敢足迹"
  ],
  "lifeindex": [
    "assets/icons/yfamily-730e02fa09f1d723.png",
    "🎨磁贴·生活指数"
  ],
  "lifeviewer": [
    "assets/icons/yfamily-95efc6503c27a5b8.png",
    "Lifeviewer"
  ],
  "lightroom": [
    "assets/icons/yfamily-6fdfe3ea669c2d71.png",
    "lightroom"
  ],
  "lingokids": [
    "assets/icons/yfamily-d8e4629cc65b0717.png",
    "Lingokids"
  ],
  "ljtq": [
    "assets/icons/yfamily-85257820e4e570bf.png",
    "莉景天气"
  ],
  "ljy": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "蓝基因"
  ],
  "lls": [
    "assets/icons/yfamily-b07624a1b31ed7f4.png",
    "流利说·阅读"
  ],
  "lsdj": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "乐刷短剧"
  ],
  "ly": [
    "assets/icons/yfamily-6d972d3398decbd2.png",
    "来音智能陪练"
  ],
  "lyj": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "录音机"
  ],
  "lyzyb": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "录音专业版"
  ],
  "mbdt": [
    "assets/icons/yfamily-d68f1581d8dc8761.png",
    "目标地图"
  ],
  "mdsz": [
    "assets/icons/yfamily-7c3df48dbba89a20.png",
    "谜底时钟"
  ],
  "meipian": [
    "assets/icons/yfamily-a0c66f8a6cb0fd84.png",
    "美篇"
  ],
  "meistertask": [
    "assets/icons/yfamily-79773e34e46fb534.png",
    "meistertask"
  ],
  "meituxx": [
    "assets/icons/yfamily-b3e2b1721622a830.png",
    "美图秀秀"
  ],
  "memrise": [
    "assets/icons/yfamily-6c74d0c0cc6fa9df.png",
    "MEMRISE"
  ],
  "mht": [
    "assets/icons/yfamily-41c82b82a28a8cca.png",
    "漫画台"
  ],
  "mix": [
    "assets/icons/yfamily-dc254a07c8de09e7.png",
    "Mix Camera"
  ],
  "mjc": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "梦剧场"
  ],
  "mklwt": [
    "assets/icons/yfamily-6787eb7e8becc004.png",
    "马卡龙玩图"
  ],
  "mksp": [
    "assets/icons/yfamily-74d39a2a0a13cca7.png",
    "米克锁屏"
  ],
  "mojo": [
    "assets/icons/yfamily-2132e39010699c55.png",
    "mojo"
  ],
  "molycam": [
    "assets/icons/yfamily-d3eae14b96b3fb16.png",
    "molycam"
  ],
  "mondly": [
    "assets/icons/yfamily-5d3ae74a1dd390f7.png",
    "Mondly"
  ],
  "moneythings": [
    "assets/icons/yfamily-2aaf3ebef83055b4.png",
    "MoneyThings"
  ],
  "motivation": [
    "assets/icons/yfamily-4de1a54278cdd970.png",
    "Motivation"
  ],
  "movie": [
    "assets/icons/yfamily-29603059d282956a.png",
    "🎨磁贴·热映电影"
  ],
  "mtywj": [
    "assets/icons/yfamily-9d6750bf109a1b9b.png",
    "猫头鹰文件"
  ],
  "multisearch": [
    "assets/icons/yfamily-abec858cceef996e.png",
    "多重搜索"
  ],
  "musixmatch": [
    "assets/icons/yfamily-fda2751641f89d39.png",
    "musixmatch"
  ],
  "myfitnesspal": [
    "assets/icons/yfamily-584b372556298b56.png",
    "myfitnesspal"
  ],
  "myplate": [
    "assets/icons/yfamily-f8dabdbe8778eda7.png",
    "myplate"
  ],
  "netflix_rating": [
    "assets/icons/yfamily-a190c314b964c6e2.png",
    "奈飞评分+双字幕"
  ],
  "nfc": [
    "assets/icons/yfamily-8ff9cef5e36a0a7c.png",
    "NFC门禁卡公交卡"
  ],
  "nicegram": [
    "assets/icons/yfamily-07ea2ff39f71119e.png",
    "nicegram"
  ],
  "notability": [
    "assets/icons/yfamily-5c944c5fbf89e879.png",
    "notability"
  ],
  "now": [
    "assets/icons/yfamily-c72b9727f3eaa1c8.png",
    "Now冥想"
  ],
  "nt": [
    "assets/icons/yfamily-53fa0bd0efdc7cc6.png",
    "乃糖小组件"
  ],
  "nybz": [
    "assets/icons/yfamily-d5e34cb57015d099.png",
    "奶由壁纸"
  ],
  "oldroll": [
    "assets/icons/yfamily-63ec440d1f82028e.png",
    "oldroll"
  ],
  "onetodo": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "OneTodo"
  ],
  "paike": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "派客"
  ],
  "panda": [
    "assets/icons/yfamily-907272718b6b5f82.png",
    "Panda小组件"
  ],
  "pandora": [
    "assets/icons/yfamily-7a367634a9d95478.png",
    "pandora"
  ],
  "pdfviewer": [
    "assets/icons/yfamily-a43a8a04bd5f59a0.png",
    "PDF Viewer"
  ],
  "peak": [
    "assets/icons/yfamily-144da877ef97c7b8.png",
    "peak"
  ],
  "peiyin": [
    "assets/icons/yfamily-b5ed26d8fe910bfa.png",
    "配音"
  ],
  "peiyinxiu": [
    "assets/icons/yfamily-aa5b0502f2f5a398.png",
    "配音秀"
  ],
  "percento": [
    "assets/icons/yfamily-def37570945cf2e2.png",
    "Percento"
  ],
  "photomath": [
    "assets/icons/yfamily-1c9b8845de5d5b1c.png",
    "photomath"
  ],
  "photoroom": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "PhotoRoom"
  ],
  "photoshop": [
    "assets/icons/yfamily-206a015fb091f631.png",
    "photoshop Express"
  ],
  "piccollage": [
    "assets/icons/yfamily-e76743456c038e43.png",
    "piccollage"
  ],
  "picsart": [
    "assets/icons/yfamily-8dd88074a90ebe34.png",
    "picsart"
  ],
  "pillow": [
    "assets/icons/yfamily-e605db6278dcbbc7.png",
    "pillow"
  ],
  "pixelance": [
    "assets/icons/yfamily-66df0e4e3335f415.png",
    "Pixelance"
  ],
  "pixelcut": [
    "assets/icons/yfamily-cc20f7e140008884.png",
    "pixelcut"
  ],
  "planny": [
    "assets/icons/yfamily-3174dd18b60a2641.png",
    "Planny"
  ],
  "pocketlists": [
    "assets/icons/yfamily-c6d0e66dc107ddc8.png",
    "pocket lists"
  ],
  "polarr": [
    "assets/icons/yfamily-f3ad9660f2aac61d.png",
    "polarr"
  ],
  "ppx": [
    "assets/icons/yfamily-9e5f657c9c4e6fa5.png",
    "皮皮虾"
  ],
  "prettyup": [
    "assets/icons/yfamily-d69fcca5e719a55e.png",
    "PrettyUp"
  ],
  "price": [
    "assets/icons/yfamily-7dbb3f7686232c96.png",
    "历史价格"
  ],
  "proknockout": [
    "assets/icons/yfamily-61d7b3b4926f3302.png",
    "proknockout"
  ],
  "pthcs": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "普通话测试"
  ],
  "ptj": [
    "assets/icons/yfamily-7dff5ef8a177a63a.png",
    "拼图酱"
  ],
  "pure": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "Pure记账"
  ],
  "qbbj": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "千本笔记"
  ],
  "qifu": [
    "assets/icons/yfamily-2c9c3eec5c31bdb8.png",
    "起伏"
  ],
  "qj": [
    "assets/icons/yfamily-0990b63bf2d314a1.png",
    "钱迹"
  ],
  "qlfxq": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "情侣飞行棋"
  ],
  "qmxfs": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "全民幸福社"
  ],
  "qmxs": [
    "assets/icons/yfamily-2f409f33308c6cf5.png",
    "七猫小说"
  ],
  "qnhb": [
    "assets/icons/yfamily-d5b254c41a05bd1c.png",
    "青柠海报"
  ],
  "relens": [
    "assets/icons/yfamily-51436548e2639d81.png",
    "Relens"
  ],
  "retake": [
    "assets/icons/yfamily-ed55ec01a6f8b9b4.png",
    "Retake"
  ],
  "rmrb": [
    "assets/icons/yfamily-bcf1a5cce4b494e5.png",
    "人民日报去广告"
  ],
  "rq": [
    "assets/icons/yfamily-71393dad9aa3c7b2.png",
    "如期"
  ],
  "rrsp": [
    "assets/icons/yfamily-a99c9d0bffee3a06.png",
    "人人视频"
  ],
  "rsm": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "软眠眠"
  ],
  "rwws": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "瑞网微视"
  ],
  "rzxj": [
    "assets/icons/yfamily-cb87f21045ffec4e.png",
    "日杂相机"
  ],
  "sc": [
    "assets/icons/yfamily-eb2df34c10d4b369.png",
    "色采"
  ],
  "seven": [
    "assets/icons/yfamily-a6dbfe64a6d6fbf5.png",
    "7分钟HIIT运动"
  ],
  "sgsz": [
    "assets/icons/yfamily-06941aa3a45f4796.png",
    "时光手账"
  ],
  "sgx": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "时光序"
  ],
  "shadowlinkvpn": [
    "assets/icons/yfamily-61fe725e67b75e8f.png",
    "shadowlinkVPN"
  ],
  "sharp": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "Sharp Al"
  ],
  "sjsmy": [
    "assets/icons/yfamily-23d884ae0c1cb271.png",
    "手机扫描仪"
  ],
  "sjthly": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "手机通话录音机"
  ],
  "sketchar": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "Sketchar"
  ],
  "smallpdf": [
    "assets/icons/yfamily-791fbf22946fe213.png",
    "smallpdf"
  ],
  "smartai": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "Smart Al"
  ],
  "smbq": [
    "assets/icons/yfamily-7e3a453d28dd6144.png",
    "闪萌表情"
  ],
  "smwd": [
    "assets/icons/yfamily-39109a16303e569b.png",
    "石墨文档"
  ],
  "smxcgj": [
    "assets/icons/yfamily-a5574badba992dde.png",
    "私密相册管家"
  ],
  "sndd": [
    "assets/icons/yfamily-9b6a20646ba8c26e.png",
    "少年得到"
  ],
  "soda": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "SODA相机"
  ],
  "sorted": [
    "assets/icons/yfamily-12cf4b8844c85b8f.png",
    "Sorted"
  ],
  "soul": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "Soul"
  ],
  "soundcloud": [
    "assets/icons/yfamily-2039b2ecbbddcf6b.png",
    "soundcloud"
  ],
  "spark": [
    "assets/icons/yfamily-7e55027d3a76f36c.png",
    "Spark Mail"
  ],
  "spbj": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "视频编辑"
  ],
  "spjjsq": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "视频剪辑神器"
  ],
  "spotifyvip": [
    "assets/icons/yfamily-af656084c22d2409.png",
    "spotify"
  ],
  "ssa": [
    "assets/icons/yfamily-743b548a1da48a68.png",
    "SSA丝社"
  ],
  "ssti": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "刷刷题"
  ],
  "startingad": [
    "assets/icons/yfamily-e4c05fdd88c03f29.png",
    "去广告融合版"
  ],
  "stsq": [
    "assets/icons/yfamily-be745339cc6e4765.png",
    "搜图神器"
  ],
  "styleart": [
    "assets/icons/yfamily-83241626b2505973.png",
    "Styleart"
  ],
  "symbolab": [
    "assets/icons/yfamily-969e44856496b0de.png",
    "symbolab"
  ],
  "tangerine": [
    "assets/icons/yfamily-3af3c666040927f4.png",
    "tangerine"
  ],
  "tenpercent": [
    "assets/icons/yfamily-60c15fc0b71a9563.png",
    "tenpercent"
  ],
  "thly": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "通话录音"
  ],
  "thunder": [
    "assets/icons/yfamily-02dafbe015edab34.png",
    "迅雷"
  ],
  "tianqi": [
    "assets/icons/yfamily-730e02fa09f1d723.png",
    "🎨磁贴·天气"
  ],
  "tljp": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "套路键盘"
  ],
  "todo": [
    "assets/icons/yfamily-befc019435ae7592.png",
    "TODO清单"
  ],
  "tokcam": [
    "assets/icons/yfamily-ae05730b91b29ebe.png",
    "tok cam"
  ],
  "toonme": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "ToonMe卡通头像"
  ],
  "tpp": [
    "assets/icons/yfamily-7bea6caa64ee8037.png",
    "淘票票评分"
  ],
  "ttd": [
    "assets/icons/yfamily-b5e157613a8b516e.png",
    "天天豆"
  ],
  "ttts": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "天天跳绳"
  ],
  "tutu": [
    "assets/icons/yfamily-8b936335f1dac663.png",
    "图图记账"
  ],
  "usage": [
    "assets/icons/yfamily-c5d488a0d469ac13.png",
    "Usage"
  ],
  "varlens": [
    "assets/icons/yfamily-76308927feac4f8b.png",
    "Varlens"
  ],
  "vcus": [
    "assets/icons/yfamily-68fefc7f0091146b.png",
    "VCUS"
  ],
  "vista": [
    "assets/icons/yfamily-d7deb846ec470e8f.png",
    "vista看天下"
  ],
  "vivacut": [
    "assets/icons/yfamily-904d2cb979c87094.png",
    "Vivacut"
  ],
  "vn": [
    "assets/icons/yfamily-8adcfd98be7986ec.png",
    "VN视频剪辑"
  ],
  "vsco": [
    "assets/icons/yfamily-3badb01550e77a13.png",
    "vsco"
  ],
  "wakeyj": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "Wake瑜伽"
  ],
  "wallcraft": [
    "assets/icons/yfamily-e422ecb7c5ed859d.png",
    "wallcraft"
  ],
  "watchout": [
    "assets/icons/yfamily-f5c75c5305fb90bd.png",
    "Watchout"
  ],
  "wdfq": [
    "assets/icons/yfamily-def9798e3b87b894.png",
    "我的番茄"
  ],
  "wdqd": [
    "assets/icons/yfamily-53b625c40ece7f61.png",
    "豌豆清单"
  ],
  "wechatad": [
    "assets/icons/yfamily-776447676768a2b0.png",
    "微信公众号去广告"
  ],
  "wechatread": [
    "assets/icons/yfamily-c7d43d7784ca2649.png",
    "微信阅读积分兑换"
  ],
  "weiboad": [
    "assets/icons/yfamily-d2069bb0bac8a3b6.png",
    "微博去广告"
  ],
  "wfw": [
    "assets/icons/yfamily-ed59a152e155b0b0.png",
    "workout for women"
  ],
  "whqsy": [
    "assets/icons/yfamily-1ec7d9b3d0457a1a.png",
    "无痕去水印"
  ],
  "widgetsmith": [
    "assets/icons/yfamily-3e38ed91010af6ad.png",
    "widgetsmith"
  ],
  "wnbsq": [
    "assets/icons/yfamily-6ceeac177391e84d.png",
    "万能变声器"
  ],
  "wnds": [
    "assets/icons/yfamily-c010f6d173d97fd1.png",
    "网易蜗牛读书"
  ],
  "wnrjb": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "五年日记本"
  ],
  "wnyd": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "万源阅读"
  ],
  "wozi": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "喔知wozi背单词"
  ],
  "wps": [
    "assets/icons/yfamily-6e58abb96b25534b.png",
    "WPS"
  ],
  "wpzn": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "物品指南"
  ],
  "wscsds": [
    "assets/icons/yfamily-93f54f2e41355010.png",
    "网速测试大师"
  ],
  "wsgj": [
    "assets/icons/yfamily-b0fc0464e3416877.png",
    "网速管家"
  ],
  "wxts": [
    "assets/icons/yfamily-adbed9cea9ea3396.png",
    "微信听书"
  ],
  "xblxsx": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "小伴龙学数学"
  ],
  "xbst": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "小包搜题"
  ],
  "xcz": [
    "assets/icons/yfamily-01f97240d21b0678.png",
    "西窗烛"
  ],
  "xiaoying": [
    "assets/icons/yfamily-7e21ed33d33c8836.png",
    "小影"
  ],
  "xjd": [
    "assets/icons/yfamily-d1ec8ad874968fc1.png",
    "小决定"
  ],
  "xjsp": [
    "assets/icons/yfamily-8574a10d30dd5d4a.png",
    "香蕉视频"
  ],
  "xmind": [
    "assets/icons/yfamily-8cc9075c870e05b9.png",
    "xmind思维导图"
  ],
  "xmlyad": [
    "assets/icons/yfamily-d96dc48029ea2a6c.png",
    "喜马拉雅去广告"
  ],
  "xrk": [
    "assets/icons/yfamily-6acfae638ae70ead.png",
    "向日葵阅读"
  ],
  "xxg": [
    "assets/icons/yfamily-1285c526421e233a.png",
    "小习惯"
  ],
  "xxyh": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "小熊油耗"
  ],
  "xxyq": [
    "assets/icons/yfamily-49e60186d6189284.png",
    "小小优趣"
  ],
  "xykk": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "小鹦看看"
  ],
  "xyts": [
    "assets/icons/yfamily-29aaabbc1c739ecb.png",
    "新语听书"
  ],
  "xzj": [
    "assets/icons/yfamily-968e7e1a7bd1a9d2.png",
    "熊掌记"
  ],
  "xzjhz": [
    "assets/icons/yfamily-e1570e8bb6794b81.png",
    "小组件盒子"
  ],
  "xzwsdt": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "新知卫星地图"
  ],
  "yase": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "亚瑟浏览器"
  ],
  "yczjz": [
    "assets/icons/yfamily-b36c1ad76c5a68ba.png",
    "一寸证件照"
  ],
  "ydcd": [
    "assets/icons/yfamily-a526028bf5261976.png",
    "有道词典"
  ],
  "ydybj": [
    "assets/icons/yfamily-eb1f62132eba1fe3.png",
    "有道云笔记"
  ],
  "yitian": [
    "assets/icons/yfamily-2bbe8bfaad1b57c6.png",
    "一甜相机"
  ],
  "yiyan": [
    "assets/icons/yfamily-f39cc3af14c48576.png",
    "一言"
  ],
  "yjhl": [
    "assets/icons/yfamily-5e2de0a6f96aa24b.png",
    "一键换脸"
  ],
  "yjt2": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "易截图2"
  ],
  "ykb": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "医考帮"
  ],
  "ymjz": [
    "assets/icons/yfamily-6ba9790e54667b4a.png",
    "一木记账"
  ],
  "youshi": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "有诗"
  ],
  "ypjj": [
    "assets/icons/yfamily-86e236dcb6e0c582.png",
    "音频剪辑"
  ],
  "yqqc": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "一起欺词"
  ],
  "ysyk": [
    "assets/icons/yfamily-ea48b604fba0de70.png",
    "一书一课"
  ],
  "yunting": [
    "assets/icons/yfamily-e161d88901e21bc0.png",
    "云听"
  ],
  "ywnrj": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "一万年日记"
  ],
  "ywqpy": [
    "assets/icons/yfamily-f50e0f38baa2dfeb.png",
    "语文趣配音"
  ],
  "yzqds": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "柚子轻断食"
  ],
  "zebra": [
    "assets/icons/yfamily-71e96285e0ce5163.png",
    "斑马海报"
  ],
  "zhitiao": [
    "assets/icons/yfamily-de4ab33650247fda.png",
    "纸条"
  ],
  "zhsck": [
    "assets/icons/yfamily-04a0c5a46fef9574.png",
    "中华诗词库"
  ],
  "zjbj": [
    "assets/icons/yfamily-676785b8e58b1b1c.png",
    "指尖笔记"
  ],
  "zjsg": [
    "assets/icons/yfamily-f9cffe8c66ce65b5.png",
    "指尖时光"
  ],
  "zjzgqb": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "证件照高清版"
  ],
  "zmjh": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "朝暮计划"
  ],
  "znspkt": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "智能视频抠图"
  ],
  "znz": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "指南针GPS"
  ],
  "znzdw": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "指南针定位"
  ],
  "zt": [
    "assets/icons/yfamily-6ca5b51b9ef43dcb.png",
    "佐糖"
  ],
  "ztbl": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "真题伴侣"
  ],
  "ztc": [
    "assets/icons/yfamily-387f6ae04a6cd8bd.png",
    "字体册"
  ],
  "zxhdmx": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "真心话大冒险"
  ],
  "zymk": [
    "assets/icons/yfamily-49d105617220f812.png",
    "知音漫客"
  ],
  "zztx": [
    "assets/icons/yfamily-74fee3f877664f28.png",
    "杂志天下"
  ]
});

  registerResourceBrandData({
    registry: RESOURCE_BRAND_REGISTRY,
    catalog: RESOURCE_BRAND_CATALOG,
    yfamilyIcons: RESOURCE_YFAMILY_ICONS,
  });
})();
