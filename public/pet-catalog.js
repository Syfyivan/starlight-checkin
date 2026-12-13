// Unified catalog for pet food, travel gear, multi-slot wardrobe, natural dyes, route heirlooms and cottage themes.
export const OUTFIT_SLOTS=[
  ['head','头饰'],['neck','颈饰与披肩'],['body','随身配饰'],['companion','身旁小伴']
];

export const COTTAGE_THEMES=[
  {id:'sunny',name:'暖阳午后',level:1,desc:'森林窗外的金灿灿日光'},
  {id:'blossom',name:'春樱微风',level:2,desc:'微风拂过窗棂，落入几瓣粉樱'},
  {id:'rain',name:'听雨屋檐',level:4,desc:'细雨轻敲木窗，屋内格外安宁'},
  {id:'starlight',name:'星夜灯火',level:6,desc:'夜色星河低垂，桌上油灯暖黄'},
  {id:'kyoto_maple',name:'红叶庭院窗景',level:1,routeId:'east-gardens',desc:'集齐「东亚古韵」解锁 · 窗外红枫与远塔相映'},
  {id:'silk_moon',name:'大漠月牙窗景',level:1,routeId:'silk-road',desc:'集齐「丝路星河」解锁 · 窗外金沙星河与新月'},
  {id:'alpine_train',name:'雪山红火车窗景',level:1,routeId:'fairy-towns',desc:'集齐「童话湖山与铁道」解锁 · 窗外雪峰与石拱小火车'},
  {id:'aurora_fjord',name:'极光冰湾窗景',level:1,routeId:'polar-fjords',desc:'集齐「极光冰原与峡湾」解锁 · 窗外翡翠极光轻舞'}
];

export const NATURAL_DYES={
  original:{id:'original',name:'手作原色',badge:'🎨 原色',swatch:'#e6cbb0',primary:null,secondary:null,accent:null,origin:'衣橱初始本色'},
  matcha:{id:'matcha',name:'宇治若竹染',badge:'🍵 若竹染',swatch:'#92b889',primary:'#95bd8a',secondary:'#d9ead0',accent:'#f2b9c2',origin:'东亚庭园与茶山旅途采集'},
  ochre:{id:'ochre',name:'敦煌赭石染',badge:'🏜️ 赭石染',swatch:'#d48362',primary:'#d68463',secondary:'#f4d5b6',accent:'#7eb8a8',origin:'丝路绿洲与石窟旅途采集'},
  lapis:{id:'lapis',name:'撒马尔罕青金染',badge:'💎 青金染',swatch:'#5c84b5',primary:'#5e87b8',secondary:'#d9e7f5',accent:'#edd07e',origin:'水脉古城与观星台旅途采集'},
  aurora:{id:'aurora',name:'极光冰岚染',badge:'🌌 极光染',swatch:'#7dcbbd',primary:'#7ac7ba',secondary:'#e0f5f2',accent:'#c3a9e6',origin:'极地冰原与峡湾旅途采集'},
  rosewood:{id:'rosewood',name:'暮霞蔷薇染',badge:'🌸 暮霞染',swatch:'#de8fa0',primary:'#df90a2',secondary:'#fbe0e6',accent:'#f0cf80',origin:'童话湖山与海风港湾旅途采集'},
  amber:{id:'amber',name:'山岚琥珀染',badge:'🍂 琥珀染',swatch:'#d69d5c',primary:'#d89f5e',secondary:'#f6e4c6',accent:'#8eb084',origin:'高山云林与古国梯田旅途采集'},
  starlight:{id:'starlight',name:'星夜紫晶染',badge:'✨ 紫晶染',swatch:'#a790cf',primary:'#a892d1',secondary:'#ece5f8',accent:'#f5dc88',origin:'巨石迷城与生灵秘境旅途采集'}
};

export const STOP_DYE_DROPS={
  'kyoto':'matcha','himeji':'matcha','gyeongju':'matcha','fujian-tulou':'matcha','shirakawago':'matcha','yakushima':'matcha','wuyishan':'matcha',
  'mogao':'ochre','terracotta-army':'ochre','great-wall':'ochre','persepolis':'ochre','petra':'ochre','cappadocia':'ochre','taj-mahal':'ochre','timbuktu':'ochre','kakadu':'ochre',
  'samarkand':'lapis','dujiangyan':'lapis','liangzhu':'lapis','lijiang':'lapis','venice':'lapis','kinderdijk':'lapis','nanmadol':'lapis','athens':'lapis','sant-lapis':'lapis',
  'vatnajokull':'aurora','geirangerfjord':'aurora','los-glaciares':'aurora','banff':'aurora','fiordland':'aurora','jiuzhaigou':'aurora','huanglong':'aurora',
  'hallstatt':'rosewood','bernina':'rosewood','krumlov':'rosewood','bruges':'rosewood','krakow':'rosewood','dubrovnik':'rosewood','cartagena':'rosewood','rome':'rosewood','alhambra':'rosewood',
  'machupicchu':'amber','chichenitza':'amber','quirigua':'amber','mesaverde':'amber','grand-canyon':'amber','halong':'amber','angkor':'amber','borobudur':'amber','ayutthaya':'amber',
  'stonehenge':'starlight','giza':'starlight','lalibela':'starlight','zimbabwe':'starlight','rapanui':'starlight','kilwa':'starlight','galapagos':'starlight','reef':'starlight','socotra':'starlight','turkana':'starlight','madagascar':'starlight','ngorongoro':'starlight','niokolo-koba':'starlight','iguazu':'starlight','tongariro':'starlight'
};

// 10 Route-Master Prestige Heirlooms (unlocked directly by completing each of the 10 themed stamp routes; not sold in shop)
export const HEIRLOOM_OUTFITS={
  heirloom_folding_fan:{name:'莳绘金箔折扇',emoji:'🪭',kind:'heirloom',slot:'body',anchor:'chest',art:'folding_fan',routeId:'east-gardens',routeName:'东亚古韵',set:'scholar',desc:'集齐「东亚古韵」6 站印章加冕礼'},
  heirloom_celestial_shawl:{name:'敦煌九色流光帔',emoji:'🧣',kind:'heirloom',slot:'neck',layer:'under',art:'celestial_shawl',routeId:'silk-road',routeName:'丝路星河',set:'wanderer',desc:'集齐「丝路星河」6 站印章加冕礼'},
  heirloom_lotus_lantern:{name:'水巷琉璃河灯',emoji:'🪷',kind:'heirloom',slot:'companion',anchor:'float',art:'lotus_lantern',routeId:'water-wisdom',routeName:'治水与水城',set:'rain',desc:'集齐「治水与水城」6 站印章加冕礼'},
  heirloom_conductor_cap:{name:'高山红铁道礼帽',emoji:'🎩',kind:'heirloom',slot:'head',art:'conductor_cap',routeId:'fairy-towns',routeName:'童话湖山与铁道',set:'wanderer',desc:'集齐「童话湖山与铁道」5 站印章加冕礼'},
  heirloom_aurora_cloak:{name:'瓦特纳极光羽披',emoji:'🌌',kind:'heirloom',slot:'neck',layer:'under',art:'aurora_cloak',routeId:'polar-fjords',routeName:'极光冰原与峡湾',set:'space',desc:'集齐「极光冰原与峡湾」5 站印章加冕礼'},
  heirloom_tea_stove:{name:'竹炉松风小茶席',emoji:'🍵',kind:'heirloom',slot:'companion',anchor:'ground',art:'tea_stove',routeId:'misty-peaks',routeName:'云雾茶山与彩池',set:'cozy',desc:'集齐「云雾茶山与彩池」5 站印章加冕礼'},
  heirloom_sun_diadem:{name:'远古日晷星辉冠',emoji:'☀️',kind:'heirloom',slot:'head',art:'sun_diadem',routeId:'ancient-stone',routeName:'巨石与迷城',set:'space',desc:'集齐「巨石与迷城」5 站印章加冕礼'},
  heirloom_astrolabe:{name:'远航黄铜星盘',emoji:'🧭',kind:'heirloom',slot:'body',anchor:'chest',art:'astrolabe',routeId:'maritime-trade',routeName:'海风商帆',set:'seaside',desc:'集齐「海风商帆」6 站印章加冕礼'},
  heirloom_andean_poncho:{name:'云梯织锦暖披肩',emoji:'🧶',kind:'heirloom',slot:'neck',art:'andean_poncho',routeId:'americas-heights',routeName:'山林古国',set:'artist',desc:'集齐「山林古国」4 站印章加冕礼'},
  heirloom_hummingbird:{name:'翡翠雨林蜂鸟伴',emoji:'🐦',kind:'heirloom',slot:'companion',anchor:'float',art:'hummingbird',routeId:'living-earth',routeName:'神奇物种秘境',set:'garden',desc:'集齐「神奇物种秘境」10 站印章加冕礼'}
};

export const PET_SETS={
  garden:{name:'春日野餐集',badge:'🌼 花园微风',items:['pet_flower','pet_bow','pet_clover','pet_sprout','pet_wings','heirloom_hummingbird'],min:2,bonus:'旅行偶遇自然小动物的概率提升'},
  artist:{name:'写生漫游家',badge:'🎨 旅途速写',items:['pet_beret','pet_camera','pet_guitar','heirloom_andean_poncho'],min:2,bonus:'旅行归来明信片额外获得 +10 速写经验'},
  scholar:{name:'墨香小书院',badge:'🎓 博学星火',items:['pet_scholar','pet_glasses','pet_firefly','heirloom_folding_fan'],min:2,bonus:'人文路线旅行更易带回珍藏见闻礼'},
  wanderer:{name:'远方小邮差',badge:'💌 翻山越岭',items:['pet_scarf','pet_satchel','pet_knit','heirloom_celestial_shawl','heirloom_conductor_cap'],min:2,bonus:'旅行途中回信额外获得 +8 默契经验'},
  rain:{name:'雨后散步礼',badge:'🌧️ 听雨踏水',items:['pet_rainhat','pet_raincoat','pet_ducky','heirloom_lotus_lantern'],min:2,bonus:'激活小屋与明信片晶莹雨露光效'},
  space:{name:'星海远航家',badge:'🪐 漫游星河',items:['pet_helmet','pet_space','pet_planet','pet_witch','heirloom_aurora_cloak','heirloom_sun_diadem'],min:2,bonus:'旅行明信片更易邂逅璀璨星夜时辰'},
  seaside:{name:'海风假日集',badge:'🏖️ 晴空踏浪',items:['pet_straw','pet_sailor','pet_shell_lei','pet_sunglass','pet_balloon','heirloom_astrolabe'],min:2,bonus:'海岸与岛屿路线更易带回晴空明信片'},
  cozy:{name:'暖冬茸茸集',badge:'🧸 壁炉暖绒',items:['pet_ears','pet_collar','pet_pearls','pet_rose','pet_cat','pet_snowman','heirloom_tea_stove'],min:2,bonus:'小屋日常互动更易触发暖心悄悄话'}
};

export const PET_ITEMS={
  // Starter & classic supplies (preserve exact level:1 invariants)
  pet_pack:{name:'轻巧远行袋',xp:15,cost:20,emoji:'🎒',kind:'gear',level:1,art:'pack'},
  pet_tent:{name:'星光露营包',xp:40,cost:60,emoji:'⛺',kind:'gear',level:1,art:'tent'},
  pet_snack:{name:'一口云朵粮',xp:5,cost:10,emoji:'🥣',kind:'food',level:1,art:'bowl'},
  pet_feast:{name:'元气野餐盒',xp:20,cost:30,emoji:'🧺',kind:'food',level:1,art:'picnic'},
  pet_bow:{name:'莓莓蝴蝶结',xp:30,cost:50,emoji:'🎀',kind:'outfit',level:1,art:'bow',slot:'neck',set:'garden'},
  pet_star:{name:'星星小徽章',xp:50,cost:80,emoji:'⭐',kind:'outfit',level:1,art:'star',slot:'body',anchor:'pin'},

  // Level 2+ foods & gears (preserve Lv.2 unlock list invariant)
  pet_berry:{name:'莓果小点心',xp:12,cost:20,emoji:'🫐',kind:'food',level:2,art:'berry'},
  pet_sketchbook:{name:'水彩速写本',xp:22,cost:30,emoji:'📒',kind:'gear',level:2,art:'sketchbook'},
  pet_map:{name:'风的旅行手账',xp:25,cost:35,emoji:'🗺️',kind:'gear',level:3,art:'map'},
  pet_soup:{name:'暖呼呼蘑菇汤',xp:28,cost:45,emoji:'🍲',kind:'food',level:4,art:'soup'},
  pet_compass:{name:'观星小罗盘',xp:45,cost:65,emoji:'🧭',kind:'gear',level:4,art:'compass'},
  pet_lantern:{name:'月光小提灯',xp:60,cost:85,emoji:'🏮',kind:'gear',level:5,art:'lantern'},
  pet_bento:{name:'森林便当盒',xp:45,cost:70,emoji:'🍱',kind:'food',level:6,art:'bento'},

  // Travel-exclusive regional specialty treats (shop: false -> dropped by Pet Travel!)
  pet_matcha:{name:'宇治抹茶团子',xp:26,cost:40,emoji:'🍡',kind:'food',level:1,art:'matcha',shop:false,specialty:'东亚庭园风物'},
  pet_naan:{name:'丝路果仁小馕',xp:30,cost:45,emoji:'🥮',kind:'food',level:1,art:'naan',shop:false,specialty:'丝路绿洲风物'},
  pet_cocoa:{name:'安第斯暖可可',xp:32,cost:48,emoji:'☕',kind:'food',level:1,art:'cocoa',shop:false,specialty:'高山云林风物'},
  pet_gelato:{name:'海风柠檬冰沙',xp:28,cost:42,emoji:'🍧',kind:'food',level:1,art:'gelato',shop:false,specialty:'蔚蓝海岸风物'},

  // Multi-slot rich wardrobe: 36 outfits across head (11), neck (10), body (8), companion (7)
  pet_scarf:{name:'奶油格子围巾',xp:35,cost:60,emoji:'🧣',kind:'outfit',level:2,art:'scarf',slot:'neck',set:'wanderer'},
  pet_rainhat:{name:'晴雨荷叶帽',xp:35,cost:55,emoji:'🍃',kind:'outfit',level:2,art:'rainhat',slot:'head',set:'rain'},
  pet_glasses:{name:'博学圆框镜',xp:38,cost:65,emoji:'👓',kind:'outfit',level:2,art:'glasses',slot:'body',anchor:'face',set:'scholar'},

  pet_flower:{name:'雏菊悄悄开',xp:40,cost:65,emoji:'🌼',kind:'outfit',level:3,art:'flower',slot:'head',set:'garden'},
  pet_sprout:{name:'幸运双叶芽',xp:42,cost:68,emoji:'🌱',kind:'outfit',level:3,art:'sprout',slot:'head',set:'garden'},
  pet_shell_lei:{name:'珊瑚贝壳链',xp:45,cost:75,emoji:'🐚',kind:'outfit',level:3,art:'shell_lei',slot:'neck',set:'seaside'},
  pet_collar:{name:'金铃红丝绒圈',xp:44,cost:72,emoji:'🔔',kind:'outfit',level:3,art:'collar',slot:'neck',set:'cozy'},
  pet_rose:{name:'小王子玫瑰针',xp:46,cost:76,emoji:'🌹',kind:'outfit',level:3,art:'rose',slot:'body',anchor:'pin',set:'cozy'},
  pet_clover:{name:'四叶草微风',xp:48,cost:85,emoji:'🍀',kind:'outfit',level:3,art:'clover',slot:'companion',anchor:'ground',set:'garden'},

  pet_beret:{name:'栗子画家帽',xp:55,cost:90,emoji:'🎨',kind:'outfit',level:4,art:'beret',slot:'head',set:'artist'},
  pet_ears:{name:'焦糖小熊耳',xp:52,cost:88,emoji:'🧸',kind:'outfit',level:4,art:'ears',slot:'head',set:'cozy'},
  pet_sailor:{name:'海风小水手领',xp:56,cost:92,emoji:'⚓',kind:'outfit',level:4,art:'sailor',slot:'neck',set:'seaside'},
  pet_camera:{name:'复古胶片机',xp:58,cost:95,emoji:'📷',kind:'outfit',level:4,art:'camera',slot:'body',anchor:'chest',set:'artist'},
  pet_balloon:{name:'晴空云朵气球',xp:54,cost:90,emoji:'🎈',kind:'outfit',level:4,art:'balloon',slot:'companion',anchor:'float',set:'seaside'},

  pet_scholar:{name:'墨香小方帽',xp:65,cost:105,emoji:'🎓',kind:'outfit',level:5,art:'scholar',slot:'head',set:'scholar'},
  pet_straw:{name:'夏日麦秆帽',xp:62,cost:102,emoji:'👒',kind:'outfit',level:5,art:'straw',slot:'head',set:'seaside'},
  pet_ribbon:{name:'敦煌飞天帛',xp:70,cost:115,emoji:'🎗️',kind:'outfit',level:5,art:'ribbon',slot:'neck',layer:'under'},
  pet_satchel:{name:'邮差的小挎包',xp:65,cost:110,emoji:'💌',kind:'outfit',level:5,art:'satchel',slot:'body',anchor:'satchel',set:'wanderer'},
  pet_sunglass:{name:'假日琥珀墨镜',xp:64,cost:108,emoji:'🕶️',kind:'outfit',level:5,art:'sunglass',slot:'body',anchor:'face',set:'seaside'},

  pet_crown:{name:'月桂小王冠',xp:80,cost:140,emoji:'👑',kind:'outfit',level:6,art:'crown',slot:'head'},
  pet_pearls:{name:'月光珍珠链',xp:76,cost:130,emoji:'🫧',kind:'outfit',level:6,art:'pearls',slot:'neck',set:'cozy'},
  pet_guitar:{name:'原木尤克里里',xp:78,cost:132,emoji:'🎸',kind:'outfit',level:6,art:'guitar',slot:'body',anchor:'chest',set:'artist'},
  pet_firefly:{name:'夏夜萤火灯',xp:78,cost:135,emoji:'✨',kind:'outfit',level:6,art:'firefly',slot:'companion',anchor:'float',set:'scholar'},
  pet_cat:{name:'打盹小橘猫',xp:82,cost:142,emoji:'🐱',kind:'outfit',level:6,art:'cat',slot:'companion',anchor:'ground',set:'cozy'},

  pet_knit:{name:'安第斯绒球帽',xp:90,cost:160,emoji:'🧶',kind:'outfit',level:7,art:'knit',slot:'head',set:'wanderer'},
  pet_witch:{name:'观星小巫师帽',xp:88,cost:155,emoji:'🧙',kind:'outfit',level:7,art:'witch',slot:'head',set:'space'},
  pet_moon:{name:'晚安月亮胸针',xp:100,cost:180,emoji:'🌙',kind:'outfit',level:7,art:'moon',slot:'body',anchor:'pin'},

  pet_raincoat:{name:'雨后散步披风',xp:120,cost:220,emoji:'🌧️',kind:'outfit',level:8,art:'raincoat',slot:'neck',set:'rain'},
  pet_ducky:{name:'雨洼小黄鸭',xp:110,cost:190,emoji:'🐥',kind:'outfit',level:8,art:'ducky',slot:'companion',anchor:'ground',set:'rain'},
  pet_snowman:{name:'暖巾小雪团',xp:108,cost:185,emoji:'⛄',kind:'outfit',level:8,art:'snowman',slot:'companion',anchor:'ground',set:'cozy'},

  pet_helmet:{name:'星际泡泡盔',xp:135,cost:240,emoji:'🫧',kind:'outfit',level:9,art:'helmet',slot:'head',set:'space'},
  pet_wings:{name:'森灵透明蝶翼',xp:130,cost:230,emoji:'🦋',kind:'outfit',level:9,art:'wings',slot:'neck',layer:'under',set:'garden'},
  pet_space:{name:'星际探险披风',xp:150,cost:300,emoji:'🪐',kind:'outfit',level:10,art:'space_cape',slot:'neck',layer:'under',set:'space'},
  pet_planet:{name:'环绕小土星',xp:145,cost:260,emoji:'💫',kind:'outfit',level:10,art:'planet',slot:'companion',anchor:'float',set:'space'}
};

// Strategic attributes for travel packing (stamina, climate resistance, lens framing)
export const SUPPLY_TRAITS={
  pet_snack:{stamina:1,range:'近郊散步',climates:['garden'],label:'轻巧解馋 · 适合庭园水乡漫步'},
  pet_berry:{stamina:1,range:'林间轻旅',climates:['garden','alpine'],label:'清甜果香 · 易吸引林间小鸟'},
  pet_feast:{stamina:2,range:'远山郊游',climates:['garden','island','alpine'],label:'丰盛分享 · 小动物同框率提升'},
  pet_soup:{stamina:2,range:'耐寒远行',climates:['polar','alpine'],label:'暖胃御寒 · 极境冰原与高山共鸣'},
  pet_bento:{stamina:3,range:'跨洋壮游',climates:['silk','island','alpine','polar'],label:'满格体力 · 全气候远征佳品'},
  pet_matcha:{stamina:2,range:'雅集寻幽',climates:['garden','alpine'],label:'茶香定神 · 东亚古迹写生共鸣'},
  pet_naan:{stamina:3,range:'大漠驼铃',climates:['silk','alpine'],label:'扎实耐饿 · 丝路荒漠远征共鸣'},
  pet_cocoa:{stamina:3,range:'雪线攀登',climates:['polar','alpine'],label:'醇厚暖身 · 冰川雪峰秘境共鸣'},
  pet_gelato:{stamina:2,range:'海岛乘风',climates:['island','garden'],label:'沁凉消暑 · 热带海湾与珊瑚共鸣'},
  pet_pack:{lens:'classic',lensName:'绘本取景',climates:['garden','island'],label:'轻便百搭 · 经典绘本明信片'},
  pet_sketchbook:{lens:'sketch',lensName:'水彩手稿',climates:['garden','silk'],label:'手绘速写 · 明信片附铅笔水彩肌理'},
  pet_map:{lens:'stamp',lensName:'寻迹手账',climates:['silk','island'],label:'古道寻访 · 易发现隐藏街巷彩蛋'},
  pet_tent:{lens:'camp',lensName:'篝火露营',climates:['alpine','polar'],label:'荒野扎营 · 解锁晨曦与暮色营地机位'},
  pet_compass:{lens:'film',lensName:'广角远眺',climates:['polar','island','silk'],label:'精准寻向 · 解锁高处远眺与星轨视野'},
  pet_lantern:{lens:'night',lensName:'提灯夜巡',climates:['silk','polar','garden'],label:'暖光夜游 · 专拍璀璨星夜与洞窟秘境'}
};

export function resolveWearable(effect){
  if(!effect)return null;
  if(PET_ITEMS[effect]?.kind==='outfit')return PET_ITEMS[effect];
  if(HEIRLOOM_OUTFITS[effect])return HEIRLOOM_OUTFITS[effect];
  return null;
}

export function normalizeEquipped(pet={}){
  const raw=pet.equipped&&typeof pet.equipped==='object'?pet.equipped:{};
  const heirlooms=new Set(pet.heirlooms||[]);
  const out={head:'',neck:'',body:'',companion:''};
  for(const [slot] of OUTFIT_SLOTS){
    const eff=raw[slot];
    if(!eff)continue;
    if(PET_ITEMS[eff]?.kind==='outfit'&&PET_ITEMS[eff].slot===slot&&!petItemLock(pet,eff))out[slot]=eff;
    else if(HEIRLOOM_OUTFITS[eff]?.slot===slot&&(heirlooms.has(eff)||pet.allowPreviewHeirloom))out[slot]=eff;
  }
  if(!Object.values(out).some(Boolean)&&pet.outfit){
    const w=resolveWearable(pet.outfit);
    if(w&&(w.kind==='heirloom'?(heirlooms.has(pet.outfit)||pet.allowPreviewHeirloom):!petItemLock(pet,pet.outfit))){
      const s=w.slot||'neck';
      if(Object.hasOwn(out,s))out[s]=pet.outfit;
    }
  }
  return out;
}

export function activePetSets(equipped={}){
  const worn=new Set(Object.values(equipped).filter(Boolean));
  return Object.entries(PET_SETS).filter(([,s])=>s.items.filter(i=>worn.has(i)).length>=s.min).map(([id,s])=>({id,...s}));
}

export function petItemLock(pet,effect){
  const item=PET_ITEMS[effect];if(!item)return '';
  if(item.ready===false)return '未解锁 · 正在准备';
  if(!pet?.owned)return '未解锁 · 先遇见宠物';
  return pet.level<item.level?'未解锁 · Lv.'+item.level:'';
}

export function petEffectLabel(effect){
  const p=PET_ITEMS[effect];
  if(!p)return effect==='pet_companion'?'小伙伴 / 重复 +60 经验':'';
  const slotName=p.kind==='outfit'?OUTFIT_SLOTS.find(([k])=>k===p.slot)?.[1]||'装扮':'';
  return (p.kind==='gear'?'行囊 · 旅行':p.kind==='food'?(p.specialty?p.specialty+' ·':'口粮 ·'):slotName+' · 首次')+' +'+p.xp+' 经验';
}
