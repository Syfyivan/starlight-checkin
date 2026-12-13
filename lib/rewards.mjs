export const CATEGORIES=[
  {id:'study',name:'学习资料',emoji:'🤖',tone:'mint',rate:5},
  {id:'sport',name:'运动健身',emoji:'🏃',tone:'sky',rate:8},
  {id:'healthy',name:'健康饮食',emoji:'🍎',tone:'mint',rate:9},
  {id:'essentials',name:'服饰鞋包',emoji:'🧥',tone:'peach',rate:10},
  {id:'beauty',name:'饰品香氛',emoji:'💍',tone:'lilac',rate:15},
  {id:'food',name:'零食饮料',emoji:'🧋',tone:'yellow',rate:20},
  {id:'play',name:'游戏玩具',emoji:'🎮',tone:'sky',rate:20},
  {id:'travel',name:'旅行远足',emoji:'🧭',tone:'sky',rate:12},
  {id:'craft',name:'手作拼搭',emoji:'🧶',tone:'peach',rate:10},
  {id:'experience',name:'线下体验',emoji:'🎡',tone:'lilac',rate:12},
  {id:'universal',name:'万能心愿',emoji:'🌈',tone:'rainbow',rate:20},
  {id:'custom',name:'特别约定',emoji:'🎁',tone:'mint',rate:10}
];
export const DEFAULT_RATES=Object.fromEntries(CATEGORIES.map(c=>[c.id,c.rate]));
export const TEMPLATES=[
  ['study','灵感充电卡','学习工具、课程订阅或参考资料报销额度。',20,'日常奖励','🤖'],
  ['study','学习订阅卡','书籍、课程或软件工具订阅，凭购买记录报销。',100,'进阶心愿','🚀'],
  ['study','学习大补给卡','大额学习用品、课程或工具订阅额度。',300,'大额心愿','✨'],
  ['sport','运动小物卡','运动配件或日常消耗品补贴。',20,'日常奖励','🏸'],
  ['sport','运动装备卡','自选运动用品，凭购买记录报销。',100,'进阶心愿','👟'],
  ['sport','运动大件心愿卡','大额运动装备或器械预算。',300,'大额心愿','🏅'],
  ['essentials','穿搭小物卡','袜子、配饰等日常服饰补贴。',30,'日常奖励','🧦'],
  ['essentials','服饰鞋包卡','挑选一件合适的衣物、鞋子或包袋，凭记录报销。',100,'进阶心愿','🧥'],
  ['essentials','衣橱焕新卡','为衣橱添置一件大额服饰或鞋包。',300,'大额心愿','👜'],
  ['beauty','香氛小补贴卡','首饰、护手霜或香氛小物补贴。',30,'日常奖励','🌷'],
  ['beauty','饰品香氛卡','首饰或香水预算，凭购买记录报销。',100,'进阶心愿','💍'],
  ['beauty','香氛饰品心愿卡','收藏一份大额首饰或香水心愿。',300,'大额心愿','🧚'],
  ['food','奶茶一杯卡','买一杯喜欢的饮品，凭消费记录报销。',20,'日常奖励','🧋'],
  ['food','小吃一顿卡','挑一份喜欢的小吃或简餐，凭记录报销。',50,'进阶心愿','🍟'],
  ['food','大吃一顿卡','好好吃一顿正餐，凭消费记录报销。',150,'大额心愿','🍲'],
  ['universal','随心小云朵卡','可按等额人民币转为任意品类卡，或直接凭记录报销。',20,'日常奖励','☁️'],
  ['universal','愿望都灵卡','不限品类的心愿额度，支持按面额 1:1 转换。',100,'进阶心愿','🌈'],
  ['study','文具小补贴卡','文具、电子书或学习资料的小额补贴。',5,'小额奖励','🕯️'],
  ['study','资料小卡','书籍、课程或学习工具的日常补贴。',10,'小额奖励','🍪'],
  ['study','课程书籍卡','书籍、课程或软件订阅，凭记录报销。',50,'进阶心愿','🌼'],
  ['sport','运动零嘴卡','运动水壶、护腕或补给的小额补贴。',5,'小额奖励','🐾'],
  ['sport','运动配件卡','运动配件或消耗品预算，凭购买记录报销。',10,'小额奖励','🪀'],
  ['sport','运动器材卡','为喜欢的运动添置一件趁手装备。',50,'进阶心愿','🏀'],
  ['essentials','袜子配饰卡','服饰或日常配件的小额补贴。',5,'小额奖励','🧦'],
  ['essentials','日常衣物卡','添置日常衣物配件，或合成更大额度。',10,'小额奖励','🧵'],
  ['essentials','穿搭预算卡','衣鞋包购买额度，凭消费记录报销。',50,'进阶心愿','👒'],
  ['beauty','饰品小物卡','首饰或香氛的小额补贴，也可积攒合成。',5,'小额奖励','🌸'],
  ['beauty','香氛小卡','积攒首饰或香氛的小额预算。',10,'小额奖励','💫'],
  ['beauty','香氛预算卡','首饰或香氛的专项购买预算。',50,'进阶心愿','🪻'],
  ['food','零嘴小卡','买一颗糖或小点心的随手补贴。',2,'小额奖励','🍬'],
  ['food','饮品加料卡','小吃或饮品小额补贴，凭消费记录报销。',5,'小额奖励','🧋'],
  ['food','下午茶小卡','一份点心或饮品，也可合成更大餐券。',10,'小额奖励','🥨'],
  ['food','美餐一顿卡','挑一份喜欢吃的餐食，凭记录报销。',30,'日常奖励','🥟'],
  ['universal','随心万能小卡','按面额 1:1 转换任意品类，或直接凭记录报销。',5,'小额奖励','🍡'],
  ['universal','随心心愿卡','学习、运动或生活心愿，等额转换为任意品类卡。',50,'进阶心愿','🌦️']
].map(([category,title,description,yuan,tier,emoji],index)=>({template_id:`wish-${index+1}`,category,title,description,face_cents:yuan*100,tier,emoji,tone:CATEGORIES.find(c=>c.id===category).tone,stock:3,weight:Math.max(1,Math.round((yuan<=10?20:yuan<=30?8:yuan<=100?3:1)*(category==='universal'?.4:1))),wait_days:0,active:true}));

TEMPLATES.push({template_id:'room-rename',category:'custom',effect:'room_rename',title:'小屋改名卡',description:'为小屋更换 7 天名称，到期自动恢复原名；未使用时不计时。',face_cents:0,cost:20,tier:'功能卡',emoji:'🏡',tone:'sky',stock:3,weight:5,wait_days:0,active:true});

for(const [template_id,category,title,yuan,emoji,description] of [
  ['healthy-5','healthy','水果牛奶卡',5,'🍎','水果、牛奶等日常健康食品补贴。'],
  ['healthy-10','healthy','健康早餐卡',10,'🥚','一份营养早餐，或补充水果牛奶。'],
  ['healthy-20','healthy','好好吃饭卡',20,'🥗','日常正餐、蔬菜与水果预算。'],
  ['healthy-50','healthy','生鲜补给卡',50,'🥑','采购日常生鲜食材，适用范围由发奖人约定。'],
  ['play-5','play','积木零件卡',5,'🧩','拼图、积木或小玩具补贴。'],
  ['play-10','play','桌游玩具卡',10,'🎲','桌游、卡牌或小玩具预算。'],
  ['play-30','play','游戏存档卡',30,'🎮','自选游戏或玩具的购买预算。'],
  ['play-100','play','周末畅玩卡',100,'🕹️','一款游戏、一套积木或玩具，凭购买记录报销。']
]){const c=CATEGORIES.find(c=>c.id===category);TEMPLATES.push({template_id,category,title,description,face_cents:yuan*100,tier:yuan<=10?'日常奖励':'进阶奖励',emoji,tone:c.tone,stock:3,weight:yuan<=10?20:5,wait_days:0,active:true});}

// These are opt-in ideas for givers, never an automatic promise or a stock refill.
for(const [template_id,category,title,yuan,cost,emoji,description] of [
  ['travel-10','travel','出行零钱卡',10,null,'🧭','旅行基金补贴，交通或门票用途提前与发奖人约定。'],
  ['travel-50','travel','旅途基金卡',50,null,'🚞','为下一趟出行积累预算，凭约定消费记录报销。'],
  ['travel-200','travel','下一站基金卡',200,null,'🧳','大额旅行基金；目的地、时间与报销范围共同商定。'],
  ['travel-notebook-10','travel','口袋见闻本',10,null,'📓','一本随身小笔记本，凭购买记录报销。'],
  ['travel-journal-30','travel','旅行手账匣',30,null,'🗺️','手账本、贴纸或记录文具补贴，凭购买记录报销。'],
  ['craft-5','craft','手工材料小卡',5,null,'🟠','拼豆、彩纸等手工材料补贴。'],
  ['craft-10','craft','手作开工包',10,null,'🧶','黏土、毛线或拼豆材料补贴，与发奖人一起挑选。'],
  ['craft-30','craft','拼搭模型卡',30,null,'🧱','积木、拼搭零件或拼图材料补贴，凭购买记录报销。'],
  ['craft-tools-30','craft','手工工具箱',30,null,'🧰','手工工具补贴；需加热或锋利的工具请共同挑选使用。'],
  ['craft-100','craft','手作套装卡',100,null,'🎨','一套手工材料或拼搭套装，凭约定购买记录报销。'],
  ['experience-museum','experience','博物馆探访日',0,80,'🏛️','约定一次博物馆参观，门票、交通与时间提前商定。'],
  ['experience-craft','experience','一起做手工',0,120,'🪡','约定一次双人手工时光，材料与时长由双方商定，完成后核销。'],
  ['experience-stars','experience','天文馆 / 观星夜',0,150,'🔭','约定一次观星或天文馆参观，场地与时间提前商定。'],
  ['experience-kitchen','experience','一起下厨约定',0,100,'🥣','和发奖人一起做一道菜或烘焙点心，食材与安排提前商定。'],
  ['travel-picnic','travel','公园野餐约定',0,120,'🧺','约定一次公园野餐，地点、食物与时间共同决定（非现金报销卡）。'],
  ['travel-halfday','travel','周末半日出行',0,250,'🌳','约定一次半日远足或城市漫步，路线与费用提前商定，完成后核销。']
]){const c=CATEGORIES.find(c=>c.id===category);TEMPLATES.push({template_id,category,title,description,face_cents:yuan*100,...(cost===null?{}:{cost}),tier:yuan?'探索基金':'线下约定',emoji,tone:c.tone,stock:1,weight:0,wait_days:0,active:true});}
