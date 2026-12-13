import {id,now,string,requireThat} from './store.mjs';
import {COIN} from './common.mjs';
import {PET_ITEMS,HEIRLOOM_OUTFITS,NATURAL_DYES,STOP_DYE_DROPS,OUTFIT_SLOTS,COTTAGE_THEMES,activePetSets,petItemLock,resolveWearable} from '../public/pet-catalog.js';
import {THEMED_ROUTES} from '../public/travel-notes.js';
import {growthState,stagesFor} from '../public/pet-growth.js';
export {PET_ITEMS};

export const PET_FORMS=[
  {id:'nuonuo-seal',name:'糯糯海豹',level:1,trait:'观星慢行家',hint:'一颗会陪你长大的糯米团'},
  {id:'cloud-fox',name:'晴空云狐',level:2,trait:'追云气象员',hint:'摇着蓬松云朵尾巴接住好天气'},
  {id:'pocket-glider',name:'兜兜鼯鼠',level:3,trait:'森果采集家',hint:'把今天的小收获装进核桃兜'},
  {id:'moon-bunny',name:'月桂垂耳兔',level:4,trait:'草木调香师',hint:'在长耳朵里藏一枝桂花香'},
  {id:'cottonpod-hermit',name:'棉桃寄居蟹',level:5,trait:'海岛拾贝客',hint:'背着软绵绵的小屋去散步'},
  {id:'moss-dragon',name:'墨墨小书龙',level:6,trait:'博物藏书家',hint:'捧着小书卷陪你读万卷书'}
];
export const PET_LEVELS=[0,100,300,600,1000,1600,2400,3400,4600,6000];
export const PET_EFFECTS=['pet_companion',...Object.keys(PET_ITEMS)];
export const PET_TEMPLATES=Object.entries(PET_ITEMS).filter(([,p])=>p.ready!==false).map(([effect,p])=>({template_id:effect,category:'custom',effect,title:p.name,description:p.kind==='gear'?`旅行时带上，返回增加 ${p.xp} 经验；每趟可搭配一份口粮。`:p.kind==='food'?`给宠物吃一份，增加 ${p.xp} 经验。${p.specialty?p.specialty+' · ':''}虚拟食品，不含报销额度。`:`解锁可混搭穿戴的${OUTFIT_SLOTS.find(([k])=>k===p.slot)?.[1]||'装扮'}，首次解锁增加 ${p.xp} 经验。虚拟装扮，不含报销额度。`,face_cents:0,cost:p.cost,tier:p.kind==='gear'?'旅行行囊':p.kind==='food'?'宠物口粮':'宠物衣橱',emoji:p.emoji,tone:'peach',stock:20,weight:0,wait_days:0,active:true}));

export function petLevel(xp){return PET_LEVELS.reduce((level,min,i)=>xp>=min?i+1:level,1);}

function sanitizeTransforms(raw){
  if(!raw||typeof raw!=='object'||Array.isArray(raw))return {};
  const out={};
  const clamp=(v,lo,hi,def)=>{const n=Number(v);return Number.isFinite(n)?Math.round(Math.min(hi,Math.max(lo,n))*100)/100:def;};
  for(const [slot] of OUTFIT_SLOTS){
    const t=raw[slot];
    if(!t||typeof t!=='object')continue;
    const dx=clamp(t.dx,-140,140,0),dy=clamp(t.dy,-140,140,0),scale=clamp(t.scale,0.5,1.85,1),rot=clamp(t.rot,-60,60,0);
    if(dx!==0||dy!==0||scale!==1||rot!==0)out[slot]={dx,dy,scale,rot};
  }
  return out;
}

function sanitizeSlotDyes(raw,allowedSet){
  if(!raw||typeof raw!=='object'||Array.isArray(raw))return {};
  const out={};
  for(const [slot] of OUTFIT_SLOTS){
    const d=raw[slot];
    if(typeof d==='string'&&d!=='original'&&Object.hasOwn(NATURAL_DYES,d)&&(!allowedSet||allowedSet.has(d)))out[slot]=d;
  }
  return out;
}

export class Pets {
  constructor(store){this.s=store;}
  isPersonal(space){const r=this.s.get('SELECT giver_id,family_id,legacy_self,status FROM spaces WHERE id=?',space);return !!r&&!r.giver_id&&!r.family_id&&!r.legacy_self&&r.status==='active';}
  personalShop(space){
    if(!this.isPersonal(space)||!this.s.get('SELECT space_id FROM pets WHERE space_id=?',space))return null;
    return PET_TEMPLATES.filter(p=>PET_ITEMS[p.effect]?.shop!==false).map(p=>({...p,id:'personal-pet:'+p.effect,room_id:space,channel:'shop',cost:p.cost*COIN,stock:10000,removed:0,personal_pet:true}));
  }
  personalPool(space){
    if(!this.personalShop(space))return null;
    const entries=[['pet_snack',2800],['pet_feast',1400],['pet_bow',500],['pet_star',300],['pet_companion',500],['extra_draw',500]];
    return [{id:null,title:'下次好运',emoji:'☘️',weight:4000,probability:.4},...entries.map(([effect,weight])=>{
      const base=PET_TEMPLATES.find(p=>p.effect===effect)||{title:effect==='pet_companion'?'小伙伴的成长礼':'好运续杯',description:effect==='pet_companion'?'已有伙伴时，使用增加 60 经验。':'存入一次免费机会，不会自动连抽。',emoji:effect==='pet_companion'?'🐾':'🎟️',cost:100,tone:'mint',tier:'个人宠物惊喜',face_cents:0,category:'custom',wait_days:0};
      return {...base,id:'personal-lottery:'+space+':'+effect,room_id:space,effect,channel:'lottery',active:1,removed:0,stock:10000,weight,probability:weight/10000,cost:base.cost*COIN};
    })];
  }
  issuePersonal(user,prize,source){
    const space=this.s.ownSpace(user,{space_id:prize.room_id});
    const canonical=this.personalPool(space)?.find(p=>p.id&&p.id===prize.id);
    requireThat(source==='draw'&&canonical,'这份个人惊喜暂时不可用',403);
    this.s.run(`INSERT OR IGNORE INTO prizes(id,title,description,emoji,tone,cost,stock,weight,wait_days,active,room_id,category,face_cents,tier,effect,channel,removed) VALUES(?,?,?,?,?,?,10000,0,0,0,?,'custom',0,?,?,'lottery',1)`,canonical.id,canonical.title,canonical.description,canonical.emoji,canonical.tone,canonical.cost,space,canonical.tier,canonical.effect);
    return this.s.writeCard(user,canonical,source,{space_id:space});
  }
  buyPersonal(user,body){
    const space=this.s.ownSpace(user,body),effect=String(body.prize_id).slice('personal-pet:'.length),item=PET_ITEMS[effect];
    requireThat(this.isPersonal(space),'这份个人用品只能在自己的个人空间购买',403);
    requireThat(item&&item.ready!==false&&item.shop!==false,'这份宠物用品需要从旅途中收集哦',404);
    this.canBuy(space,effect);
    const cost=item.cost*COIN;
    if(body.expectedCost!==undefined)requireThat(body.expectedCost===cost,'用品价格已更新，请刷新后重试',409);
    requireThat(this.s.balance(space)>=cost,'学习币不足');
    const template=PET_TEMPLATES.find(p=>p.effect===effect),pid='personal-pet:'+space+':'+effect;
    this.s.run(`INSERT OR IGNORE INTO prizes(id,title,description,emoji,tone,cost,stock,weight,wait_days,active,room_id,category,face_cents,tier,effect,channel) VALUES(?,?,?,?,?,?,10000,0,0,1,?,'custom',0,?,?,'shop')`,pid,template.title,template.description,template.emoji,template.tone,cost,space,template.tier,effect);
    const prize={...this.s.get('SELECT * FROM prizes WHERE id=?',pid),...template,id:pid,room_id:space,cost};
    const card=this.s.writeCard(user,prize,'shop',{space_id:space});
    this.s.post(space,-cost,'shop','个人宠物小铺 · '+template.title,card.id);
    return {ok:true,card};
  }
  rawWardrobe(space){
    const row=this.s.get('SELECT * FROM pet_wardrobe WHERE space_id=?',space);
    let dyes=['original'];
    try{const parsed=JSON.parse(row?.dyes||'["original"]');if(Array.isArray(parsed))dyes=['original',...parsed.filter(d=>typeof d==='string'&&Object.hasOwn(NATURAL_DYES,d)&&d!=='original')];}catch{}
    let presets=[];
    try{const p=JSON.parse(row?.presets||'[]');if(Array.isArray(p))presets=p.slice(0,4);}catch{}
    return {
      slots:JSON.parse(row?.slots||'{}'),
      cottageTheme:row?.cottage_theme||'sunny',
      shelf:JSON.parse(row?.shelf||'[]'),
      transforms:sanitizeTransforms(JSON.parse(row?.transforms||'{}')),
      dyes:[...new Set(dyes)],
      slotDyes:sanitizeSlotDyes(JSON.parse(row?.slot_dyes||'{}')),
      presets
    };
  }
  saveWardrobe(space,{slots,cottageTheme,shelf,transforms,dyes,slotDyes,presets}){
    const cur=this.rawWardrobe(space);
    const nextSlots=slots!==undefined?slots:cur.slots;
    const nextTheme=cottageTheme!==undefined?cottageTheme:cur.cottageTheme;
    const nextShelf=shelf!==undefined?shelf:cur.shelf;
    const nextTransforms=transforms!==undefined?sanitizeTransforms(transforms):cur.transforms;
    const nextDyes=dyes!==undefined?[...new Set(['original',...dyes.filter(d=>Object.hasOwn(NATURAL_DYES,d))])]:cur.dyes;
    const nextSlotDyes=slotDyes!==undefined?sanitizeSlotDyes(slotDyes):cur.slotDyes;
    const nextPresets=presets!==undefined?presets.slice(0,4):cur.presets;
    this.s.run('INSERT INTO pet_wardrobe(space_id,slots,cottage_theme,shelf,transforms,dyes,slot_dyes,presets,updated) VALUES(?,?,?,?,?,?,?,?,?) ON CONFLICT(space_id) DO UPDATE SET slots=excluded.slots,cottage_theme=excluded.cottage_theme,shelf=excluded.shelf,transforms=excluded.transforms,dyes=excluded.dyes,slot_dyes=excluded.slot_dyes,presets=excluded.presets,updated=excluded.updated',space,JSON.stringify(nextSlots),nextTheme,JSON.stringify(nextShelf),JSON.stringify(nextTransforms),JSON.stringify(nextDyes),JSON.stringify(nextSlotDyes),JSON.stringify(nextPresets),now());
  }
  unlockDye(space,dyeId){
    if(!dyeId||!Object.hasOwn(NATURAL_DYES,dyeId)||dyeId==='original')return false;
    const cur=this.rawWardrobe(space);
    if(cur.dyes.includes(dyeId))return false;
    this.saveWardrobe(space,{dyes:[...cur.dyes,dyeId]});
    return true;
  }
  speciesStage(space,form,level){
    if(form==='nuonuo-seal'){
      const legacy=this.s.get('SELECT stage FROM pet_growth WHERE space_id=?',space)?.stage;
      if(legacy!==undefined)return legacy;
    }
    const saved=this.s.get('SELECT stage FROM pet_species_growth WHERE space_id=? AND form=?',space,form)?.stage;
    if(saved!==undefined)return saved;
    return level>=4?2:1;
  }
  travelProgressLocks(space){
    const visited=new Set(this.s.all("SELECT DISTINCT json_extract(story,'$.id') place FROM pet_trips WHERE space_id=? AND status='returned'",space).map(r=>r.place).filter(Boolean));
    const completedRoutes=new Set(THEMED_ROUTES.filter(r=>r.places.every(p=>visited.has(p))).map(r=>r.id));
    const heirlooms=Object.entries(HEIRLOOM_OUTFITS).filter(([,h])=>completedRoutes.has(h.routeId)).map(([k])=>k);
    const travelDyes=new Set(['original']);
    for(const place of visited){const d=STOP_DYE_DROPS[place];if(d)travelDyes.add(d);}
    return {visited,completedRoutes,heirlooms,travelDyes};
  }
  state(space){
    const pet=this.s.get('SELECT * FROM pets WHERE space_id=?',space);
    const taskXp=this.s.get('SELECT COALESCE(SUM(points),0) n FROM completions WHERE space_id=? AND done=1',space).n/COIN;
    const bonusXp=this.s.get("SELECT COALESCE(SUM(amount),0) n FROM daily_bonuses WHERE space_id=? AND active=1 AND kind='coins'",space).n;
    const itemXp=this.s.get('SELECT COALESCE(SUM(amount),0) n FROM pet_experience WHERE space_id=?',space).n;
    const travelXp=this.s.get("SELECT COALESCE(SUM(xp),0) n FROM pet_trips WHERE space_id=? AND status='returned'",space).n;
    const readingXp=this.s.get("SELECT COALESCE(SUM(amount),0) n FROM ledger WHERE space_id=? AND kind IN ('reading_finish','reading_note')",space).n/COIN;
    const xp=Math.max(0,Math.floor(taskXp+bonusXp+itemXp+travelXp+readingXp)),level=petLevel(xp);
    const formObj=PET_FORMS.find(f=>f.id===pet?.form&&f.level<=level)||PET_FORMS[0],form=formObj.id;
    const unlocked=this.s.all('SELECT effect FROM pet_outfits WHERE space_id=?',space).map(r=>r.effect);
    const w=this.rawWardrobe(space);
    const {completedRoutes,heirlooms,travelDyes}=this.travelProgressLocks(space);
    const unlockedDyes=[...new Set([...w.dyes,...travelDyes])];
    const dyeSet=new Set(unlockedDyes);
    const heirSet=new Set(heirlooms);
    const equipped={head:'',neck:'',body:'',companion:''};
    if(pet){
      for(const [slot] of OUTFIT_SLOTS){
        const eff=w.slots[slot];
        if(!eff)continue;
        if(unlocked.includes(eff)&&PET_ITEMS[eff]?.slot===slot&&!petItemLock({owned:true,level},eff))equipped[slot]=eff;
        else if(heirSet.has(eff)&&HEIRLOOM_OUTFITS[eff]?.slot===slot)equipped[slot]=eff;
      }
      if(!Object.values(equipped).some(Boolean)&&pet.outfit){
        if(unlocked.includes(pet.outfit)&&!petItemLock({owned:true,level},pet.outfit)){
          const s=PET_ITEMS[pet.outfit]?.slot||'neck';
          if(Object.hasOwn(equipped,s))equipped[s]=pet.outfit;
        }else if(heirSet.has(pet.outfit)){
          const s=HEIRLOOM_OUTFITS[pet.outfit]?.slot||'neck';
          if(Object.hasOwn(equipped,s))equipped[s]=pet.outfit;
        }
      }
    }
    const slotDyes=sanitizeSlotDyes(w.slotDyes,dyeSet);
    const primary=pet?.outfit&&Object.values(equipped).includes(pet.outfit)?pet.outfit:(Object.values(equipped).find(Boolean)||'');
    const stageNum=pet?this.speciesStage(space,form,level):1;
    const growth=pet?growthState(stageNum,xp,form):null;
    const themeAllowed=t=>t.routeId?completedRoutes.has(t.routeId):t.level<=level;
    const themeObj=COTTAGE_THEMES.find(t=>t.id===w.cottageTheme&&themeAllowed(t))||COTTAGE_THEMES[0];
    const foundKeepsakes=new Set(this.s.all("SELECT DISTINCT json_extract(story,'$.keepsake') place FROM pet_trips WHERE space_id=? AND status='returned' AND json_extract(story,'$.keepsake') IS NOT NULL",space).map(r=>r.place));
    const shelf=(Array.isArray(w.shelf)?w.shelf:[]).filter(p=>foundKeepsakes.has(p)).slice(0,3);
    return {
      owned:!!pet,xp,readingXp,travelXp,taskXp:Math.floor(taskXp+bonusXp),itemXp,level,
      levelStart:PET_LEVELS[level-1],nextXp:PET_LEVELS[level]??null,
      form,trait:formObj.trait,outfit:primary,equipped,transforms:w.transforms,
      dyes:unlockedDyes,slotDyes,heirlooms,completedRoutes:[...completedRoutes],presets:w.presets,
      activeSets:activePetSets(equipped),
      cottageTheme:themeObj.id,cottageThemes:COTTAGE_THEMES,shelf,
      forms:PET_FORMS,items:PET_ITEMS,outfits:unlocked,
      stage:level>=4?'winged':'young',
      growth
    };
  }
  evolve(user,body){
    const space=this.s.ownSpace(user,body),pet=this.state(space);
    requireThat(pet.owned,'先在抽奖中遇见小伙伴吧');
    requireThat(!this.s.get("SELECT id FROM pet_trips WHERE space_id=? AND status='away'",space),'小伙伴正在旅行，回来再迎接成长吧',409);
    requireThat(body.from===pet.growth.stage,'成长状态已经变化，刷新后再看看吧',409);
    const stages=stagesFor(pet.form);
    requireThat(pet.growth.next,'已经是'+stages[5].name+'啦，继续一起积攒回忆吧');
    requireThat(pet.growth.next.eligible,'再积攒 '+pet.growth.next.remaining+' 经验，就能迎接下一段成长');
    const stage=pet.growth.stage+1,ts=now();
    this.s.run('INSERT INTO pet_species_growth(space_id,form,stage,updated) VALUES(?,?,?,?) ON CONFLICT(space_id,form) DO UPDATE SET stage=excluded.stage,updated=excluded.updated',space,pet.form,stage,ts);
    if(pet.form==='nuonuo-seal'){
      this.s.run('INSERT INTO pet_growth(space_id,stage,updated) VALUES(?,?,?) ON CONFLICT(space_id) DO UPDATE SET stage=excluded.stage,updated=excluded.updated',space,stage,ts);
    }
    this.s.community.audit(user,space,'pet.evolve','小伙伴成长为'+stages[stage].name,{form:pet.form,from:pet.growth.stage,to:stage,xp:pet.xp});
    return {ok:true,note:stage===3?stages[3].name+'，藏着新的相遇':stage===1||stage===4?'你好呀，'+stages[stage].name:'又一起长大了一点',pet:this.state(space)};
  }
  canBuy(space,effect){
    requireThat(effect!=='pet_companion','第一位小伙伴只能从抽奖中遇见');
    const item=PET_ITEMS[effect];if(!item)return;
    requireThat(this.s.get('SELECT space_id FROM pets WHERE space_id=?',space),'先在抽奖中遇见小伙伴，再来准备口粮和装扮吧');
    const lock=petItemLock(this.state(space),effect);requireThat(!lock,lock);
    if(item.kind==='outfit')requireThat(!this.s.get('SELECT effect FROM pet_outfits WHERE space_id=? AND effect=?',space,effect)&&!this.s.get("SELECT id FROM cards WHERE space_id=? AND effect=? AND status='ready'",space,effect),'这件装扮已经在衣橱或卡包里啦，不用重复买');
  }
  use(user,body){
    const {space,card}=this.s.lottery.ready(user,body),item=PET_ITEMS[card.effect];
    requireThat(PET_EFFECTS.includes(card.effect),'这张卡不是宠物卡');
    requireThat(item?.kind!=='gear','行囊留给旅行使用，到成长伙伴里准备出发吧');
    requireThat(!this.s.get("SELECT id FROM pet_trips WHERE space_id=? AND status='away'",space),'小伙伴正在旅行，等它回来再喂食或换装吧');
    if(item){const lock=petItemLock(this.state(space),card.effect);requireThat(!lock,lock);}
    if(item?.kind==='outfit')requireThat(!this.state(space).growth?.isEgg,'先孵化小伙伴，再把装扮穿好吧');
    let xp=0,note='';
    if(card.effect==='pet_companion'){
      requireThat(card.source==='draw','小伙伴需要从抽奖中获得');
      const existing=this.s.get('SELECT space_id FROM pets WHERE space_id=?',space);
      if(existing){xp=60;note='小伙伴带回 60 经验';}
      else{
        const ts=now();
        this.s.run('INSERT INTO pets(space_id,form,outfit,created) VALUES(?,?,?,?)',space,PET_FORMS[0].id,'',ts);
        this.s.run('INSERT INTO pet_growth(space_id,stage,updated) VALUES(?,0,?)',space,ts);
        this.s.run('INSERT INTO pet_species_growth(space_id,form,stage,updated) VALUES(?,?,0,?)',space,PET_FORMS[0].id,ts);
        note='云朵蛋来敲门啦';
      }
    }else{
      requireThat(this.s.get('SELECT space_id FROM pets WHERE space_id=?',space),'先遇见一位小伙伴吧，这张卡会替你留好');
      xp=item.xp;
      if(item.kind==='outfit'){
        const added=this.s.run('INSERT OR IGNORE INTO pet_outfits VALUES(?,?,?)',space,card.effect,now()).changes;
        if(!added)xp=0;
        const cur=this.state(space).equipped,slot=item.slot||'neck';
        const nextSlots={...cur,[slot]:card.effect};
        this.saveWardrobe(space,{slots:nextSlots});
        this.s.run('UPDATE pets SET outfit=? WHERE space_id=?',card.effect,space);
        note=added?'新装扮已穿好':'已经拥有这件装扮，重新穿好啦（不重复加经验）';
      }else{
        note=this.state(space).growth?.isEgg?'暖乎乎的，蛋里的伙伴也在长大':(item.specialty?'尝到了远方的'+item.name+'，开心得眯起眼':'吃饱饱，又长大一点');
      }
    }
    if(xp)this.s.run('INSERT INTO pet_experience VALUES(?,?,?,?,?)',id(),space,card.id,xp,now());
    this.s.run("UPDATE cards SET status='used',delivery_note=? WHERE id=?",note+(xp?' · +'+xp+' 经验':''),card.id);
    return {ok:true,usedCard:card.title,petXp:xp,note,pet:this.state(space)};
  }
  dress(user,body){
    const space=this.s.ownSpace(user,body),pet=this.state(space);
    requireThat(pet.owned,'先在抽奖中遇见小伙伴吧');
    requireThat(!pet.growth?.isEgg,'先孵化小伙伴，再来换装吧');
    requireThat(!this.s.get("SELECT id FROM pet_trips WHERE space_id=? AND status='away'",space),'小伙伴正在旅行，回来再换装吧');
    const form=body.form??pet.form;
    requireThat(PET_FORMS.some(f=>f.id===form&&f.level<=pet.level),'再积攒一点经验，就能解锁这个形象啦');
    let nextSlots={...pet.equipped};
    let primary=pet.outfit;
    const heirSet=new Set(pet.heirlooms||[]);
    if(body.equipped&&typeof body.equipped==='object'&&!Array.isArray(body.equipped)){
      nextSlots={head:'',neck:'',body:'',companion:''};
      for(const [slot] of OUTFIT_SLOTS){
        const eff=body.equipped[slot]||'';
        if(!eff)continue;
        const w=resolveWearable(eff);
        requireThat(w&&w.slot===slot,'装扮槽位不匹配');
        if(w.kind==='heirloom'){
          requireThat(heirSet.has(eff),'这件传世藏品需要先集齐对应主题旅行印章哦');
        }else{
          const lock=petItemLock(pet,eff);requireThat(!lock,lock);
          requireThat(pet.outfits.includes(eff),'这件装扮还没有解锁');
        }
        nextSlots[slot]=eff;
      }
      primary=Object.values(nextSlots).find(Boolean)||'';
    }else if(body.outfit!==undefined){
      const outfit=body.outfit;
      if(outfit){
        const w=resolveWearable(outfit);
        if(w?.kind==='heirloom'){
          requireThat(heirSet.has(outfit),'这件传世藏品需要先集齐对应主题旅行印章哦');
        }else{
          const lock=petItemLock(pet,outfit);requireThat(!lock,lock);
          requireThat(pet.outfits.includes(outfit),'这件装扮还没有解锁');
        }
        const slot=w?.slot||'neck';
        nextSlots={head:'',neck:'',body:'',companion:'',[slot]:outfit};
        primary=outfit;
      }else{
        nextSlots={head:'',neck:'',body:'',companion:''};
        primary='';
      }
    }
    let cottageTheme=pet.cottageTheme;
    if(body.cottage_theme!==undefined){
      const th=COTTAGE_THEMES.find(t=>t.id===body.cottage_theme);
      const completed=new Set(pet.completedRoutes||[]);
      requireThat(th&&(th.routeId?completed.has(th.routeId):th.level<=pet.level),'这间窗景氛围还没解锁');
      cottageTheme=th.id;
    }
    const nextTransforms=body.transforms!==undefined?sanitizeTransforms(body.transforms):undefined;
    const dyeSet=new Set(pet.dyes||['original']);
    let nextSlotDyes=undefined;
    if(body.slot_dyes!==undefined){
      requireThat(body.slot_dyes&&typeof body.slot_dyes==='object'&&!Array.isArray(body.slot_dyes),'染色配置格式无效');
      for(const [slot] of OUTFIT_SLOTS){
        const d=body.slot_dyes[slot];
        if(d&&d!=='original')requireThat(dyeSet.has(d),'这瓶旅途染料还没有收集到哦');
      }
      nextSlotDyes=sanitizeSlotDyes(body.slot_dyes,dyeSet);
    }
    this.saveWardrobe(space,{slots:nextSlots,cottageTheme,transforms:nextTransforms,slotDyes:nextSlotDyes});
    this.s.run('UPDATE pets SET form=?,outfit=? WHERE space_id=?',form,primary,space);
    return {ok:true,pet:this.state(space),note:'已换上喜欢的模样'};
  }
  savePreset(user,body){
    const space=this.s.ownSpace(user,body),pet=this.state(space);
    requireThat(pet.owned&&!pet.growth?.isEgg,'先孵化小伙伴，再整理穿搭册吧');
    const cur=this.rawWardrobe(space).presets;
    if(body.delete_id){
      const next=cur.filter(p=>p.id!==body.delete_id);
      this.saveWardrobe(space,{presets:next});
      return {ok:true,pet:this.state(space),note:'已收起这套穿搭记录'};
    }
    const name=string(body.name||'今日小穿搭','穿搭名字',16);
    const equipped={head:'',neck:'',body:'',companion:''};
    const heirSet=new Set(pet.heirlooms||[]);
    for(const [slot] of OUTFIT_SLOTS){
      const eff=body.equipped?.[slot]??pet.equipped[slot]??'';
      if(!eff)continue;
      const w=resolveWearable(eff);
      if(w&&w.slot===slot&&(w.kind==='heirloom'?heirSet.has(eff):pet.outfits.includes(eff)&&!petItemLock(pet,eff)))equipped[slot]=eff;
    }
    const dyeSet=new Set(pet.dyes||['original']);
    const entry={
      id:body.preset_id&&cur.some(p=>p.id===body.preset_id)?body.preset_id:id().slice(0,8),
      name,
      form:PET_FORMS.some(f=>f.id===body.form&&f.level<=pet.level)?body.form:pet.form,
      equipped,
      slotDyes:sanitizeSlotDyes(body.slot_dyes??pet.slotDyes,dyeSet),
      transforms:sanitizeTransforms(body.transforms??pet.transforms),
      cottageTheme:pet.cottageTheme,
      updated:now()
    };
    const existingIdx=cur.findIndex(p=>p.id===entry.id);
    const next=existingIdx>=0?cur.map((p,i)=>i===existingIdx?entry:p):[entry,...cur].slice(0,4);
    this.saveWardrobe(space,{presets:next});
    return {ok:true,pet:this.state(space),note:`已存入穿搭手账「${name}」`};
  }
  decorateShelf(user,body){
    const space=this.s.ownSpace(user,body),pet=this.state(space);
    requireThat(pet.owned,'先在抽奖中遇见小伙伴吧');
    const list=body.shelf;
    requireThat(Array.isArray(list)&&list.length<=3&&new Set(list).size===list.length&&list.every(p=>typeof p==='string'&&p.length<=40),'最多挑选 3 件不同的旅行纪念物摆上桌面');
    const found=new Set(this.s.all("SELECT DISTINCT json_extract(story,'$.keepsake') place FROM pet_trips WHERE space_id=? AND status='returned' AND json_extract(story,'$.keepsake') IS NOT NULL",space).map(r=>r.place));
    requireThat(list.every(p=>found.has(p)),'只能摆放已经收集到的旅行纪念物');
    this.saveWardrobe(space,{shelf:list});
    return {ok:true,pet:this.state(space),note:list.length?'已把纪念物摆上窗台与书桌':'已收起桌面陈列'};
  }
}
