import {WORLD_STOPS} from '../public/world-stops.js';
import {randomInt} from 'node:crypto';
import {id,now,hash,string,requireThat} from './store.mjs';
import {dayAt} from './common.mjs';
import {PET_ITEMS} from './pets.mjs';
import {petItemLock,STOP_DYE_DROPS,NATURAL_DYES} from '../public/pet-catalog.js';
import {TRAVEL_NOTES,KEEPSAKES,THEMED_ROUTES,PLACE_SPECIALTY,PLACE_CAMEO,PLACE_CLIMATE,CLIMATE_LABELS,evaluatePackingStrategy,composeReturnLetter,composeMidwayLetter,packingCombos,midwayChoices,routeFor,ROUTE_NAMES} from '../public/travel-notes.js';

const HOUR=3600_000,DAY=24*HOUR;
export const TRAVEL_DURATION_ODDS=[
  {hours:12,probability:.5},{hours:24,probability:.3},
  {hours:48,probability:.15},{hours:72,probability:.05}
];
export const TRAVEL_GIFT_ODDS=[
  {kind:'story',title:'带回旅行见闻',probability:.7},
  {kind:'ticket',title:'见闻 + 1 次抽奖机会',probability:.2},
  {kind:'food',title:'见闻 + 远方风物口粮',probability:.08},
  {kind:'outfit',title:'见闻 + 旅途纪念配饰',probability:.02}
];
export const BLESSING_CHARMS={
  clover:{id:'clover',name:'四叶草顺风笺',badge:'顺风护身符'},
  lantern:{id:'lantern',name:'暖光小提灯笺',badge:'暖光护身符'},
  compass:{id:'compass',name:'归途指北针笺',badge:'寻宝护身符'},
  star:{id:'star',name:'折纸幸运星笺',badge:'星愿护身符'}
};

// Fictional postcards with verified UNESCO cultural & natural summaries.
export const TRAVEL_STORIES=[
  {id:'great-wall',place:'中国 · 长城',source:'https://whc.unesco.org/en/list/438/',story:'山风把远处的云吹散时，青灰色的城墙顺着山脊一直绵延到看不见的地方。向导说长城从春秋战国起便陆续修建、相连，直到明代才连成今天的模样。我在烽火台边坐了一会儿，用铅笔描下了起伏的城垛线条。'},
  {id:'fujian-tulou',place:'中国 · 福建土楼',source:'https://whc.unesco.org/en/list/1113/',story:'穿过厚实的夯土大门，眼前豁然开朗——圆形的大院子里晒着竹匾、挂着灯笼，四层木廊围着同一片天空。原来土楼有圆也有方，几十户人家共用一口水井和中央天井，走进院子就像钻进一座热闹的小村庄。'},
  {id:'lijiang',place:'中国 · 丽江古城',source:'https://whc.unesco.org/en/list/811/',story:'顺着青石板巷慢慢走，清亮的雪山溪水就贴着脚边拐过街角。古城的古老供水系统把溪水分成三眼井，上池饮用、中池洗菜、下池洗衣，木构民居也融着纳西与中原手艺。傍晚听着水声走完一条巷子，脚步都不自觉慢了下来。'},
  {id:'kyoto',place:'日本 · 京都',source:'https://whc.unesco.org/en/list/688/',story:'在古寺的木廊边坐了一下午，白沙被耙出细密的水纹，青苔围着石灯笼安静地晒太阳。京都建城于公元 794 年，木结构古建与庭园艺术流传至今。风吹过枫枝沙沙作响，我把这一角庭院画下来夹进信封。'},
  {id:'taj-mahal',place:'印度 · 阿格拉',source:'https://whc.unesco.org/en/list/252/',story:'清晨水池平静得没有一丝风，泰姬陵的白色大理石穹顶在朝阳下泛出极淡的暖粉色，连同四座宣礼塔一起倒映在水里。走近墙面才看见，雪白石壁上镶满彩色天然石片拼出的藤蔓花纹，精致得让人舍不得挪开眼。'},
  {id:'quirigua',place:'危地马拉 · 基里瓜',source:'https://whc.unesco.org/en/list/149/',story:'热带绿草地里立着几块比树还高的砂岩石碑，正反两面密密麻麻刻着玛雅统治者肖像与象形历法铭文。风吹雨打了一千多年，石面上的羽饰和日期符号依然分明。我在本子上小心描下了一角碑纹，准备回去翻给你看。'},
  {id:'niokolo-koba',place:'塞内加尔 · 尼奥科罗-科巴',source:'https://whc.unesco.org/en/list/153/',story:'沿着冈比亚河岸的高草坡举起望远镜，浅滩边有成群水鸟起落，远处的稀树草原上走过几只羚羊。这片河岸森林与草原养育着百余种野生动物，我把脚步放得很轻，只在方格纸上描下了河泥里几枚小小的蹄印。'},
  {id:'los-glaciares',place:'阿根廷 · 冰川国家公园',source:'https://whc.unesco.org/en/list/145/',story:'站在木栈道上望着前方几十米高的冰墙，冰缝深处透出干净的灰蓝色。忽然一阵闷响，一块巨大的冰棱从边缘崩落进冰川湖，激起一整圈白浪。我在画纸上调了三种浅蓝，想把浮冰慢慢飘远的样子记下来。'},
  {id:'mogao',place:'中国 · 敦煌莫高窟',source:'https://whc.unesco.org/en/list/440/',story:'鸣沙山东麓的断崖上密密麻麻排着石窟，走进微暗的洞室，千年壁画里的青金、石绿与土红依然沉静温润。莫高窟同时留存着彩塑与壁画，我在本子角上临摹了一截飞天飘带，又顺手记下了几种天然矿石的颜色。'},
  {id:'terracotta-army',place:'中国 · 西安兵马俑',source:'https://whc.unesco.org/en/list/441/',story:'原以为排成方阵的陶俑长得差不多，趴在护栏边细看才发现，发髻、胡须、眉眼和甲片绑带几乎没有两尊完全重复。我拿出铅笔在本子上画了三张圆脸，只换了一对眉毛，神情立马变得大不一样。'},
  {id:'jiuzhaigou',place:'中国 · 九寨沟',source:'https://whc.unesco.org/en/list/637/',story:'走进山林没多远就听见水声，澄澈的湖水倒映着松林，水底的枯木挂满浅青色钙华，转身不远又是哗啦啦跌落的宽瀑布。我用同一支蓝铅笔，横着扫出安静的海子，再竖着拉出飞瀑，把两种水声都装进了画里。'},
  {id:'grand-canyon',place:'美国 · 科罗拉多大峡谷',source:'https://whc.unesco.org/en/list/75/',story:'站在峡谷边缘往下望，科罗拉多河远得像一条灰绿细线，两岸峭壁却清楚露出红褐、赭黄与浅灰层层叠叠的岩层。河流花了数百万年才切开这片高原。我拿几张彩纸叠起来剪出一道弯口，刚好能看清地层颜色。'},
  ...WORLD_STOPS.map(({id,place,source,letter})=>({id,place,source,letter,story:letter}))
];

function preferredDestinations(candidates,route){
  const preferred=candidates.filter(place=>TRAVEL_NOTES[place.id].theme===route);
  return preferred.length?preferred:candidates;
}

function pick(entries,random){
  let value=random(10000);requireThat(Number.isInteger(value)&&value>=0&&value<10000,'旅行目的地抽签暂时不可用，请稍后再试',503);
  for(const entry of entries){value-=Math.round(entry.probability*10000);if(value<0)return entry;}
  throw new Error('Travel probabilities must total 100%');
}
function storyOf(trip){return JSON.parse(trip.story);}
function publicTrip(trip,at){
  if(!trip)return null;
  const st=storyOf(trip);
  const climate=st.climate||PLACE_CLIMATE[st.id]||'garden';
  return {
    id:trip.id,departure:trip.departure,returnAt:trip.return_at,durationHours:trip.duration_hours,xp:trip.xp,
    destination:trip.destination,remainingMs:Math.max(0,trip.return_at-at),supplies:JSON.parse(trip.supplies),
    pet:st.pet||null,buddyPet:st.buddyPet||null,placeId:st.id,route:st.route||'surprise',
    climate,climateHint:CLIMATE_LABELS[climate]?.direction||'',lens:st.lens||'classic',
    starRank:st.starRank||1,fx:st.fx||'',cameraPose:st.cameraPose||'',
    tailwindCount:st.tailwindCount||0,blessing:st.blessing||null,
    mood:st.mood||'day',cameo:st.cameo||'',combos:st.combos||[],
    choiceId:st.choiceId||'',choiceLabel:st.choiceLabel||'',choices:midwayChoices(st.id)
  };
}

export class Travel {
  constructor(store){this.s=store;}
  destinationPool(space){
    const history=this.s.all(`SELECT json_extract(story,'$.id') AS place, COUNT(*) AS visits
      FROM pet_trips WHERE space_id=? AND status='returned' GROUP BY place
      ORDER BY MAX(departure) DESC, MAX(rowid) DESC`,space);
    const visits=new Map(history.map(row=>[row.place,row.visits]));
    const unseen=TRAVEL_STORIES.filter(place=>!visits.has(place.id));
    if(unseen.length)return unseen;
    const previous=history[0].place;
    const others=TRAVEL_STORIES.filter(place=>place.id!==previous);
    const fewest=Math.min(...others.map(place=>visits.get(place.id)));
    return others.filter(place=>visits.get(place.id)===fewest);
  }
  weeklyOffer(space,at){
    const today=dayAt(at),date=new Date(today+'T00:00:00Z');
    date.setUTCDate(date.getUTCDate()-(date.getUTCDay()+6)%7);
    const week=date.toISOString().slice(0,10);
    const days=this.s.get('SELECT COUNT(DISTINCT day) n FROM completions WHERE space_id=? AND done=1 AND day BETWEEN ? AND ?',space,week,today).n;
    const used=!!this.s.get("SELECT 1 FROM pet_trips WHERE space_id=? AND json_extract(story,'$.chosenWeek')=? LIMIT 1",space,week);
    const choices=[];
    if(days>=3&&!used){
      const index=Math.floor(date.getTime()/(7*DAY))+parseInt(hash(space).slice(0,6),16);
      let candidates=this.destinationPool(space);
      for(const theme of ['nature','culture']){
        if(!candidates.length)break;
        const pool=preferredDestinations(candidates,theme);
        const {id,place}=pool[index%pool.length];
        choices.push({id,place});
        candidates=candidates.filter(other=>other.id!==id);
      }
    }
    return {week,days,used,choices};
  }
  tailwindStatus(space,trip,at=Date.now(),pomoReady=false){
    const day=dayAt(at);
    const doneTasks=this.s.get('SELECT COUNT(*) n FROM completions WHERE space_id=? AND day=? AND done=1',space,day).n;
    const timings=this.s.progress.times(space,day,at);
    const focusMs=Object.values(timings).reduce((sum,t)=>sum+(t.elapsed_ms||0),0);
    const focusUnits=Math.floor(focusMs/(10*60_000));
    const st=trip?storyOf(trip):{};
    const pomoCredit=(pomoReady||st.pomoTailwindUsed)?1:0;
    const earned=Math.min(3,doneTasks+focusUnits+pomoCredit);
    const used=st.tailwindCount||0;
    return {earned,used,available:Math.max(0,earned-used),max:3,doneTasks,focusMinutes:Math.floor(focusMs/60_000),pomoUsed:!!st.pomoTailwindUsed};
  }
  partnerPetSnapshot(space,seed=0){
    const room=this.s.get('SELECT learner_id,giver_id,family_id FROM spaces WHERE id=?',space);
    if(!room)return null;
    let candidateSpaces=[];
    if(room.family_id){
      candidateSpaces=this.s.all("SELECT id,learner_id FROM spaces WHERE family_id=? AND id<>? AND status='active'",room.family_id,space);
    }else if(room.giver_id){
      candidateSpaces=this.s.all("SELECT id,learner_id FROM spaces WHERE learner_id=? AND status='active'",room.giver_id);
    }
    const valid=[];
    for(const sp of candidateSpaces){
      const p=this.s.pets.state(sp.id);
      if(p.owned&&!p.growth?.isEgg){
        const owner=this.s.get('SELECT name FROM users WHERE id=?',sp.learner_id);
        valid.push({ownerName:owner?.name||'伙伴',form:p.form,stage:p.stage,growth:p.growth,outfit:p.outfit,equipped:p.equipped,slotDyes:p.slotDyes,transforms:p.transforms});
      }
    }
    if(!valid.length)return null;
    return valid[seed%valid.length];
  }
  canPartnerBless(user,space){
    const room=this.s.get('SELECT learner_id,giver_id,family_id,status FROM spaces WHERE id=?',space);
    if(!room||room.status!=='active'||room.learner_id===user.id)return false;
    if(room.giver_id===user.id)return true;
    if(room.family_id)return !!this.s.get('SELECT 1 FROM family_members WHERE family_id=? AND user_id=?',room.family_id,user.id);
    return false;
  }
  leaveBlessing(user,body){return this.atomic(()=>{
    const space=this.s.viewSpace(user,body.space_id);
    requireThat(this.canPartnerBless(user,space),'只有小屋发奖人或家庭伙伴才能悄悄塞入旅途护身符哦',403);
    const charmObj=BLESSING_CHARMS[body.charm||'clover'];
    requireThat(charmObj,'请选择一枚旅途护身符');
    const note=body.note?string(body.note,'护身符寄语',60):'一路顺风，记得早点寄信回来呀';
    const blessing={id:id().slice(0,8),senderId:user.id,senderName:user.name,charm:charmObj.id,charmBadge:charmObj.badge,note,created:now()};
    const activeTrip=this.s.get("SELECT * FROM pet_trips WHERE space_id=? AND status='away'",space);
    if(activeTrip){
      const st=storyOf(activeTrip);
      requireThat(!st.blessing,'这趟旅程已经收到过一枚旅途护身符啦',409);
      const nextStar=Math.min(3,(st.starRank||1)+1);
      const nextStory={...st,blessing,starRank:nextStar};
      this.s.run('UPDATE pet_trips SET xp=xp+15,story=? WHERE id=?',JSON.stringify(nextStory),activeTrip.id);
      this.s.community.audit(user,space,'pet.travel.blessing','给远行中的小伙伴捎去一枚'+charmObj.name,{tripId:activeTrip.id,charm:charmObj.id});
      return {ok:true,appliedToTrip:true,blessing,note:'护身符已随风追上旅途中的小伙伴（归来 +15 经验，明信片升星）。'};
    }
    const existing=this.s.get('SELECT space_id FROM pet_room_blessings WHERE space_id=? AND used_trip_id IS NULL',space);
    requireThat(!existing,'门口小桌上已经放好一枚待出发的护身符了',409);
    this.s.run('INSERT INTO pet_room_blessings(space_id,giver_id,giver_name,amulet,note,used_trip_id,created) VALUES(?,?,?,?,?,NULL,?) ON CONFLICT(space_id) DO UPDATE SET giver_id=excluded.giver_id,giver_name=excluded.giver_name,amulet=excluded.amulet,note=excluded.note,used_trip_id=NULL,created=excluded.created',space,user.id,user.name,charmObj.id,note,blessing.created);
    this.s.community.audit(user,space,'pet.travel.blessing','在小屋门口放了一枚'+charmObj.name,{charm:charmObj.id});
    return {ok:true,appliedToTrip:false,blessing,note:'已放在门口小桌上，下次小伙伴出发会自动带上。'};
  });}
  cheerTailwind(user,body,at=Date.now()){return this.atomic(()=>{
    const space=this.s.ownSpace(user,body);
    const trip=this.s.get("SELECT * FROM pet_trips WHERE space_id=? AND status='away'",space);
    requireThat(trip&&(!body.trip_id||body.trip_id===trip.id),'小伙伴目前不在旅途中',409);
    const st=storyOf(trip);
    const pomoReady=body.pomodoro_done===true&&!st.pomoTailwindUsed;
    const baseQuota=this.tailwindStatus(space,trip,at,false);
    const quota=this.tailwindStatus(space,trip,at,pomoReady);
    requireThat((st.tailwindCount||0)<quota.max,'这趟旅程的 3 次顺风应援已全部送出');
    requireThat(quota.available>0,'今天先完成 1 项计划、任务计时满 10 分钟或完成 1 轮番茄钟后，即可送出 1 次顺风应援');
    const usedPomo=baseQuota.available===0&&pomoReady;
    const nextTailwind=(st.tailwindCount||0)+1;
    const nextStar=Math.min(3,Math.max(st.starRank||1,nextTailwind>=2?3:2));
    const shortenedReturn=Math.max(trip.departure+60_000,Math.min(trip.return_at,Math.max(at+60_000,trip.return_at-90*60_000)));
    const bonusXp=10;
    // Study Tailwind eliminates the 70% empty-handed rate: guarantees bringing home a regional delicacy or lucky ticket!
    let nextGift=JSON.parse(trip.gift);
    let giftUpgraded=false;
    if(!nextGift){
      const foodEff=PLACE_SPECIALTY[st.id]||'pet_snack';
      nextGift={kind:'item',amount:1,effect:foodEff,title:PET_ITEMS[foodEff].name};
      giftUpgraded=true;
    }else if(nextTailwind>=2&&nextGift.kind==='item'&&st.tailwindGiftUpgraded){
      nextGift={kind:'ticket',amount:1,title:'顺风奇遇捎来的抽奖机会'};
      giftUpgraded=true;
    }
    const nextStory={...st,tailwindCount:nextTailwind,starRank:nextStar,pomoTailwindUsed:!!(st.pomoTailwindUsed||usedPomo),tailwindGiftUpgraded:!!(st.tailwindGiftUpgraded||giftUpgraded)};
    this.s.run('UPDATE pet_trips SET return_at=?,xp=xp+?,story=?,gift=? WHERE id=?',shortenedReturn,bonusXp,JSON.stringify(nextStory),JSON.stringify(nextGift),trip.id);
    this.s.community.audit(user,space,'pet.travel.tailwind','用今日学习专注为小伙伴送出顺风应援',{tripId:trip.id,tailwindCount:nextTailwind,bonusXp,giftUpgraded});
    return {ok:true,tailwindCount:nextTailwind,bonusXp,giftUpgraded,travel:this.state(space,at),note:'顺风应援已送达，归程缩短 1.5 小时、明信片升星'+(giftUpgraded?'，回来会带一份当地风物。':'。')};
  });}
  foundKeepsake(space,place){
    return !!this.s.get("SELECT 1 FROM pet_trips WHERE space_id=? AND status='returned' AND json_extract(story,'$.keepsake')=? LIMIT 1",space,place);
  }
  findKeepsake(user,body){return this.atomic(()=>{
    const space=this.s.ownSpace(user,body);
    requireThat(typeof body.trip_id==='string'&&body.trip_id.length<=100,'请选择一张明信片');
    const trip=this.s.get("SELECT * FROM pet_trips WHERE id=? AND space_id=? AND status='returned'",body.trip_id,space);
    requireThat(trip,'等小伙伴回家后，再打开它的旅行口袋吧',404);
    const story=storyOf(trip),clue=KEEPSAKES[story.id];
    requireThat(clue&&Number.isInteger(body.choice)&&body.choice>=0&&body.choice<clue.items.length,'选一件线索里提到的东西吧');
    if(this.foundKeepsake(space,story.id))return {ok:true,found:true};
    if(body.choice!==clue.answer)return {ok:true,found:false};
    this.s.run('UPDATE pet_trips SET story=? WHERE id=?',JSON.stringify({...story,keepsake:story.id}),trip.id);
    this.s.community.audit(user,space,'pet.travel.keepsake','收好旅行纪念物 · '+clue.items[clue.answer],{tripId:trip.id,place:story.id});
    return {ok:true,found:true};
  });}
  chooseDirection(user,body){return this.atomic(()=>{
    const space=this.s.ownSpace(user,body);
    const trip=this.s.get("SELECT * FROM pet_trips WHERE space_id=? AND status='away'",space);
    requireThat(trip&&(!body.trip_id||body.trip_id===trip.id),'小伙伴目前不在旅途中',409);
    const story=storyOf(trip),options=midwayChoices(story.id);
    const picked=options.find(o=>o.id===body.choice);
    requireThat(picked,'请选择一条旅途小建议');
    if(story.choiceId)return {ok:true,already:true,choice:story.choiceId,travel:this.state(space)};
    const pet=this.s.pets.state(space);
    const wandererBonus=(pet.activeSets||[]).some(s=>s.id==='wanderer')?8:0;
    const bonusXp=12+wandererBonus;
    const nextStar=Math.min(3,(story.starRank||1)+1);
    const nextStory={
      ...story,
      choiceId:picked.id,
      choiceLabel:picked.label,
      postscript:picked.postscript,
      mood:picked.mood||story.mood||'day',
      fx:picked.fx||story.fx||'',
      cameraPose:picked.cameraPose||story.cameraPose||'',
      starRank:nextStar,
      cameo:picked.cameo?(PLACE_CAMEO[story.id]||'dove'):(story.cameo||'')
    };
    this.s.run('UPDATE pet_trips SET xp=xp+?,story=? WHERE id=?',bonusXp,JSON.stringify(nextStory),trip.id);
    this.s.community.audit(user,space,'pet.travel.choice','给旅途中的小伙伴回了一张便签 · '+picked.label,{tripId:trip.id,choice:picked.id,bonusXp});
    return {ok:true,choice:picked.id,bonusXp,travel:this.state(space)};
  });}
  sharePostcard(user,body){return this.atomic(()=>{
    const space=this.s.ownSpace(user,body);
    requireThat(typeof body.trip_id==='string'&&body.trip_id.length<=100,'请选择一张明信片');
    const trip=this.s.get("SELECT * FROM pet_trips WHERE id=? AND space_id=? AND status='returned'",body.trip_id,space);
    requireThat(trip,'先等这张明信片送到吧',404);
    const room=this.s.get('SELECT giver_id,family_id FROM spaces WHERE id=?',space);
    let recipientIds=[];
    if(room?.giver_id)recipientIds=[room.giver_id];
    else if(room?.family_id)recipientIds=this.s.all('SELECT user_id FROM family_members WHERE family_id=? AND user_id<>?',room.family_id,user.id).map(r=>r.user_id);
    requireThat(recipientIds.length,'在双人小屋或家庭里，才能把明信片分享给伙伴');
    const st=storyOf(trip),note=st.memory?`\n\n「${user.name}的笔记」：${st.memory}`:'';
    requireThat(!st.shared,'这张明信片已经抄送给小屋伙伴',409);
    for(const rid of recipientIds){
      this.s.community.notice(user,rid,`明信片分享 · ${trip.destination}`,`${user.name} 寄来一张小伙伴从「${trip.destination}」带回的旅行明信片：\n\n${st.story}${st.postscript?'\n\n'+st.postscript:''}${note}`);
    }
    this.s.run('UPDATE pet_trips SET story=? WHERE id=?',JSON.stringify({...st,shared:true}),trip.id);
    this.s.community.audit(user,space,'pet.travel.share','把旅行明信片寄给小屋伙伴 · '+trip.destination,{tripId:trip.id,recipients:recipientIds.length});
    return {ok:true,sent:recipientIds.length};
  });}
  atomic(fn){
    this.s.db.exec('SAVEPOINT pet_travel');
    try{const result=fn();this.s.db.exec('RELEASE pet_travel');return result;}
    catch(error){this.s.db.exec('ROLLBACK TO pet_travel; RELEASE pet_travel');throw error;}
  }
  postcard(trip,keepsakes,includeVariants=false){
    const story=storyOf(trip),gift=this.s.get('SELECT claimed_at,gift FROM mail_gifts WHERE mail_id=?',trip.mail_id),task=story.practiceTaskId?this.s.get('SELECT id,title,archived FROM tasks WHERE id=? AND space_id=?',story.practiceTaskId,trip.space_id):null;
    const dyeKey=story.unlockedDye||STOP_DYE_DROPS[story.id]||'';
    const variants=includeVariants?this.s.all("SELECT id,return_at,story FROM pet_trips WHERE space_id=? AND status='returned' AND json_extract(story,'$.id')=? ORDER BY COALESCE(json_extract(story,'$.starRank'),1) DESC, return_at DESC LIMIT 6",trip.space_id,story.id).map(r=>{
      const rs=storyOf(r);
      return {id:r.id,starRank:rs.starRank||1,mood:rs.mood||'day',lens:rs.lens||'classic',returnAt:r.return_at};
    }):undefined;
    return {
      id:trip.id,placeId:story.id,destination:trip.destination,returnAt:trip.return_at,xp:trip.xp,mailId:trip.mail_id,
      story:story.story,letterBadge:story.letterBadge||'',postscript:story.postscript||'',choiceLabel:story.choiceLabel||'',shared:!!story.shared,
      mood:story.mood||'day',cameo:story.cameo||'',combos:story.combos||[],
      lens:story.lens||'classic',candidMoment:story.candidMoment||'',fx:story.fx||'',cameraPose:story.cameraPose||'',starRank:story.starRank||1,
      tailwindCount:story.tailwindCount||0,blessing:story.blessing||null,buddyPet:story.buddyPet||null,
      dyeId:dyeKey,dyeBadge:NATURAL_DYES[dyeKey]?.badge||'',
      ...(variants?{variants}:{}),
      source:story.source,pet:story.pet||null,knowledge:story.knowledge||TRAVEL_NOTES[story.id]||null,
      keepsakeFound:keepsakes?keepsakes.has(story.id):this.foundKeepsake(trip.space_id,story.id),
      memory:story.memory||'',practiceTask:task||null,claimed:!!gift?.claimed_at,hasGift:!!gift,giftTitle:gift?JSON.parse(gift.gift).title:''
    };
  }
  readPostcard(user,query){const space=this.s.viewSpace(user,query.space_id);requireThat(typeof query.trip_id==='string'&&query.trip_id.length<=100,'请选择一张明信片');const trip=this.s.get("SELECT * FROM pet_trips WHERE id=? AND space_id=? AND status='returned'",query.trip_id,space);requireThat(trip,'这张明信片还没送到，或不在这间小屋',404);return this.postcard(trip,null,true);}
  remember(user,body){return this.atomic(()=>{
    requireThat(typeof body.trip_id==='string'&&body.trip_id.length<=100,'请选择一张明信片');
    const space=this.s.ownSpace(user,body),trip=this.s.get("SELECT * FROM pet_trips WHERE id=? AND space_id=? AND status='returned'",body.trip_id,space);requireThat(trip,'先等这张明信片送到吧',404);
    requireThat(typeof body.memory==='string'&&body.memory.trim().length<=240,'小发现最多写 240 字');const story=storyOf(trip);
    requireThat((story.memory||'')===body.expectedMemory,'小发现刚有更新，重新打开后再记吧',409);
    const memory=body.memory.trim();if(memory!==(story.memory||'')){this.s.run('UPDATE pet_trips SET story=? WHERE id=?',JSON.stringify({...story,memory}),trip.id);this.s.community.audit(user,space,'pet.travel.memory','记下旅行小发现 · '+trip.destination,{tripId:trip.id,memory});}
    return {ok:true};
  });}
  practice(user,body){return this.atomic(()=>{
    requireThat(typeof body.trip_id==='string'&&body.trip_id.length<=100,'请选择一张明信片');
    const space=this.s.ownSpace(user,body),trip=this.s.get("SELECT * FROM pet_trips WHERE id=? AND space_id=? AND status='returned'",body.trip_id,space);requireThat(trip,'先等这张明信片送到吧',404);
    const story=storyOf(trip),knowledge=story.knowledge||TRAVEL_NOTES[story.id];requireThat(knowledge,'这张旧明信片暂时没有配套的小计划');
    if(story.practiceTaskId)return {ok:true,already:true,task_id:story.practiceTaskId};
    const settings=this.s.settings(space),result=this.s.createTasks(user,{space_id:space,tasks:[{title:knowledge.practice,estimated_minutes:knowledge.minutes,category:'学习',task_kind:'normal',recurrence:'once',quadrant:'not-urgent-important',points:settings.defaultPoints,difficulty:settings.defaultDifficulty,start_date:body.start_date}]});
    this.s.run('UPDATE pet_trips SET story=? WHERE id=?',JSON.stringify({...story,practiceTaskId:result.ids[0]}),trip.id);
    this.s.community.audit(user,space,'pet.travel.practice','把旅行发现变成学习计划',{tripId:trip.id,title:knowledge.practice,taskId:result.ids[0]});
    return {ok:true,task_id:result.ids[0],bonus:result.bonus};
  });}
  state(space,at=Date.now()){
    const pet=this.s.pets.state(space),owned=pet.owned;
    const room=this.s.get('SELECT status FROM spaces WHERE id=?',space);
    const trip=this.s.get("SELECT * FROM pet_trips WHERE space_id=? AND status='away'",space);
    const latest=this.s.get("SELECT * FROM pet_trips WHERE space_id=? AND status='returned' ORDER BY return_at DESC LIMIT 1",space);
    const supplies=this.s.all("SELECT c.id,c.title,c.effect,c.emoji,c.available FROM cards c JOIN spaces s ON s.id=c.space_id WHERE c.space_id=? AND c.user_id=s.learner_id AND c.status='ready'",space)
      .filter(c=>['food','gear'].includes(PET_ITEMS[c.effect]?.kind)&&!petItemLock(pet,c.effect)&&Date.parse(c.available)<=at)
      .map(c=>({id:c.id,title:c.title,effect:c.effect,emoji:c.emoji,kind:PET_ITEMS[c.effect].kind,xp:PET_ITEMS[c.effect].xp}));
    const blocked=!owned?'先在抽奖里遇见一位小伙伴吧':pet.growth?.isEgg?'先孵化小伙伴，再准备出发吧':room?.status!=='active'?'小屋已收起，旅途来信仍会送到':trip?'小伙伴正在旅行，等它回来再出发吧':this.s.balance(space)<0?'先补足学习币待补余额吧':!supplies.length?'先去商城准备一份口粮或行囊吧':'';
    const keepsakes=new Set(this.s.all("SELECT DISTINCT json_extract(story,'$.keepsake') place FROM pet_trips WHERE space_id=? AND status='returned' AND json_extract(story,'$.keepsake') IS NOT NULL",space).map(t=>t.place));
    const history=this.s.all("SELECT * FROM pet_trips WHERE space_id=? AND status='returned' ORDER BY return_at DESC,id DESC LIMIT 6",space).map(t=>this.postcard(t,keepsakes));
    const stamps=this.s.all(`SELECT place,id,visits,bestStar FROM (
      SELECT json_extract(story,'$.id') AS place,id,
        COUNT(*) OVER (PARTITION BY json_extract(story,'$.id')) AS visits,
        MAX(COALESCE(json_extract(story,'$.starRank'),1)) OVER (PARTITION BY json_extract(story,'$.id')) AS bestStar,
        ROW_NUMBER() OVER (PARTITION BY json_extract(story,'$.id') ORDER BY return_at DESC,id DESC) AS recency
      FROM pet_trips WHERE space_id=? AND status='returned'
    ) WHERE recency=1`,space);
    const tierRows=this.s.all("SELECT DISTINCT json_extract(story,'$.id') AS place, COALESCE(json_extract(story,'$.starRank'),1) AS star FROM pet_trips WHERE space_id=? AND status='returned'",space);
    const tiersByPlace=new Map();
    for(const r of tierRows){
      if(!tiersByPlace.has(r.place))tiersByPlace.set(r.place,[]);
      tiersByPlace.get(r.place).push(Number(r.star)||1);
    }
    const byPlace=new Map(stamps.map(stamp=>[stamp.place,stamp]));
    const album=TRAVEL_STORIES.map(story=>{
      const stamp=byPlace.get(story.id);
      const starTiers=(tiersByPlace.get(story.id)||[]).sort((a,b)=>a-b);
      return {id:story.id,theme:TRAVEL_NOTES[story.id].theme,visits:stamp?.visits||0,bestStar:stamp?.bestStar||0,starTiers,keepsakeFound:keepsakes.has(story.id),tripId:stamp?.id||null,
        ...(stamp?{place:story.place,stamp:TRAVEL_NOTES[story.id].stamp}:{})};
    });
    const themedRoutes=THEMED_ROUTES.map(r=>{
      const done=r.places.filter(p=>byPlace.has(p)).length;
      return {...r,done,total:r.places.length,completed:done===r.places.length};
    });
    const pendingGifts=this.s.all("SELECT t.id,t.destination,t.mail_id FROM pet_trips t JOIN mail_gifts g ON g.mail_id=t.mail_id WHERE t.space_id=? AND t.status='returned' AND g.claimed_at IS NULL ORDER BY t.return_at DESC LIMIT 20",space).map(t=>({tripId:t.id,destination:t.destination,mailId:t.mail_id}));
    const road=trip?this.s.get("SELECT m.id,m.payload FROM progress_events e JOIN mailbox m ON m.id=e.mail_id WHERE e.space_id=? AND e.event_key=?",space,'travel-road:'+trip.id):null;
    const rawBlessing=this.s.get('SELECT * FROM pet_room_blessings WHERE space_id=? AND used_trip_id IS NULL',space);
    const pendingBlessing=rawBlessing?{senderName:rawBlessing.giver_name,charm:rawBlessing.amulet,charmBadge:BLESSING_CHARMS[rawBlessing.amulet]?.badge||'护身符',note:rawBlessing.note}:null;
    const tailwind=trip?this.tailwindStatus(space,trip,at):null;
    return {history,album,themedRoutes,pendingGifts,pendingBlessing,tailwind,weekly:owned?this.weeklyOffer(space,at):null,roadLetter:road?{mailId:road.id,text:JSON.parse(road.payload).text}:null,owned,away:!!trip,trip:publicTrip(trip,at),lastTrip:latest?{id:latest.id,returnAt:latest.return_at,returnedAt:storyOf(latest).deliveredAt||latest.return_at,xp:latest.xp,destination:latest.destination,mailId:latest.mail_id}:null,supplies,durationOdds:TRAVEL_DURATION_ODDS,giftOdds:TRAVEL_GIFT_ODDS,canDepart:!blocked,blocked};
  }
  depart(user,body,random=randomInt,at=Date.now()){
    return this.atomic(()=>{
      const space=this.s.ownSpace(user,body);
      requireThat(this.s.get('SELECT space_id FROM pets WHERE space_id=?',space),'先在抽奖里遇见一位小伙伴吧');
      requireThat(!this.s.get("SELECT id FROM pet_trips WHERE space_id=? AND status='away'",space),'小伙伴已经出门啦，等它回来再准备下一趟',409);
      requireThat(this.s.balance(space)>=0,'先补足学习币待补余额吧');
      const ids=body.card_ids;
      requireThat(Array.isArray(ids)&&ids.length>=1&&ids.length<=2&&ids.every(v=>typeof v==='string')&&new Set(ids).size===ids.length,'准备 1–2 件不同种类的行囊吧');
      const cards=ids.map(cardId=>this.s.get('SELECT * FROM cards WHERE id=? AND user_id=? AND space_id=?',cardId,user.id,space));
      requireThat(cards.every(c=>c&&c.status==='ready'&&Date.parse(c.available)<=at),'只能带上本屋里已经可用、还没使用的卡片',409);
      const pet=this.s.pets.state(space);
      requireThat(!pet.growth?.isEgg,'先孵化小伙伴，再准备出发吧');
      const supplies=cards.map(c=>{const item=PET_ITEMS[c.effect];requireThat(item&&['food','gear'].includes(item.kind),'行囊里可以放口粮和旅行用品，装扮留在衣橱就好');const lock=petItemLock(pet,c.effect);requireThat(!lock,lock);return {id:c.id,title:c.title,effect:c.effect,emoji:c.emoji,kind:item.kind,xp:item.xp};});
      requireThat(new Set(supplies.map(s=>s.kind)).size===supplies.length,'每趟最多带一份口粮、一件旅行用品');
      requireThat(body.route===undefined||['auto','surprise','culture','nature'].includes(body.route),'选一种想去的远方吧');
      let chosenWeek=null;
      const effects=supplies.map(s=>s.effect);
      let route=routeFor(body.route,effects);
      if(body.destination!=null){
        const offer=this.weeklyOffer(space,at);
        requireThat(offer.week===body.week&&offer.choices.some(place=>place.id===body.destination),'这周的目的地提案已更新，请重新打包',409);
        chosenWeek=offer.week;
        route=TRAVEL_NOTES[body.destination].theme;
      }
      const pool=chosenWeek?TRAVEL_STORIES.filter(place=>place.id===body.destination)
        :preferredDestinations(this.destinationPool(space),route);
      // Exact 3 RNG rolls preserved for deterministic test & replay contract
      const duration=pick(TRAVEL_DURATION_ODDS,random),storyIndex=random(pool.length);
      requireThat(Number.isInteger(storyIndex)&&storyIndex>=0&&storyIndex<pool.length,'旅行目的地暂时不可用，请稍后再试',503);
      const story=pool[storyIndex],chosen=pick(TRAVEL_GIFT_ODDS,random);
      if(route!=='surprise')route=TRAVEL_NOTES[story.id].theme;

      const tripId=id(),seed=parseInt(hash(tripId+':'+story.id).slice(0,8),16);
      const strat=evaluatePackingStrategy(effects,route);
      const wearingCamera=pet.equipped?.body==='pet_camera';
      const lens=strat.lens==='classic'&&wearingCamera?'film':strat.lens;
      const candidMoment=lens==='film'?(['sneeze','snack_back','close_nose',''][seed%4]):'';
      const climate=PLACE_CLIMATE[story.id]||'garden';
      const climateMatch=strat.climates.includes(climate);
      const combos=packingCombos(effects).map(c=>c.badge);
      const setIds=new Set((pet.activeSets||[]).map(s=>s.id));
      const mood=setIds.has('space')?'night':effects.includes('pet_lantern')||effects.includes('pet_compass')?(['dusk','night'][seed%2]):effects.includes('pet_tent')?(['dawn','dusk'][seed%2]):(['day','dawn','day','dusk'][seed%4]);
      const cameo=(effects.includes('pet_feast')||effects.includes('pet_bento')||setIds.has('garden'))?(PLACE_CAMEO[story.id]||''):(seed%5===0?(PLACE_CAMEO[story.id]||''):'');
      const fx=setIds.has('rain')?'sunbeams':climate==='polar'&&mood==='night'?'aurora':mood==='night'?'fireflies':climate==='garden'&&seed%2===0?'sakura':'';
      const cameraPose=effects.includes('pet_tent')?'camp':'';
      const artistBonus=setIds.has('artist')?10:0;

      // Consume doorstep blessing if partner placed one
      const rawBlessing=this.s.get('SELECT * FROM pet_room_blessings WHERE space_id=? AND used_trip_id IS NULL',space);
      const blessing=rawBlessing?{senderName:rawBlessing.giver_name,charm:rawBlessing.amulet,charmBadge:BLESSING_CHARMS[rawBlessing.amulet]?.badge||'护身符',note:rawBlessing.note}:null;
      const blessingBonus=blessing?15:0;

      // Dual-pet meetup snapshot when partner room also has an active hatched pet
      const partnerSnap=this.partnerPetSnapshot(space,seed);
      const buddyPet=partnerSnap&&(blessing||effects.includes('pet_feast')||effects.includes('pet_bento')||seed%3===0)?partnerSnap:null;

      const starRank=Math.min(3,1+(climateMatch||setIds.size>0?1:0)+(blessing||buddyPet?1:0));

      const foodEffect=PLACE_SPECIALTY[story.id]||'pet_snack';
      const outfitPool=['pet_bow','pet_rainhat','pet_shell_lei','pet_ribbon'].filter(eff=>PET_ITEMS[eff].level<=pet.level);
      const unownedOutfits=outfitPool.filter(eff=>!this.hasOutfitOrReadyCard(space,eff));
      const outfitPick=unownedOutfits[0]||outfitPool[0]||'pet_bow';
      let gift=chosen.kind==='ticket'?{kind:'ticket',amount:1,title:'旅行捎来的抽奖机会'}
        :chosen.kind==='food'?{kind:'item',amount:1,effect:foodEffect,title:PET_ITEMS[foodEffect].name}
        :chosen.kind==='outfit'?{kind:'item',amount:1,effect:outfitPick,title:PET_ITEMS[outfitPick].name}:null;
      gift=this.withoutDuplicateOutfit(space,gift,story.id);
      const xp=supplies.reduce((sum,s)=>sum+s.xp,0)+artistBonus+blessingBonus;
      const composed=composeReturnLetter({placeId:story.id,baseStory:story.story,form:pet.form,mood,cameo,effects,buddyName:buddyPet?.ownerName||'',blessingNote:blessing?.note||'',seed});
      this.s.run('INSERT INTO pet_trips(id,space_id,departure,return_at,duration_hours,xp,supplies,destination,story,gift,status,mail_id,created) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)',tripId,space,at,at+duration.hours*HOUR,duration.hours,xp,JSON.stringify(supplies),story.place,JSON.stringify({
        ...story,story:composed.text,letterBadge:composed.letterBadge,seed,journeyVersion:2,route,chosenWeek,
        climate,lens,candidMoment,fx,cameraPose,starRank,tailwindCount:0,blessing,buddyPet,
        mood,cameo,combos,knowledge:TRAVEL_NOTES[story.id],
        pet:{form:pet.form,outfit:pet.outfit,equipped:pet.equipped,slotDyes:pet.slotDyes,transforms:pet.transforms,stage:pet.stage,growth:pet.growth}
      }),JSON.stringify(gift),'away',null,new Date(at).toISOString());
      if(rawBlessing)this.s.run('UPDATE pet_room_blessings SET used_trip_id=? WHERE space_id=?',tripId,space);
      for(const card of cards){const result=this.s.run("UPDATE cards SET status='used',delivery_note=? WHERE id=? AND status='ready'",'装入旅行行囊 · 经验随归来信送达',card.id);requireThat(result.changes===1,'行囊卡刚刚有变化，请重新选择',409);}
      this.s.community.audit(user,space,'pet.travel.depart','为小伙伴准备行囊，出发旅行',{tripId,destination:story.place,durationHours:duration.hours,xp,supplies});
      const travel=this.state(space,at);
      return {ok:true,trip:travel.trip,travel,note:`小伙伴出发啦，约 ${duration.hours/24} 天后带着见闻回来`};
    });
  }
  hasOutfitOrReadyCard(space,effect){
    return !!(this.s.get('SELECT effect FROM pet_outfits WHERE space_id=? AND effect=?',space,effect)||
      this.s.get("SELECT id FROM cards WHERE space_id=? AND effect=? AND status='ready'",space,effect));
  }
  withoutDuplicateOutfit(space,gift,placeId=''){
    if(gift?.kind==='item'&&PET_ITEMS[gift.effect]?.kind==='outfit'&&this.hasOutfitOrReadyCard(space,gift.effect)){
      const fallback=PLACE_SPECIALTY[placeId]||'pet_snack';
      return {kind:'item',amount:1,effect:fallback,title:PET_ITEMS[fallback].name};
    }
    return gift;
  }
  maintain(at=Date.now()){
    return this.atomic(()=>{
      const returned=[];
      for(const trip of this.s.all("SELECT t.*,s.learner_id FROM pet_trips t JOIN spaces s ON s.id=t.space_id WHERE t.status='away' AND t.return_at>? AND t.departure+(t.return_at-t.departure)/2<=?",at,at)){
        const story=storyOf(trip);if(story.journeyVersion!==2||this.s.get('SELECT mail_id FROM progress_events WHERE space_id=? AND event_key=?',trip.space_id,'travel-road:'+trip.id))continue;
        const roadBody=composeMidwayLetter({midway:story.knowledge.midway,routeName:ROUTE_NAMES[story.route]||'远方',form:story.pet?.form||'nuonuo-seal',seed:story.seed||0});
        this.s.progress.mail(trip.space_id,'travel_road','travel-road:'+trip.id,'在路上，给你寄一封小信',roadBody,null,{tripId:trip.id,action:'travel',fictional:true});
        const learner=this.s.get('SELECT id,name FROM users WHERE id=?',trip.learner_id);this.s.community.audit(learner,trip.space_id,'pet.travel.letter','小伙伴从途中寄来一封信',{tripId:trip.id,automatic:true});
      }
      for(const trip of this.s.all("SELECT t.*,s.learner_id FROM pet_trips t JOIN spaces s ON s.id=t.space_id WHERE t.status='away' AND t.return_at<=? ORDER BY t.return_at,t.id",at)){
        const story=storyOf(trip),gift=this.withoutDuplicateOutfit(trip.space_id,JSON.parse(trip.gift),story.id);
        const dyeId=STOP_DYE_DROPS[story.id]||'';
        const newlyUnlockedDye=dyeId?this.s.pets.unlockDye(trip.space_id,dyeId):false;
        const dyeLine=newlyUnlockedDye&&NATURAL_DYES[dyeId]?`\n\n旅途中采集到了天然「${NATURAL_DYES[dyeId].name}」，已收入衣橱染料盒。`:'';
        const post=story.postscript?'\n\n'+story.postscript:'';
        const text=story.story+post+dyeLine+`\n\n本次旅行获得 ${trip.xp} 经验。`+(gift?'还带回了一份礼物（'+gift.title+'），记得领取。':'本次带回了旅行见闻与明信片。')+'\n\n参考资料：UNESCO 世界遗产中心。';
        const mailId=this.s.progress.mail(trip.space_id,'travel_return','travel-return:'+trip.id,'小伙伴从'+trip.destination+'回来了',text,gift,{tripId:trip.id,xp:trip.xp,destination:trip.destination,sourceUrl:story.source,sourceTitle:'UNESCO 世界遗产中心',fictional:true});
        this.s.run("UPDATE pet_trips SET status='returned',mail_id=?,gift=?,story=? WHERE id=? AND status='away'",mailId,JSON.stringify(gift),JSON.stringify({...story,unlockedDye:dyeId,deliveredAt:at}),trip.id);
        const learner=this.s.get('SELECT id,name FROM users WHERE id=?',trip.learner_id);
        this.s.community.audit(learner,trip.space_id,'pet.travel.return','小伙伴旅行归来 · '+trip.destination,{tripId:trip.id,xp:trip.xp,gift,unlockedDye:newlyUnlockedDye?dyeId:'',automatic:true});
        returned.push(trip.id);
      }
      for(const pet of this.s.all("SELECT p.space_id,p.created FROM pets p JOIN spaces s ON s.id=p.space_id WHERE s.status='active' AND NOT EXISTS(SELECT 1 FROM pet_trips t WHERE t.space_id=p.space_id AND t.status='away')")){
        if(this.s.pets.state(pet.space_id).growth?.isEgg)continue;
        const latest=this.s.get("SELECT * FROM pet_trips WHERE space_id=? AND status='returned' ORDER BY return_at DESC LIMIT 1",pet.space_id);
        const anchor=latest?(storyOf(latest).deliveredAt||latest.return_at)+DAY:Date.parse(pet.created);
        if(!Number.isFinite(anchor)||at<anchor)continue;
        const week=Math.floor((at-anchor)/(7*DAY)),eventKey='travel-invite:'+pet.space_id+':'+anchor+':'+week;
        this.s.progress.mail(pet.space_id,'travel_invite',eventKey,'小伙伴想去看看世界','我想背着小行囊去看看世界，回来给你写一封信。愿意的话，去商城挑一份口粮或旅行用品，再到小伙伴这里帮我打包吧。每次旅行约半天到三天，行囊带来的经验会在回来时送到。',null,{action:'travel'});
      }
      return {returned:returned.length,tripIds:returned};
    });
  }
}
