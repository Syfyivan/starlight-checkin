import {WORLD_STOPS} from './world-stops.js';
import {PET_ITEMS,HEIRLOOM_OUTFITS,SUPPLY_TRAITS,STOP_DYE_DROPS,NATURAL_DYES} from './pet-catalog.js';

// Original activities, non-spoiler riddles, themed stamp routes, climate strategy, field logs and bespoke encounters.
export const TRAVEL_NOTES={
 'mogao':{theme:'culture',stamp:'石窟里的颜色',fact:'敦煌莫高窟开凿于鸣沙山东麓断崖，留存着跨越千年的佛教壁画与彩塑，也记录了丝绸之路的商旅往来。',question:'在莫高窟可以看到哪两种艺术作品？',choices:['壁画和雕塑','冰雕和沙雕','剪纸和刺绣'],answer:0,practice:'选一件小物，试着用画和捏两种方式表现它',minutes:15,midway:'沿着崖壁数洞口，数到一半被本子上画歪的飞天飘带逗笑了。等回去翻给你看。'},
 'terracotta-army':{theme:'culture',stamp:'陶俑的眉眼',fact:'秦始皇陵兵马俑以陶土烧制而成，坑中数千尊武士俑的脸型、发髻与神态几乎互不重复。',question:'仔细观察兵马俑，能发现什么？',choices:['每张脸都完全相同','不同陶俑的细节有差别','每个都骑着马'],answer:1,practice:'用相同的轮廓画三张脸，每张只改两个细节',minutes:10,midway:'在速写本上试了三种眉毛——同一张圆脸，换一对眉眼，神气就完全变了。'},
 'jiuzhaigou':{theme:'nature',stamp:'湖边的水声',fact:'九寨沟深藏岷山南麓，富含钙华的溪水在森林间汇成澄澈的海子、叠瀑与浅滩。',question:'哪一组景观可以在九寨沟看到？',choices:['沙丘和盐壳','火山和熔岩','湖泊和瀑布'],answer:2,practice:'画出平静和流动的水，各给它配一个声音',minutes:10,midway:'今天记了两种水声：溪水淌过石头的轻响，和瀑布落进深潭的哗啦声。'},
 'grand-canyon':{theme:'nature',stamp:'峡谷的岩层',fact:'科罗拉多河在数百万年间切穿高原岩床，露出层层叠叠的红褐色岩壁，勾勒出横跨亚利桑那的大峡谷。',question:'哪条河塑造了这座大峡谷？',choices:['科罗拉多河','多瑙河','黄河'],answer:0,practice:'用不同颜色的纸叠出岩层，画一条穿过它们的河',minutes:15,midway:'峡谷岩壁是一层一层叠上去的，我在每层旁边都点了色样，免得回去画乱顺序。'},
 'great-wall':{theme:'culture',stamp:'山脊上的城墙',fact:'长城并非一朝筑成，而是自春秋战国起陆续修筑、连接，延续至明代，绵延起伏于北方山脊与关隘之间。',question:'长城是怎样慢慢形成的？',choices:['一天建完','不同时期逐渐修建','只是一座城门'],answer:1,practice:'查一查长城的修建过程，画一条小时间线',minutes:15,midway:'顺着山脊慢慢走，远处的城墙在雾里弯成一道灰线。等回去给你看我描的小画。'},
 'fujian-tulou':{theme:'culture',stamp:'围坐的小院',fact:'福建土楼以夯土筑成高厚外墙，平面有圆也有方，数十户人家环绕中央天井共同起居。',question:'土楼的平面形状有什么特点？',choices:['只有三角形','只有圆形','有圆形，也有方形'],answer:2,practice:'画一个有中央院子的家，标出大家共享的地方',minutes:15,midway:'钻进一座热闹的大土楼转了一圈，差点绕回刚才进来的门洞，回去细细讲给你听。'},
 'lijiang':{theme:'culture',stamp:'流水小巷',fact:'丽江古城依玉龙雪山融水而建，三眼井与穿街水渠巧妙连通全城，木构民居融汇了纳西、白族与中原工艺。',question:'丽江古城的小巷里，有什么值得留意？',choices:['古老的供水系统','海底隧道','冰川洞穴'],answer:0,practice:'观察家附近的水流，画出它经过的路线',minutes:10,midway:'顺着石板巷听了一路流水，溪水拐了弯，路也跟着拐了弯，走起来特别清凉。'},
 'kyoto':{theme:'culture',stamp:'庭园的一角',fact:'京都建城于公元 794 年，千余年间留存下大量木构古寺、町屋与枯山水庭园。',question:'京都的重要文化特色包括什么？',choices:['木结构建筑与庭园','极地冰屋','沙漠岩画'],answer:0,practice:'看看一座庭园的照片，画出树、石头与小路的位置',minutes:15,midway:'在庭园木廊边坐了一会儿，看树影慢慢挪过白沙。不赶路的时候，院子里风声听得格外清楚。'},
 'taj-mahal':{theme:'culture',stamp:'云白色的屋顶',fact:'位于印度阿格拉的泰姬陵以白色大理石砌成，穹顶、尖塔与水池倒影呈现出严整的左右对称。',question:'泰姬陵最有代表性的建筑材料是什么？',choices:['冰块','白色大理石','竹子'],answer:1,practice:'找一张泰姬陵的照片，观察左右对称的地方',minutes:10,midway:'远远看见一座云白色的穹顶建筑，我在纸上先画了一半，打算回家对折出另一边。'},
 'quirigua':{theme:'culture',stamp:'石头上的故事',fact:'危地马拉的基里瓜遗址保存着高达数米的玛雅雕刻石碑与象形历法铭文，记录着古典期玛雅城邦的历史。',question:'基里瓜的石碑帮助人们了解哪种文明？',choices:['玛雅文明','古埃及文明','古希腊文明'],answer:0,practice:'查一个玛雅文明的小知识，用三句话写给未来的自己',minutes:15,midway:'草地里立着几块刻满花纹的高大石碑，风吹雨打这么多年，石面上的纹样依然清楚。'},
 'niokolo-koba':{theme:'nature',stamp:'河岸观察员',fact:'塞内加尔的尼奥科罗-科巴国家公园沿冈比亚河展开，兼具河岸密林与稀树草原，是羚羊、河马与百余种鸟类的栖息地。',question:'这个国家公园沿着哪条河流分布？',choices:['尼罗河','亚马孙河','冈比亚河'],answer:2,practice:'认识一种稀树草原动物，记下它的生活环境',minutes:15,midway:'放轻脚步躲在远远的树荫下看了会儿河岸动物，只记脚印不打扰它们。'},
 'los-glaciares':{theme:'nature',stamp:'蓝冰的小碎片',fact:'阿根廷冰川国家公园坐落于安第斯山南端，高耸冰壁缓缓推向冰川湖面，不时有蓝白色冰块崩落入水。',question:'冰川边缘落下的冰块可能去哪里？',choices:['飞向月球','进入湖中','变成火山'],answer:1,practice:'查一查冰川怎样形成，用图画解释给一个朋友',minutes:15,midway:'湖面漂着淡蓝色的碎冰块，我在本子上试了好几种浅蓝，准备带回去给你看。'}
};

export const TRAVEL_ROUTES=[['auto','让行囊带路'],['culture','逛逛人文小巷'],['nature','看看山野自然']];
export const GEAR_ROUTES={pet_tent:'nature',pet_lantern:'culture',pet_map:'culture',pet_sketchbook:'culture',pet_compass:'nature'};
export const ROUTE_NAMES={surprise:'随心漫游',culture:'人文小巷',nature:'山野自然'};
export function routeFor(choice,effects=[]){return choice==='auto'?(effects.map(e=>GEAR_ROUTES[e]).find(Boolean)||'surprise'):choice||'surprise';}

export const CLIMATE_LABELS={
  garden:{id:'garden',name:'庭园水乡',badge:'温润水乡',direction:'朝青瓦水巷与林间庭园走去…'},
  silk:{id:'silk',name:'丝路荒原',badge:'旷野古道',direction:'顺着干燥的风，往砂石古道与绿洲走去…'},
  island:{id:'island',name:'蔚蓝海湾',badge:'晴浪海岛',direction:'沿着海岸线，朝能听见潮声的港湾走去…'},
  alpine:{id:'alpine',name:'高山云林',badge:'云雾山林',direction:'顺着石阶往高处走，去云雾漫过的山林…'},
  polar:{id:'polar',name:'极地冰峡',badge:'冰雪极地',direction:'裹紧围巾，朝雪线和冰湖那头出发…'}
};

export const PLACE_CLIMATE={
  'kyoto':'garden','himeji':'garden','gyeongju':'garden','fujian-tulou':'garden','lijiang':'garden','dujiangyan':'garden','liangzhu':'garden','venice':'garden','bruges':'garden','krakow':'garden','kinderdijk':'garden','krumlov':'garden','ayutthaya':'garden',
  'mogao':'silk','terracotta-army':'silk','great-wall':'silk','samarkand':'silk','persepolis':'silk','petra':'silk','cappadocia':'silk','taj-mahal':'silk','giza':'silk','timbuktu':'silk','lalibela':'silk','zimbabwe':'silk','stonehenge':'silk','kakadu':'silk',
  'rome':'island','athens':'island','alhambra':'island','dubrovnik':'island','kilwa':'island','cartagena':'island','rapanui':'island','galapagos':'island','reef':'island','nanmadol':'island','halong':'island','socotra':'island','turkana':'island','niokolo-koba':'island','ngorongoro':'island',
  'jiuzhaigou':'alpine','huanglong':'alpine','wuyishan':'alpine','shirakawago':'alpine','yakushima':'alpine','hallstatt':'alpine','bernina':'alpine','machupicchu':'alpine','chichenitza':'alpine','quirigua':'alpine','mesaverde':'alpine','grand-canyon':'alpine','angkor':'alpine','borobudur':'alpine','iguazu':'alpine','madagascar':'alpine','tongariro':'alpine',
  'los-glaciares':'polar','banff':'polar','geirangerfjord':'polar','vatnajokull':'polar','fiordland':'polar'
};

export function packingCombos(effects=[]){
  const set=new Set(effects);
  const combos=[];
  if(set.has('pet_sketchbook')||set.has('pet_map'))combos.push({id:'sketch',badge:'写生速写',desc:'明信片会附上铅笔手稿笔触'});
  if(set.has('pet_tent')||set.has('pet_lantern')||set.has('pet_compass'))combos.push({id:'sky',badge:'追光观星',desc:'更容易拍到晨光、暮色或夜色'});
  if(set.has('pet_feast')||set.has('pet_bento')||set.has('pet_soup')||set.has('pet_cocoa')||set.has('pet_matcha')||set.has('pet_naan')||set.has('pet_gelato'))combos.push({id:'friend',badge:'分享野餐',desc:'更容易在路上遇见当地小动物'});
  const traits=effects.map(e=>SUPPLY_TRAITS[e]).filter(Boolean);
  if(traits.length===2){
    const shared=traits[0].climates.filter(c=>traits[1].climates.includes(c));
    if(shared.length){
      const cl=CLIMATE_LABELS[shared[0]];
      if(cl)combos.push({id:'climate_'+cl.id,badge:cl.badge+'合拍',desc:'行囊适合这片气候，更容易带回高星明信片'});
    }
  }
  return combos;
}

export function evaluatePackingStrategy(effects=[],route='auto'){
  const traits=effects.map(e=>SUPPLY_TRAITS[e]).filter(Boolean);
  const stamina=Math.max(1,...traits.map(t=>t.stamina||1));
  const lensTrait=traits.find(t=>t.lens);
  const lens=lensTrait?.lens||'classic';
  const lensName=lensTrait?.lensName||'绘本取景';
  const climates=[...new Set(traits.flatMap(t=>t.climates||[]))];
  const rangeLabel=stamina>=3?'远途长线':stamina===2?'中远山路':'近郊漫步';
  return {stamina,rangeLabel,lens,lensName,climates,combos:packingCombos(effects),route:routeFor(route,effects)};
}

export function packingHint(choice,effects=[]){
  const st=evaluatePackingStrategy(effects,choice);
  const base=(st.route==='surprise'?'这一趟随心走走':`这一趟偏向${ROUTE_NAMES[st.route]}`)+`（路程：${st.rangeLabel} · 画风：${st.lensName}）。会优先去没到过的地方，顺路收集当地植物染料。`;
  return st.combos.length?base+' 搭配效果：'+st.combos.map(c=>c.badge).join('、')+'。':base;
}

// Handcrafted non-spoiler riddles for all 36 world stops.
const WORLD_RIDDLES={
 'rome':['我在街角的拱门下停了停，把古广场与后来的尖顶分画在左右两页。','我把一张厚卡对折成两面，一面记共和时期的柱子，一面记后来的钟楼，同一条街刚好穿过折缝。'],
 'athens':['爬上山坡时风吹乱了画纸，我数着白色的石柱慢慢喘气。','我用硬纸折出了一排立柱和柱间透出的蓝天，一拉就能立在桌面上。'],
 'alhambra':['山丘上的花园一直在响着细细的水声，我顺着水渠走了一路。','我用青蓝铅笔在一张小方纸上描出宫苑池水流向花园的路线。'],
 'venice':['船桨轻轻拨开水面，两排房子的倒影晃成了彩色的波浪。','我剪了一张浅蓝色的小票根，上面印着水巷与尖头小船的记号。'],
 'stonehenge':['站在旷野的大石头旁，我一边数石块，一边抬头看太阳的方向。','我在圆圆的灰卡纸边缘画了一圈立石，中间留着待解的小问号。'],
 'bruges':['运河边的尖顶房子像排好的积木，画室窗台飘来颜料的味道。','我把今天见到的砖红、运河蓝和麦穗黄涂成了一条长长的试色纸。'],
 'krakow':['大广场上的鸽子飞起来时，我正忙着给卖布的摊位画遮阳棚。','我在巴掌大的纸上标出了广场中央和四面八方汇拢来的商路箭头。'],
 'dubrovnik':['海风吹过白色的城墙，老喷泉边有海鸥停下来歇脚。','我做了一枚双色书签，蓝色记海船，赭色记震后重修的石墙年份。'],
 'angkor':['树影与水池把石塔映成了双份，我在两座寺之间走了好久。','我剪了一枚分岔的小纸牌，一头指向护城河大寺，一头指向微笑石塔城。'],
 'borobudur':['顺着台阶一圈圈往上走，脚下的平台不知不觉从方变成了圆。','我把几张方纸片和圆纸片从大到小叠在一起，做成了一座掌心小塔。'],
 'himeji':['远远看见白鹭一样的屋顶，走近却在弯弯曲曲的坡道里绕了好几圈。','我在白卡纸上用虚线描出了那条绕了好几个弯才通往主楼的防卫小路。'],
 'petra':['穿过狭窄的峡谷裂缝，迎面突然亮起一整面玫瑰色的岩壁宫门。','我用软纸轻轻拓下石壁与雕刻立柱交界处的折角轮廓。'],
 'persepolis':['宽阔的石砌高台托着高高的柱子，站在台阶边觉得自己好小呀。','我用深浅两种土黄色画了一张横切图，标出哪里是天然山岩、哪里是人工砌台。'],
 'samarkand':['白天的蓝色圆顶在发光，到了晚上我又去天文台旧址数星星。','我装订了两页迷你小册，黄页记街市，深蓝页点满了观测过的星辰。'],
 'gyeongju':['青草坡和石塔安安静静地站在一起，我退后几步看整体，又凑近看花纹。','我把石塔轮廓和一角莲瓣浮雕轻轻拓在了同一张厚卡纸上。'],
 'ayutthaya':['河水绕着红砖老城，我对着高塔和地基猜想它从前热闹的模样。','我折了一张竖长条卡片，按年份写下建城、繁盛和留下遗迹的三段时光。'],
 'giza':['沙漠的风把细沙吹过石块，原来大三角旁边还守着好几座附属建筑。','我在牛皮纸上摆出大三角和周围祭庙、墓室的俯视位置。'],
 'lalibela':['这里的工匠不是往上垒石头，而是从整块红岩里一点点往下雕出屋顶。','我切下一片红泥色的纸板，把中间镂空成十字屋顶的俯视形状。'],
 'kilwa':['海浪拍着古港珊瑚石墙，我在海图上连起遥远海岸飘来的瓷片线索。','我画了一张带着帆影与碎瓷花纹的跨海路线小图。'],
 'timbuktu':['黄沙边缘的土筑学堂里格外阴凉，我想象着从前学生抄书的沙沙声。','我裁了一枚像旧书签一样的纸条，上面画着一盏小油灯和摊开的书卷。'],
 'zimbabwe':['高高的花岗岩石墙顺着地势弯出优美的弧度，一块灰浆也没有用。','我顺着石墙的弯曲剪了一把弧形纸尺，刚好能量出内陆古城的圆弧。'],
 'ngorongoro':['站在火山口高处往下望，草原、水泡子和远远走过的牧群都在同一幅画里。','我在浅绿卡纸上并排印下了野生动物蹄印和牧人草鞋的小脚印。'],
 'machupicchu':['云雾从山脊漫过来，一级级绿梯田像给陡峭大山缝好的衣褶。','我把绿卡纸反复正反折叠，拉出了一层层顺着山势往上的小台阶。'],
 'chichenitza':['阶梯金字塔四面都有长长的石阶，石雕上藏着不同地方传来的花纹。','我把两种不同风格的石雕纹样并排描在同一张比对小卡上。'],
 'mesaverde':['抬头看陡峭的砂岩崖壁，凹进去的避风石龛里竟然藏着整排石屋。','我画了一张上下两层的山崖立面卡，上层是台顶田地，下层是岩洞石屋。'],
 'cartagena':['加勒比海的暖风吹过老城墙，港口和彩色阳台之间有好多条小巷。','我折了一张一半画海湾帆影、一半画老城街巷的港口折页。'],
 'rapanui':['太平洋的浪花拍着岸边石台，高大的摩艾石像背朝大海静静站立。','我用深灰卡纸剪出了巨石像连同脚下石台一起站立的侧影。'],
 'iguazu':['还没看见瀑布，轰隆隆的水声和细密水雾已经把胡须打湿了。','我在防水蜡纸上用长短不一的蓝白线条记下了瀑布跌落的节奏。'],
 'galapagos':['两座火山岛隔海相望，岸边晒太阳的大海龟慢吞吞地眨了眨眼。','我画了一张分栏小表格，专门记录不同小岛上动物嘴巴与背甲的细微差别。'],
 'banff':['冰川融水把山间湖泊染成翡翠色，山顶页岩里居然还留着古海洋生物印痕。','我给山间找到的远古海洋印痕画了一枚带编号的博物馆小标签。'],
 'reef':['透过清澈的海水往下看，鹿角一样的珊瑚丛里有海龟轻轻游过去。','我把一张蓝卡纸折出四个小取景窗，每扇窗里都画了珊瑚礁里的邻居。'],
 'kakadu':['赭红色的岩石长廊避开了日晒，古老的岩画还留着当地先民讲述的故事。','我在红褐色纸签旁留出空白栏，记下岩画图案和想向当地人请教的问题。'],
 'nanmadol':['人工垒起的玄武岩小岛浮在浅海潟湖里，出门串门都得划小船穿过水道。','我用深灰小纸块贴在蓝纸上，拼出了水道纵横的人工岛群图。'],
 'tongariro':['云朵绕着火山锥转圈，山脚的向导轻声讲起毛利人与群山世代相伴的传说。','我做了一枚正反两面的山形签，正面画火山地貌，背面记文化故事。'],
 'dujiangyan':['江心的分水鱼嘴把奔腾的岷江一分为二，内江的水稳稳流向了远处的稻田。','我用深浅两条蓝线画出了江水分流、引向平原农田的路线图。'],
 'liangzhu':['在古老城址外围的水坝边，一粒小小的稻谷串起了五千年前的水乡生活。','我画了一张把外围高坝低坝、河道与金色稻田连在一起的小图。'],
 'huanglong':['山谷里的水池一层叠着一层，阳光照过来时每格水池都换了不同的蓝绿色。','我把薄荷绿、湖水蓝和浅鹅黄依次涂成一排圆弧，做成了一张山谷水色比对卡。'],
 'wuyishan':['坐上竹筏转过赤红色的山崖，九道弯里的水波声和岸边茶香一起飘了过来。','我在淡青色长纸签上描出弯弯曲曲的溪流波纹，反面压了一缕山间茶香。'],
 'shirakawago':['山谷里的木屋全都顶着像合起手掌一样的厚茅草大屋顶，一点也不怕冬天的雪。','我用厚牛皮纸对折出一座陡坡屋顶的小房子，轻轻一立就能稳稳站住。'],
 'yakushima':['古老的大杉树高得望不到顶，连树根和圆石头上都盖着软绵绵的绿苔藓。','我在深绿绒纸上点了一颗亮晶晶的透明水珠，记下千年森林清晨的湿润气息。'],
 'halong':['平静的海湾里长出了好多座青绿色的石灰岩小山峰，船影就在山影之间穿行。','我用浓淡三层青墨色剪出远近交叠的海上孤峰小书签。'],
 'cappadocia':['浅杏色的山谷里立着戴小石帽的奇特岩柱，岩壁上的小窗格像童话里的阁楼。','我画了一张戴着深色石帽的圆锥岩柱小卡，标出顶石替下方遮风挡雨的秘密。'],
 'geirangerfjord':['两边的陡峭山壁直直插进深蓝海湾，好几条银白瀑布从高处挂下来。','我做了一把竖长条纸尺，一侧画陡壁瀑布，一侧量海湾到山顶有多高。'],
 'vatnajokull':['脚下是黑色的火山砂，抬头却是蓝白冰原，夜里天边飘过一道淡绿极光。','我在深黑底卡上贴了一小片冰蓝折纸和一抹淡绿丝带。'],
 'hallstatt':['安静的湖面像一面擦亮的大镜子，把木屋阳台、尖顶和远山全都映成了双份。','我把湖畔木屋画在纸张上半截，对折压印出下半截对称的水中倒影，旁边附了一粒透明盐晶图案。'],
 'kinderdijk':['沿着长长的堤坝水道走过去，十九座大风车的叶片正借着风力帮草地排水。','我用两片交叉的木纹纸条钉成一枚能轻轻拨动的四叶小风车书签。'],
 'bernina':['鲜红色的小火车顺着圆形石拱桥慢慢转了个大圈，一路从绿草坡爬到了雪山垭口。','我留好了一张印着圆弧石桥与红色车厢的登山铁道纪念小票。'],
 'krumlov':['弯成马蹄形的河水把一整片橙红屋顶抱在中间，高处的彩绘塔楼特别显眼。','我画了一幅被U形蓝丝带河湾环抱的红屋顶微缩俯视图。'],
 'socotra':['海岛山坡上的龙血树全都撑着圆圆的大绿伞，枝干像倒过来的珊瑚一样分叉。','我用绿卡纸和棕枝条剪出了一棵撑着半圆大伞冠的奇特大树剪影。'],
 'turkana':['浅浅的裂谷湖岸边聚满了单脚站立的火烈鸟，远远看去像一片会动的粉红晚霞。','我在浅蓝纸签边贴了一小片柔和的粉红羽毛状剪纸。'],
 'madagascar':['穿过古老雨林的大蕨叶，一只拖着黑白条纹长尾巴的狐猴正好奇地低头看我。','我在树叶绿卡片上画了一条一圈黑、一圈白的蓬松长尾巴观察图。'],
 'fiordland':['南半球的深蓝峡湾半山腰飘着洁白云带，雪峰脚下竟然长满了翠绿的树蕨。','我用半透明硫酸纸叠在山海画片上，做出了一推就能飘动的半山云雾笺。']
};

export const KEEPSAKES={
 'mogao':{clue:'我画了一条能在纸上飞舞的飘带，折起来放进信封了。',items:['飘带画片','小石碗','松果印章'],answer:0},
 'terracotta-army':{clue:'我用铅笔给陶俑画了三副眉眼，装订成一本巴掌大的册子。',items:['铜色纸铃','陶俑速写册','河流拼图'],answer:1},
 'jiuzhaigou':{clue:'我把蓝纸剪成细条，贴在湖面上方，纸梢垂下来像水在流。',items:['山谷风筝','年轮拓片','纸瀑布'],answer:2},
 'grand-canyon':{clue:'我把几张土黄色和红色的纸叠好，剪了一道弯口，露出一层一层的边。',items:['岩层剪纸','稻草小帽','湖面书签'],answer:0},
 'great-wall':{clue:'我把山脊上一高一低的城墙画在纸条上，想夹进你正在读的书。',items:['山脊书签','雨滴玻璃珠','蓝格手帕'],answer:0},
 'fujian-tulou':{clue:'我用牛皮纸折了一圈房屋，正中间留了个小小的院子。',items:['木头风车','圆院纸模型','月牙饼干'],answer:1},
 'lijiang':{clue:'我沿着小巷画了一路，蓝线是流水，弯弯的线交会处画着一座桥。',items:['花纹纽扣','竹叶信封','水巷手绘图'],answer:2},
 'kyoto':{clue:'我把庭园里最喜欢的树影画在扇面上，一打开就能扇起小风。',items:['庭园纸扇','绒线帽','小木勺'],answer:0},
 'taj-mahal':{clue:'我对着白色建筑画了一半，把纸一折，左右两边就碰面了。',items:['贝壳哨','对折建筑画','花布袋'],answer:1},
 'quirigua':{clue:'我把看过的石碑轮廓画在小本上，铅笔灰还沾在爪尖。',items:['晴天风铃','圆叶杯垫','石碑速写'],answer:2},
 'niokolo-koba':{clue:'我躲在远处观察，把河边看到的小小脚印描在方格纸上。',items:['足迹观察卡','白云橡皮','纸折小船'],answer:0},
 'los-glaciares':{clue:'真的冰会融化，所以我用蓝色透明纸叠出了冰川的棱角。',items:['晒干的花瓣','蓝冰折纸','小铜铃'],answer:1}
};

for(const [index,stop] of WORLD_STOPS.entries()){
  const answer=index%3,choices=[...stop.distractors];
  choices.splice(answer,0,stop.answer);
  const [midway,clue]=WORLD_RIDDLES[stop.id]||[stop.letter.split(/[。！？]/u)[0]+'。',stop.letter];
  TRAVEL_NOTES[stop.id]={theme:stop.theme,stamp:stop.era,fact:stop.fact,question:stop.question,choices,answer,
    practice:stop.practice,minutes:10,midway};
  const items=[WORLD_STOPS[(index+1)%WORLD_STOPS.length].keepsake,WORLD_STOPS[(index+2)%WORLD_STOPS.length].keepsake];
  items.splice(answer,0,stop.keepsake);
  KEEPSAKES[stop.id]={clue,items,answer};
}

export const THEMED_ROUTES=[
  {id:'east-gardens',name:'东亚古韵',badge:'营造印章',heirloom:'heirloom_folding_fan',windowTheme:'kyoto_maple',places:['great-wall','fujian-tulou','kyoto','himeji','gyeongju','shirakawago']},
  {id:'silk-road',name:'丝路星河',badge:'丝路印章',heirloom:'heirloom_celestial_shawl',windowTheme:'silk_moon',places:['mogao','terracotta-army','samarkand','persepolis','petra','cappadocia']},
  {id:'water-wisdom',name:'治水与水城',badge:'水脉印章',heirloom:'heirloom_lotus_lantern',places:['dujiangyan','liangzhu','lijiang','venice','kinderdijk','nanmadol']},
  {id:'fairy-towns',name:'童话湖山与铁道',badge:'漫游印章',heirloom:'heirloom_conductor_cap',windowTheme:'alpine_train',places:['hallstatt','bernina','krumlov','bruges','krakow']},
  {id:'polar-fjords',name:'极光冰原与峡湾',badge:'极境印章',heirloom:'heirloom_aurora_cloak',windowTheme:'aurora_fjord',places:['vatnajokull','geirangerfjord','los-glaciares','banff','fiordland']},
  {id:'misty-peaks',name:'云雾茶山与彩池',badge:'山岚印章',heirloom:'heirloom_tea_stove',places:['huanglong','wuyishan','jiuzhaigou','yakushima','halong']},
  {id:'ancient-stone',name:'巨石与迷城',badge:'石语印章',heirloom:'heirloom_sun_diadem',places:['stonehenge','giza','lalibela','zimbabwe','rapanui']},
  {id:'maritime-trade',name:'海风商帆',badge:'远航印章',heirloom:'heirloom_astrolabe',places:['dubrovnik','kilwa','cartagena','athens','rome','alhambra']},
  {id:'americas-heights',name:'山林古国',badge:'云梯印章',heirloom:'heirloom_andean_poncho',places:['machupicchu','chichenitza','quirigua','mesaverde']},
  {id:'living-earth',name:'神奇物种秘境',badge:'生灵印章',heirloom:'heirloom_hummingbird',places:['galapagos','reef','socotra','turkana','madagascar','ngorongoro','niokolo-koba','iguazu','kakadu','tongariro']}
];

export const PLACE_SPECIALTY={
  'kyoto':'pet_matcha','himeji':'pet_matcha','gyeongju':'pet_matcha','fujian-tulou':'pet_matcha','lijiang':'pet_matcha','liangzhu':'pet_matcha','dujiangyan':'pet_matcha','wuyishan':'pet_matcha','shirakawago':'pet_matcha','yakushima':'pet_matcha',
  'mogao':'pet_naan','terracotta-army':'pet_naan','great-wall':'pet_naan','samarkand':'pet_naan','persepolis':'pet_naan','petra':'pet_naan','taj-mahal':'pet_naan','timbuktu':'pet_naan','cappadocia':'pet_naan','socotra':'pet_naan',
  'machupicchu':'pet_cocoa','chichenitza':'pet_cocoa','quirigua':'pet_cocoa','mesaverde':'pet_cocoa','iguazu':'pet_cocoa','los-glaciares':'pet_cocoa','banff':'pet_cocoa','tongariro':'pet_cocoa','bernina':'pet_cocoa','hallstatt':'pet_cocoa','vatnajokull':'pet_cocoa','geirangerfjord':'pet_cocoa','huanglong':'pet_cocoa',
  'venice':'pet_gelato','rome':'pet_gelato','athens':'pet_gelato','alhambra':'pet_gelato','dubrovnik':'pet_gelato','cartagena':'pet_gelato','reef':'pet_gelato','galapagos':'pet_gelato','nanmadol':'pet_gelato','kilwa':'pet_gelato','halong':'pet_gelato','kinderdijk':'pet_gelato','krumlov':'pet_gelato','fiordland':'pet_gelato'
};

export const PLACE_CAMEO={
  'mogao':'fox','samarkand':'fox','petra':'fox','giza':'fox','timbuktu':'fox','cappadocia':'fox','vatnajokull':'fox','madagascar':'fox',
  'kyoto':'deer','himeji':'deer','jiuzhaigou':'deer','banff':'deer','great-wall':'deer','gyeongju':'deer','yakushima':'deer','huanglong':'deer','shirakawago':'deer','geirangerfjord':'deer',
  'venice':'dove','rome':'dove','athens':'dove','bruges':'dove','krakow':'dove','dubrovnik':'dove','alhambra':'dove','hallstatt':'dove','kinderdijk':'dove','krumlov':'dove','wuyishan':'dove','turkana':'dove',
  'machupicchu':'alpaca','los-glaciares':'alpaca','grand-canyon':'alpaca','quirigua':'alpaca','chichenitza':'alpaca','bernina':'alpaca',
  'galapagos':'turtle','reef':'turtle','nanmadol':'turtle','rapanui':'turtle','kilwa':'turtle','iguazu':'turtle','halong':'turtle','socotra':'turtle','fiordland':'turtle'
};

export const LETTER_STYLES=[
  {id:'sketch',badge:'写生手记',openings:{
    'nuonuo-seal':'我找了一块晒得温热的平石头坐下，把水彩盒在身边摆开：',
    'cloud-fox':'我用尾巴扫掉长椅上的落叶，翻开速写本调出第一笔颜色：',
    'pocket-glider':'我从核桃兜里摸出削好的铅笔，眯着眼比了比远处的比例：',
    'moon-bunny':'我把长耳朵拢在脑后免得沾上颜料，蘸了点清水慢慢铺开底色：',
    'cottonpod-hermit':'我把小壳稳稳靠在石阶边，夹住画笔涂了一小块试色：',
    'moss-dragon':'我把随身本压在画纸一角防风，趁光线刚好先勾了条轮廓：'
  }},
  {id:'diary',badge:'观察笔记',openings:{
    'nuonuo-seal':'今天没急着赶路，绕着附近慢慢看了一圈：',
    'cloud-fox':'顺着风吹来的方向走了半里，记下了几处有意思的细节：',
    'pocket-glider':'走了没几步就想蹲下来看看，兜里又多了几个问题：',
    'moon-bunny':'路边有块木头说明牌，我踮脚从头到尾读了一遍：',
    'cottonpod-hermit':'我一路都在留意这里的屋顶和石头，果然和家里不太一样：',
    'moss-dragon':'合上随身笔记本抬头看，真站在这里比书上画的清楚多了：'
  }},
  {id:'encounter',badge:'途中见闻',openings:{
    'nuonuo-seal':'刚拐过街角我就停下了，这一段路很值得记一笔：',
    'cloud-fox':'一朵云影飘过山坡时，我在路边停下来歇了会儿脚：',
    'pocket-glider':'本来低头挑路边的落叶，一抬眼就看见了这幅景象：',
    'moon-bunny':'草梢被风吹得沙沙响，我放轻脚步站着看了一会儿：',
    'cottonpod-hermit':'刚把背上的小壳扶正抬头往前看，就撞见眼前的风景：',
    'moss-dragon':'走到拐弯处风忽然停了，眼前正好摊开这一片景色：'
  }},
  {id:'flavor',badge:'风物记',openings:{
    'nuonuo-seal':'找了处背风的台阶坐下，这里的空气闻起来和家里很不同：',
    'cloud-fox':'风里混着水汽和草木味，走着走着肚子也有点饿了：',
    'pocket-glider':'拆开你替我装的口粮袋啃了一小口，配着眼前的景色挺合拍：',
    'moon-bunny':'停下来喝口水的时候，发现每个地方都有自己的气味：',
    'cottonpod-hermit':'背着小屋慢慢散步，连吹过来的风温度都和昨天不一样：',
    'moss-dragon':'书里常写各地风土不同，今天亲身走过才算真有体会：'
  }},
  {id:'poetic',badge:'慢行短笺',openings:{
    'nuonuo-seal':'写这封信时我正托着下巴想，要是你也在旁边看看就好了：',
    'cloud-fox':'天上的云走得很慢，我也跟着放慢脚步，在纸背写了这几句：',
    'pocket-glider':'趁天还没黑，我挑了今天最想告诉你的一件事写下来：',
    'moon-bunny':'风很轻，路边刚好有一盏灯，我就着光一笔一画写了这封信：',
    'cottonpod-hermit':'坐着听了一会儿外面的风声，忽然想起窗边认真做计划的你：',
    'moss-dragon':'趁傍晚安静下来，我把今天印象最深的一幕整理进了信里：'
  }},
  {id:'postal',badge:'邮戳长信',openings:{
    'nuonuo-seal':'盖邮戳的时候特意挑了端正的一角，把这一站的见闻都装进来：',
    'cloud-fox':'趁今天天气晴朗寄出这张明信片，正面留给风景，背面写给你：',
    'pocket-glider':'怕一张卡片写不下，我把字写得密了些，页边还加了小记号：',
    'moon-bunny':'寄信前把纸折得方方正正，先把今天最在意的一处讲给你听：',
    'cottonpod-hermit':'每走过一站就像多收一枚印章，今天这一站格外耐看：',
    'moss-dragon':'投进当地邮筒前又检查了一遍字迹，给你寄来这一站的见闻：'
  }}
];

const MOOD_CLOSINGS={
  dawn:'清晨的光把远处的轮廓照得浅浅的，露水还没散。希望你今天做计划也顺顺当当。',
  day:'午后太阳正好，影子短短的，颜色看着格外清爽。你在家也记得喝口水、歇一歇。',
  dusk:'傍晚天边慢慢沉成橘黄色，鸟成群往回飞，我也收起画笔准备找地方落脚了。',
  night:'天黑以后亮起了零星的灯火和星星。走得再远，想到家里那扇亮着灯的木窗，心里就踏实。'
};

const CAMEO_SNIPPETS={
  fox:'半路上，一只小狐狸从石堆边探头看了我一眼，摇摇尾巴又钻回草丛了。',
  deer:'画到一半，一只小鹿踩着轻步子从林间走过，还歪头瞄了眼我的画纸。',
  dove:'几只白鸽落在不远的石栏上咕咕叫着，不太怕生，陪我晒了一会儿太阳。',
  alpaca:'坡道边一只小羊驼慢悠悠嚼着草，盯着我看了一会儿又低头继续吃。',
  turtle:'低头看水面时，一只绿海龟刚好浮上来换气，划开一圈浅浅的水纹。'
};

export function composeReturnLetter({placeId,baseStory,form='nuonuo-seal',mood='day',cameo='',effects=[],buddyName='',blessingNote='',seed=0}){
  const style=LETTER_STYLES[seed%LETTER_STYLES.length];
  const opening=style.openings[form]||style.openings['nuonuo-seal'];
  const closing=MOOD_CLOSINGS[mood]||MOOD_CLOSINGS.day;
  const cameoLine=cameo&&CAMEO_SNIPPETS[cameo]?' '+CAMEO_SNIPPETS[cameo]:'';
  const gearLine=effects.includes('pet_sketchbook')?'带的速写本画了三页，回去翻给你看。'
    :effects.includes('pet_compass')?'口袋里的小罗盘派上了用场，帮我找到了视野不错的角落。'
    :effects.includes('pet_lantern')?'天暗下来时点亮了月光小提灯，脚下的路看得清清楚楚。'
    :effects.includes('pet_tent')?'走累了就在平缓的小坡边支起露营包歇了歇脚，吹够风才继续走。':'';
  const buddyLine=buddyName?' 半路上刚好碰见伙伴家的小旅伴，分吃了点心，还一起合了张影。':'';
  const blessLine=blessingNote?` 出门前收到的那句「${blessingNote}」一直收在口袋里，一路都很安心。`:'';
  return {
    letterBadge:style.badge,
    text:`${opening}\n\n${baseStory}\n\n${closing}${cameoLine}${gearLine?' '+gearLine:''}${buddyLine}${blessLine}`
  };
}

export function composeMidwayLetter({midway,routeName,form='nuonuo-seal',seed=0}){
  const postscripts=[
    '我在信纸角落随手画了一幅小画，被风吹歪了一点，但你应该能认出来。',
    '歇脚的时候在背面添了一幅铅笔小画，等回家再补上颜色。',
    '随信附上一幅刚描好的路边小画，猜猜我下一站会在哪里停下来？',
    '等船的工夫在纸边画了幅圆乎乎的小画，带回去给你当书签。'
  ];
  const signoffs={
    'nuonuo-seal':'—— 慢慢看风景的糯糯',
    'cloud-fox':'—— 摇尾巴看云的云尾狐',
    'pocket-glider':'—— 兜里装满坚果的小鼯鼠',
    'moon-bunny':'—— 竖着耳朵听风的月见兔',
    'cottonpod-hermit':'—— 背着小壳赶路的棉桃蟹',
    'moss-dragon':'—— 捧着本子做记录的苔芽龙'
  };
  return `${midway}\n\n我还在「${routeName}」的半路上，${postscripts[seed%postscripts.length]}有空的话，可以在旅行手账给我留一句小建议。\n${signoffs[form]||signoffs['nuonuo-seal']}`;
}

// Bespoke site-specific & climate-crafted encounter forks for all 64 destinations (always returns 2 vivid choices)
const BESPOKE_ENCOUNTERS={
  'kyoto':[
    {id:'maple_veranda',label:'坐在木廊边等红叶飘落庭池',mood:'dusk',fx:'sakura',cameraPose:'veranda',postscript:'收到你的便签后，我在木廊边多坐了半个时辰，风一吹，几片红枫刚好落在画纸边上。'},
    {id:'bamboo_deer',label:'顺着苔石小径寻访林间小鹿',mood:'dawn',cameo:true,fx:'sunbeams',cameraPose:'archway',postscript:'听你的建议拐进了清晨的苔藓小径，真遇见一只小鹿凑过来闻我的画本。'}
  ],
  'venice':[
    {id:'gondola_dusk',label:'搭尖头小船钻进落日窄水巷',mood:'dusk',fx:'sunbeams',cameraPose:'raft',postscript:'船夫撑着桨拐进窄巷，两旁老墙的倒影在水面上晃成暖黄色。'},
    {id:'piazza_dove',label:'去石桥边和白鸽分享面包屑',mood:'dawn',cameo:true,cameraPose:'archway',postscript:'清晨石桥上没什么人，几只白鸽落在桥栏边咕咕叫着，一点不躲镜头。'}
  ],
  'bernina':[
    {id:'viaduct_window',label:'趴在红火车左窗数圆形石拱桥',mood:'day',fx:'snow',cameraPose:'train_window',postscript:'我贴着车窗数完了整座石拱桥，雪峰和绿草坡刚好一起装进取景框。'},
    {id:'glacier_pass',label:'在雪山小站下车和羊驼合影',mood:'dusk',cameo:true,fx:'snow',cameraPose:'cliff_gaze',postscript:'在小站月台歇脚时，坡边那只羊驼慢吞吞走过来，陪我看完了傍晚的云。'}
  ],
  'vatnajokull':[
    {id:'aurora_vigil',label:'守在黑沙滩冰晶旁等极光升起',mood:'night',fx:'aurora',cameraPose:'cliff_gaze',postscript:'听你的话留到了夜里，一道淡绿色的极光横过冰原，连岸边的冰块都泛起青光。'},
    {id:'arctic_fox',label:'顺着火山暖泉寻找北极小狐足迹',mood:'dawn',cameo:true,fx:'snow',cameraPose:'camp',postscript:'顺着雪地上那串梅花似的小脚印找过去，远远看见一只白狐狸回头打量我。'}
  ],
  'mogao':[
    {id:'crescent_star',label:'等星子升起时远眺沙山月牙泉',mood:'night',fx:'fireflies',cameraPose:'archway',postscript:'天黑后的沙山安静下来，星子挂在沙脊线上，我在本子边角描了张星图。'},
    {id:'oasis_sketch',label:'在白杨林边收集天然矿物色粉',mood:'dusk',cameo:true,fx:'sunbeams',cameraPose:'veranda',postscript:'沿着绿洲水渠散步时遇见一只沙狐，还记下了适合染围巾的赭石色调。'}
  ],
  'wuyishan':[
    {id:'nine_bends_raft',label:'乘竹筏顺流漂过丹霞九曲溪',mood:'dawn',fx:'sunbeams',cameraPose:'raft',postscript:'清晨薄雾贴着水面慢慢散开，竹筏每转过一道红崖，山影就换了副模样。'},
    {id:'tea_terrace',label:'顺着茶香石阶寻访岩茶老作坊',mood:'dusk',cameo:true,cameraPose:'veranda',postscript:'山腰飘来焙茶的暖香，屋檐下的白鸽踱来踱去，连我的背包都沾了点茶味。'}
  ],
  'reef':[
    {id:'coral_window',label:'透过玻璃底小船数鹿角珊瑚',mood:'day',fx:'sunbeams',cameraPose:'raft',postscript:'阳光透进清亮的海水里，小鱼在珊瑚丛之间来回游，像点在蓝纸上的颜料。'},
    {id:'sea_turtle',label:'在浅海沙洲静静等待绿海龟换气',mood:'dusk',cameo:true,cameraPose:'cliff_gaze',postscript:'屏着气等了一会儿，一只绿海龟真的划着水波浮上来，和我对看了一眼。'}
  ]
};

export function midwayChoices(placeId){
  if(BESPOKE_ENCOUNTERS[placeId])return BESPOKE_ENCOUNTERS[placeId];
  const climate=PLACE_CLIMATE[placeId]||'garden';
  const stopName=(WORLD_STOPS.find(s=>s.id===placeId)?.place||TRAVEL_NOTES[placeId]?.stamp||'当地').split(' · ').pop();
  const templates={
    garden:[
      {id:'lantern_lane',label:'傍晚去水边看灯影和波纹',mood:'dusk',fx:'sakura',cameraPose:'veranda',postscript:`收到你的便签后，我在${stopName}的水岸边等到第一盏灯亮起来，倒影在波纹里晃得很慢。`},
      {id:'courtyard_friend',label:'拐进老巷逛逛手作铺和小动物',mood:'dawn',cameo:true,fx:'sunbeams',cameraPose:'archway',postscript:'顺着你指的小巷慢慢走，看了会儿匠人折纸，还遇见早起散步的当地小动物。'}
    ],
    silk:[
      {id:'starry_ruins',label:'天黑后留下来看星光与老石墙',mood:'night',fx:'fireflies',cameraPose:'archway',postscript:'按你的建议留到了夜里，天清气爽，星光衬着石墙轮廓，特别安静。'},
      {id:'caravan_trail',label:'沿着古道找找矿石颜料和小脚印',mood:'dusk',cameo:true,fx:'sunbeams',cameraPose:'cliff_gaze',postscript:'顺着夕阳斜照的古道走了一段，撞见当地小动物，也在本子上记下了矿物色。'}
    ],
    island:[
      {id:'harbor_sunset',label:'坐在海港石栏边等落日',mood:'dusk',fx:'sunbeams',cameraPose:'raft',postscript:'海风暖暖地吹过来，落日把整片海湾照成橘黄色，我赶紧按下了快门。'},
      {id:'tide_pool',label:'趁退潮去礁石滩看看海岸小生物',mood:'day',cameo:true,cameraPose:'cliff_gaze',postscript:'踮脚在浅滩边安静看了会儿，刚好等到一位慢悠悠的海岸小邻居入镜。'}
    ],
    alpine:[
      {id:'cloud_ridge',label:'爬上半山观景台看云海和晚霞',mood:'dusk',fx:'sunbeams',cameraPose:'cliff_gaze',postscript:'爬坡喘了两口气，站上高处看见晚霞铺满山谷，觉得这一趟走得挺值。'},
      {id:'forest_brook',label:'蹲在林间溪边听水声、看林中鸟兽',mood:'dawn',cameo:true,fx:'fireflies',cameraPose:'camp',postscript:'清晨林间的雾气湿润润的，一只小动物从蕨叶后探出脑袋，陪我听了一会儿水声。'}
    ],
    polar:[
      {id:'aurora_glacier',label:'在冰湖岸边守着看夜空极光',mood:'night',fx:'aurora',cameraPose:'cliff_gaze',postscript:'裹紧围巾在湖边守了一会儿，天边渐渐泛起一道淡绿极光，把冰面映得很亮。'},
      {id:'snow_prints',label:'顺着雪地脚印去避风坡看看',mood:'dawn',cameo:true,fx:'snow',cameraPose:'camp',postscript:'晨光照到雪顶时，一只毛茸茸的小动物从坡后走过，清冷的雪地一下子暖了不少。'}
    ]
  };
  return templates[climate]||templates.garden;
}

// Live progressive footsteps journal entries woven with equipped outfits & packed supplies
export function buildFieldLogs({placeId,route,form='nuonuo-seal',equipped={},supplies=[],seed=0,ratio=0,tailwindCount=0,choiceLabel=''}){
  const climate=CLIMATE_LABELS[PLACE_CLIMATE[placeId]||'garden']||CLIMATE_LABELS.garden;
  const wornNames=Object.values(equipped||{}).map(e=>PET_ITEMS[e]?.name||HEIRLOOM_OUTFITS[e]?.name).filter(Boolean);
  const outfitRef=wornNames.length?`理了理身上的「${wornNames[seed%wornNames.length]}」`:'拍了拍干干净净的小肚皮';
  const foodItem=supplies.find(s=>s.kind==='food');
  const gearItem=supplies.find(s=>s.kind==='gear');
  const logs=[
    {at:0.02,tag:'出发手记',text:`推开木屋小门，${outfitRef}，顺着路标${climate.direction}`}
  ];
  if(ratio>=0.24){
    logs.push({
      at:0.24,tag:'沿途歇脚',
      text:foodItem?`走了小半程有点饿，坐在树荫石阶上尝了口「${foodItem.title}」，顺手分了点碎屑给路边麻雀。`
        :'路过一处清凉的小驿站，喝了两口山泉水，往木邮筒里投了一枚叶签。'
    });
  }
  if(ratio>=0.50){
    logs.push({
      at:0.50,tag:'半程奇遇',
      text:choiceLabel?`收到你寄来的便签，决定「${choiceLabel}」，${gearItem?'取出「'+gearItem.title+'」':'停下脚步'}挑了个好角度。`
        :'走到岔路口，给家里寄出一封半程小信，顺便留意路边的植物染色材料。'
    });
  }
  if(ratio>=0.78){
    const dyeKey=STOP_DYE_DROPS[placeId];
    const dyeName=NATURAL_DYES[dyeKey]?.name||'当地风物色彩';
    logs.push({
      at:0.78,tag:'收拾行囊',
      text:`把画好的明信片、纪念物线索和一小瓶「${dyeName}」收进包里${tailwindCount?`（收到你 ${tailwindCount} 次顺风，回程轻快了不少）`:''}，准备往回走了。`
    });
  }
  return logs;
}
