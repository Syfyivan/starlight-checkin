import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {randomUUID} from 'node:crypto';
import {Store} from '../lib/store.mjs';
import {COIN,dayAt} from '../lib/common.mjs';
import {PET_FORMS,PET_ITEMS} from '../lib/pets.mjs';
import {HEIRLOOM_OUTFITS,NATURAL_DYES,STOP_DYE_DROPS,COTTAGE_THEMES} from '../public/pet-catalog.js';
import {OUTFIT_ART_KEYS,ornament} from '../public/illustrations.js';
import {FIT,petPortrait,wardrobePreview} from '../public/pets.js';
import {TRAVEL_STORIES} from '../lib/travel.mjs';
import {THEMED_ROUTES,midwayChoices,evaluatePackingStrategy,buildFieldLogs} from '../public/travel-notes.js';
import {keepsakeIcon,curioHousingType,mysteryJourneyScroll} from '../public/travel-art.js';
import {postcardPicture,postcardContents,passport} from '../public/travel-journal.js';
import {travelPanel,packingForm} from '../public/travel-view.js';
import {petUI} from '../public/pets.js';

const root=resolve(import.meta.dirname,'..');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

test('绘本画风统一与5层水彩纸娃娃：24张512x512透明立绘+12张呼吸帧齐备，46款配饰无断裂补丁、无CSP内联样式',()=>{
  for(const f of PET_FORMS){
    for(const stage of ['young','winged','moon','star']){
      const p=resolve(root,'public/pets',f.id,`${stage}.png`);
      assert.ok(existsSync(p),`missing sprite ${f.id}/${stage}.png`);
      const buf=readFileSync(p);
      assert.equal(buf.readUInt32BE(0),0x89504e47,'PNG signature');
      assert.equal(buf.readUInt32BE(16),512,`${f.id}/${stage} width 512`);
      assert.equal(buf.readUInt32BE(20),512,`${f.id}/${stage} height 512`);
      assert.equal(buf[25],6,`${f.id}/${stage} RGBA color type 6`);
      assert.ok(FIT[f.id]?.[stage],`FIT calibrated for ${f.id}/${stage}`);
    }
    for(const stage of ['young','winged','moon','star']){
      for(const suffix of ['idle-animated.png','happy-animated.png']){
        const ap=resolve(root,'public/pets',f.id,`${stage}-${suffix}`);
        assert.ok(existsSync(ap),`missing APNG ${f.id}/${stage}-${suffix}`);
        assert.ok(readFileSync(ap).includes(Buffer.from('acTL')),`${f.id}/${stage}-${suffix} contains APNG acTL chunk`);
      }
    }
  }
  const studioCss=readFileSync(resolve(root,'public/pet-studio.css'),'utf8');
  const petsJs=readFileSync(resolve(root,'public/pets.js'),'utf8');
  assert.ok(!studioCss.includes('@keyframes pet-breathe'),'removed rigid whole-image wobble keyframes');
  assert.ok(!petsJs.includes("translate:'0 -6px'"),'removed rigid click bounce animation');
  assert.match(petPortrait({owned:true,form:'cloud-fox',stage:'star',level:10},{liveIdle:true}),/star-idle-animated\.png.*data-happy-src="pets\/cloud-fox\/star-happy-animated\.png"|data-happy-src="pets\/cloud-fox\/star-happy-animated\.png".*star-idle-animated\.png/,'all 4 stages use live idle & happy reaction APNGs');

  assert.equal(OUTFIT_ART_KEYS.length,46);
  for(const key of OUTFIT_ART_KEYS){
    const svg=ornament(key,{dye:'matcha',earClearance:true});
    assert.match(svg,/linearGradient/,`watercolor gradient in ${key}`);
    assert.match(svg,/feTurbulence/,`watercolor wet-edge paper filter in ${key}`);
    assert.ok(!svg.includes('style='),`no CSP-unsafe inline style in ${key}`);
  }
  assert.match(ornament('straw',{dye:'rosewood'}),/acc-contact-shadow/,'forehead brim contact shadow present');
  assert.match(ornament('straw',{part:'back',dye:'rosewood'}),/ellipse/,'rear hat brim renders behind portrait');
  assert.match(ornament('space_cape',{part:'clasp',dye:'lapis'}),/circle/,'rear cloaks include front collar clasp');
  const capePortrait=petPortrait({owned:true,form:'cottonpod-hermit',stage:'winged',level:10,heirlooms:['heirloom_aurora_cloak'],equipped:{head:'pet_helmet',neck:'heirloom_aurora_cloak',body:'pet_glasses',companion:'pet_balloon'}});
  assert.match(capePortrait,/data-outfit-clasp="neck"/,'underlay cloak renders front collar clasp in garment plane');
  assert.ok(existsSync(resolve(root,'public/pets/window-cottage-fg.webp')),'window-cottage-fg.webp foreground mullion mask exists');

  const glowPortrait=petPortrait({owned:true,form:'nuonuo-seal',stage:'young',level:10,equipped:{head:'',neck:'',body:'',companion:'pet_firefly'}});
  assert.match(glowPortrait,/pet-cheek-glow/,'firefly lantern illuminates pet cheek');
  const catPortrait=petPortrait({owned:true,form:'nuonuo-seal',stage:'young',level:10,equipped:{head:'',neck:'',body:'',companion:'pet_cat'}});
  assert.match(catPortrait,/pet-cat-purr/,'sleeping ginger cat emits gentle purr notes');

  // Verify 7-layer paper-doll assembly with unbroken scarf, paw/ear foreground masks, 3D Saturn orbit & liveIdle APNG
  const portrait=petPortrait({
    owned:true,
    form:'cloud-fox',
    stage:'winged',
    level:10,
    heirlooms:['heirloom_lotus_lantern'],
    equipped:{head:'pet_straw',neck:'pet_scarf',body:'pet_guitar',companion:'pet_planet'},
    slotDyes:{head:'rosewood',neck:'matcha',body:'original',companion:'aurora'}
  },{liveIdle:true});
  assert.match(portrait,/winged-idle-animated\.png/);
  assert.match(portrait,/fitted-underlay/);
  assert.match(portrait,/data-outfit-back="head"/);
  assert.match(portrait,/outfit-fx-orbit-back/);
  assert.match(portrait,/outfit-fx-orbit-front/);
  assert.match(portrait,/pet-fg-paws/);
  assert.match(portrait,/pet-fg-ears/);
  assert.match(portrait,/fitted-garment/);
  assert.match(portrait,/fitted-fore/);
  assert.match(portrait,/fitted-companion/);
  assert.ok(!portrait.includes('scarf_wrap'));
  assert.ok(!portrait.includes('style='));
});

test('森系裁缝台：旅途自动采集天然植物染、4槽位染色校验、4套穿搭手账存档与主题路线满章传世加冕',t=>{
  const s=new Store(':memory:');
  t.after(()=>s.db.close());
  const learner=s.newUser({username:'atelier_user',name:'小织',password:''});
  const giver=s.newUser({username:'atelier_giver',name:'暖阳',password:''});
  const room=s.pair(learner.id,giver.id).space_id;
  learner.space_id=room;
  s.post(room,5000*COIN,'test_grant','测试经费','fixture');
  s.run('INSERT INTO pets VALUES(?,?,?,?)',room,'moon-bunny','',new Date().toISOString());
  s.run('INSERT INTO pet_species_growth VALUES(?,?,2,?)',room,'moon-bunny',new Date().toISOString());
  const taskId=s.createTasks(learner,{space_id:room,tasks:[{title:'解锁满级',task_kind:'long',points:6000}]}).ids[0];
  s.complete(learner,{space_id:room,task_id:taskId,done:true});

  s.addTemplates(giver,{space_id:room,templates:['pet_scarf','pet_beret','pet_snack']});
  for(const eff of ['pet_scarf','pet_beret']){
    const pr=s.get('SELECT * FROM prizes WHERE room_id=? AND effect=?',room,eff);
    const card=s.issue(learner,pr,'shop');
    s.pets.use(learner,{space_id:room,card_id:card.id});
  }

  // Uncollected dye and locked heirloom are rejected
  assert.throws(()=>s.pets.dress(learner,{space_id:room,equipped:{head:'pet_beret',neck:'pet_scarf',body:'',companion:''},slot_dyes:{neck:'matcha'}}),/染料/);
  assert.throws(()=>s.pets.dress(learner,{space_id:room,equipped:{head:'',neck:'',body:'heirloom_folding_fan',companion:''}}),/传世藏品/);
  assert.throws(()=>s.pets.dress(learner,{space_id:room,cottage_theme:'kyoto_maple'}),/窗景氛围/);

  // Complete all 6 stops of 'east-gardens' route -> unlocks 'matcha' dye, 'heirloom_folding_fan', and 'kyoto_maple' scenic window!
  const eastRoute=THEMED_ROUTES.find(r=>r.id==='east-gardens');
  let nowMs=Date.parse('2027-03-01T00:00:00Z');
  for(const placeId of eastRoute.places){
    const weekOffer=s.travel.weeklyOffer(room,nowMs);
    const pr=s.get('SELECT * FROM prizes WHERE room_id=? AND effect=?',room,'pet_snack');
    const foodCard=s.issue(learner,pr,'shop');
    // Force exact destination via pool index in depart or direct returned trip insertion for route completion
    const stopObj=TRAVEL_STORIES.find(x=>x.id===placeId);
    const tid=randomUUID();
    s.run('INSERT INTO pet_trips(id,space_id,departure,return_at,duration_hours,xp,supplies,destination,story,gift,status,mail_id,created) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)',
      tid,room,nowMs,nowMs+3600_000,12,20,JSON.stringify([{id:foodCard.id,title:'云朵粮',effect:'pet_snack',kind:'food',xp:5}]),
      stopObj.place,JSON.stringify({...stopObj,journeyVersion:2,route:'culture',mood:'dusk',starRank:2}),'null','away',null,new Date(nowMs).toISOString());
    nowMs+=7200_000;
    s.travel.maintain(nowMs);
    assert.ok(weekOffer);
  }

  const unlockedState=s.pets.state(room);
  assert.ok(unlockedState.dyes.includes('matcha'),'matcha dye unlocked from Kyoto/East Asia');
  assert.ok(unlockedState.heirlooms.includes('heirloom_folding_fan'),'route heirloom unlocked upon 6/6 stamps');
  assert.ok(unlockedState.completedRoutes.includes('east-gardens'));

  // Equip dyed scarf + prestige heirloom folding fan + scenic Kyoto maple window!
  const dressed=s.pets.dress(learner,{
    space_id:room,
    form:'moon-bunny',
    equipped:{head:'pet_beret',neck:'pet_scarf',body:'heirloom_folding_fan',companion:''},
    slot_dyes:{head:'original',neck:'matcha',body:'original',companion:'original'},
    cottage_theme:'kyoto_maple'
  }).pet;
  assert.equal(dressed.equipped.body,'heirloom_folding_fan');
  assert.equal(dressed.slotDyes.neck,'matcha');
  assert.equal(dressed.cottageTheme,'kyoto_maple');
  assert.match(wardrobePreview(dressed,dressed.form,dressed.equipped,dressed.transforms,dressed.slotDyes),/宇治若竹染/);

  // Save & delete Lookbook preset
  const saved=s.pets.savePreset(learner,{space_id:room,name:'春日茶会装',form:'moon-bunny',equipped:dressed.equipped,slot_dyes:dressed.slotDyes});
  assert.equal(saved.pet.presets.length,1);
  assert.equal(saved.pet.presets[0].name,'春日茶会装');
  const afterDel=s.pets.savePreset(learner,{space_id:room,delete_id:saved.pet.presets[0].id});
  assert.equal(afterDel.pet.presets.length,0);
});

test('奇遇远行3.0：64站专属奇遇分支、行囊气候镜头策略、打卡顺风应援、伙伴护身符、双宠同框与180°翻转明信片',t=>{
  // 1. All 64 stops have bespoke/climate-tailored 2-option encounters & dye drops
  for(const stop of TRAVEL_STORIES){
    const choices=midwayChoices(stop.id);
    assert.equal(choices.length,2,`2 choices for ${stop.id}`);
    assert.ok(choices[0].cameraPose&&choices[0].postscript.length>12);
    assert.ok(Object.hasOwn(NATURAL_DYES,STOP_DYE_DROPS[stop.id]),`valid dye drop for ${stop.id}`);
  }
  const strat=evaluatePackingStrategy(['pet_cocoa','pet_lantern'],'auto');
  assert.equal(strat.stamina,3);
  assert.equal(strat.lens,'night');
  assert.ok(strat.combos.some(c=>c.id.startsWith('climate_')));

  // 2. Pair room with BOTH learner and giver owning hatched pets -> test Blessing + Tailwind + Dual-Pet Meetup!
  const s=new Store(':memory:');
  t.after(()=>s.db.close());
  const learner=s.newUser({username:'travel3_learner',name:'小溪',password:''});
  const giver=s.newUser({username:'travel3_giver',name:'松风',password:''});
  const room=s.pair(learner.id,giver.id).space_id;
  const giverPersonal=s.personalSpaceId(giver.id);
  learner.space_id=room;
  s.post(room,3000*COIN,'test_grant','测试补给','fixture');

  const yesterdayIso=new Date(Date.now()-86400_000).toISOString();
  s.run('INSERT INTO pets VALUES(?,?,?,?)',room,'cloud-fox','',yesterdayIso);
  s.run('INSERT INTO pet_species_growth VALUES(?,?,2,?)',room,'cloud-fox',yesterdayIso);
  // Giver also hatches a Lv.6+ pet in their own personal space so their pets can meet on the road!
  s.run('INSERT INTO pets VALUES(?,?,?,?)',giverPersonal,'moss-dragon','',yesterdayIso);
  s.run('INSERT INTO pet_species_growth VALUES(?,?,2,?)',giverPersonal,'moss-dragon',yesterdayIso);
  const giverGoal=s.createTasks(giver,{space_id:giverPersonal,tasks:[{title:'伙伴积攒经验',task_kind:'long',points:2000}]}).ids[0];
  s.complete(giver,{space_id:giverPersonal,task_id:giverGoal,done:true});

  // Giver leaves a doorstep amulet before departure (learner cannot leave partner blessing for themselves)
  assert.throws(()=>s.travel.leaveBlessing(learner,{space_id:room,charm:'star',note:'自己塞'}),/发奖人或家庭伙伴/);
  const blessRes=s.travel.leaveBlessing(giver,{space_id:room,charm:'star',note:'带上幸运星去拍雪山吧'});
  assert.equal(blessRes.ok,true);
  assert.equal(s.travel.state(room).pendingBlessing.charm,'star');

  s.addTemplates(giver,{space_id:room,templates:['pet_feast','pet_tent']});
  const food=s.issue(learner,s.get('SELECT * FROM prizes WHERE room_id=? AND effect=?',room,'pet_feast'),'shop');
  const gear=s.issue(learner,s.get('SELECT * FROM prizes WHERE room_id=? AND effect=?',room,'pet_tent'),'shop');

  const at=Date.now()+100;
  const rolls=[5000,3,7500]; // 24h, Kyoto, ticket
  const dep=s.travel.depart(learner,{space_id:room,card_ids:[food.id,gear.id]},()=>rolls.shift(),at);
  assert.equal(rolls.length,0);
  // Base 20+40 = 60, plus +15 doorstep blessing = 75!
  assert.equal(dep.trip.xp,75);
  assert.ok(dep.trip.buddyPet,'dual-pet meetup triggered with partner pet');
  assert.equal(dep.trip.buddyPet.form,'moss-dragon');
  assert.equal(s.travel.state(room,at).pendingBlessing,null,'blessing consumed by departed trip');

  // Tailwind cheer requires study proof first!
  assert.throws(()=>s.travel.cheerTailwind(learner,{space_id:room,trip_id:dep.trip.id},at+600_000),/先完成 1 项计划/);
  const studyTask=s.createTasks(learner,{space_id:room,start_date:dayAt(at),tasks:[{title:'晨读二十分钟',task_kind:'normal',points:20,start_date:dayAt(at)}]}).ids[0];
  s.complete(learner,{space_id:room,task_id:studyTask,day:dayAt(at),done:true});

  const beforeReturnAt=dep.trip.returnAt;
  const tw=s.travel.cheerTailwind(learner,{space_id:room,trip_id:dep.trip.id},at+600_000);
  assert.equal(tw.tailwindCount,1);
  assert.equal(tw.travel.trip.returnAt,beforeReturnAt-90*60_000,'shortened return time by 90 minutes');
  assert.equal(tw.travel.trip.xp,85,'added +10 XP for tailwind cheer');

  // Midway encounter choice sets bespoke cameraPose & upgrades starRank to 3!
  const pickChoice=dep.trip.choices[0];
  s.travel.chooseDirection(learner,{space_id:room,trip_id:dep.trip.id,choice:pickChoice.id});
  const liveState=s.travel.state(room,at+3600_000);
  const panelHtml=travelPanel({pet:s.pets.state(room),travel:liveState,growthRules:{enabled:false},serverNow:at+3600_000,space:{personal:false,status:'active',isSelf:true}},()=>true,esc);
  assert.match(panelHtml,/旅途实时脚印手账/);
  assert.match(panelHtml,/专注顺风应援/);
  assert.ok(!panelHtml.includes('style='));

  // Finish trip and verify 3-layer depth + dual-pet + 180° flip postal backside
  s.travel.maintain(tw.travel.trip.returnAt);
  const pc=s.travel.readPostcard(learner,{space_id:room,trip_id:dep.trip.id});
  assert.equal(pc.starRank,3);
  assert.equal(pc.cameraPose,pickChoice.cameraPose);
  assert.ok(pc.buddyPet);
  assert.equal(pc.dyeId,'matcha');

  const picHtml=postcardPicture(pc);
  assert.match(picHtml,/postcard-companion/);
  assert.match(picHtml,/postcard-buddy/);
  assert.match(picHtml,/postcard-fg/);
  assert.match(picHtml,/★★★/);

  const fullCardHtml=postcardContents(pc,{space:{personal:false}},true,esc,()=>'');
  assert.match(fullCardHtml,/data-action="unseal-postcard"/);
  assert.match(fullCardHtml,/35°01′N · 135°46′E/);
  assert.match(fullCardHtml,/data-action="postcard-flip"/);
  assert.match(fullCardHtml,/postal-stamp-svg/);
  assert.match(fullCardHtml,/带上幸运星去拍雪山吧/);
  assert.ok(!fullCardHtml.includes('style='));

  const passHtml=passport(s.travel.state(room,tw.travel.trip.returnAt),esc,'all');
  assert.match(passHtml,/莳绘金箔折扇/);
  const packHtml=packingForm({supplies:[{id:'c1',title:'安第斯暖可可',effect:'pet_cocoa',kind:'food',xp:32}],canDepart:true,weekly:{days:1}},esc,()=>'');
  assert.match(packHtml,/travel-strategy-preview/);
  const logs=buildFieldLogs({placeId:'kyoto',route:'culture',form:'cloud-fox',equipped:{neck:'pet_scarf'},supplies:[{kind:'food',title:'抹茶团子'}],ratio:0.9,tailwindCount:1,choiceLabel:pickChoice.label});
  assert.ok(logs.length>=4);
});

test('精雕闭环3.33：64件四类立体珍玩罩、真景窗棂前景遮罩、三驿站防剧透卷轴、番茄钟顺风必掉风物、穿戴相机胶片抓拍与同站SSR多相片集',t=>{
  // 1. All 4 sculpted 3D curio housings (snowglobe, bottle, musicbox, cloche) cover the 64 destinations cleanly
  const housings=new Set();
  for(const stop of TRAVEL_STORIES){
    const h=curioHousingType(stop.id);
    housings.add(h);
    const svg=keepsakeIcon(stop.id,{bare:true});
    assert.match(svg,new RegExp(`curio-${h}`));
    assert.ok(!svg.includes('<text')&&!svg.includes('style='));
    // Midway choices must never blurt out the destination name before unsealing
    const shortName=stop.place.split(' · ').pop();
    if(shortName.length>=2){
      for(const ch of midwayChoices(stop.id)){
        assert.ok(!ch.label.includes(shortName),`no destination spoiler "${shortName}" in midway choice "${ch.label}"`);
      }
    }
  }
  assert.deepEqual(housings,new Set(['snowglobe','bottle','musicbox','cloche']));
  for(const stop of TRAVEL_STORIES){
    const wp=resolve(root,'public/postcards',`${stop.id}.webp`);
    assert.ok(existsSync(wp),`missing hand-painted postcard WebP ${stop.id}.webp`);
    const b=readFileSync(wp);
    assert.equal(b.subarray(0,4).toString(),'RIFF');
    assert.equal(b.subarray(8,12).toString(),'WEBP');
  }
  for(const w of ['kyoto_maple','silk_moon','alpine_train','aurora_fjord']){
    assert.ok(existsSync(resolve(root,'public/pets',`window-${w}.webp`)),`missing window-${w}.webp`);
  }
  for(const sc of ['garden','polar','silk','island']){
    assert.ok(existsSync(resolve(root,'public/postcards',`scroll-${sc}.webp`)),`missing scroll-${sc}.webp`);
  }
  const scrollSvg=mysteryJourneyScroll({climate:'alpine',mood:'dawn',ratio:0.4});
  assert.ok(scrollSvg.includes('scroll-garden.webp')&&!scrollSvg.includes('style='));

  // 2. Seamless scenic cottage window renders foreground wooden mullion/flower mask
  const s=new Store(':memory:');
  t.after(()=>s.db.close());
  const learner=s.newUser({username:'polish_learner',name:'小岚',password:''});
  const giver=s.newUser({username:'polish_giver',name:'青木',password:''});
  const room=s.pair(learner.id,giver.id).space_id;
  learner.space_id=room;
  s.post(room,4000*COIN,'test_grant','测试经费','fixture');
  const yesterdayIso=new Date(Date.now()-86400_000).toISOString();
  s.run('INSERT INTO pets VALUES(?,?,?,?)',room,'cloud-fox','',yesterdayIso);
  s.run('INSERT INTO pet_species_growth VALUES(?,?,2,?)',room,'cloud-fox',yesterdayIso);
  const lvTask=s.createTasks(learner,{space_id:room,tasks:[{title:'满级测试',task_kind:'long',points:5000}]}).ids[0];
  s.complete(learner,{space_id:room,task_id:lvTask,done:true});

  s.addTemplates(giver,{space_id:room,templates:['pet_camera','pet_snack']});
  const camCard=s.issue(learner,s.get('SELECT * FROM prizes WHERE room_id=? AND effect=?',room,'pet_camera'),'shop');
  s.pets.use(learner,{space_id:room,card_id:camCard.id});
  s.pets.dress(learner,{space_id:room,equipped:{head:'',neck:'',body:'pet_camera',companion:''}});

  const ui=petUI({
    getState:()=>({pet:{...s.pets.state(room),cottageTheme:'aurora_fjord'},travel:s.travel.state(room),cards:[],balance:100}),
    esc,canAct:()=>true,openDialog:()=>{},actions:()=>'',mutation:async()=>({})
  });
  const homeHtml=ui.panel();
  assert.match(homeHtml,/cottage-window-view/);
  assert.match(homeHtml,/window-cottage-fg\.webp/,'scenic window occluded by real wooden mullions & windowsill flowers');

  // 3. Wearing pet_camera activates 'film' lens; roll=0 starts empty-handed (null gift); ratio=0.05 hides midway buttons; Pomodoro tailwind upgrades null gift!
  const at=Date.now()+86400_000+200;
  const snack1=s.issue(learner,s.get('SELECT * FROM prizes WHERE room_id=? AND effect=?',room,'pet_snack'),'shop');
  const rolls1=[0,3,0]; // 12h, Kyoto, 0 => null gift (70% empty roll!)
  const dep1=s.travel.depart(learner,{space_id:room,card_ids:[snack1.id]},()=>rolls1.shift(),at);
  assert.equal(dep1.trip.lens,'film','wearing pet_camera on chest automatically shoots film-lens postcards');
  assert.equal(JSON.parse(s.get('SELECT gift FROM pet_trips WHERE id=?',dep1.trip.id).gift),null);

  // At 5% into journey, midway buttons are veiled behind the pigeon-in-flight teaser
  const earlyPanel=travelPanel({pet:s.pets.state(room),travel:s.travel.state(room,at+1800_000),growthRules:{enabled:false},serverNow:at+1800_000,space:{personal:false,status:'active',isSelf:true}},()=>true,esc);
  assert.match(earlyPanel,/半程奇遇信鸽正在赶路/);
  assert.ok(!earlyPanel.includes('data-action="trip-choice"'));

  // At 45% into journey, midway choice buttons unlock cleanly
  const midPanel=travelPanel({pet:s.pets.state(room),travel:s.travel.state(room,at+6*3600_000),growthRules:{enabled:false},serverNow:at+6*3600_000,space:{personal:false,status:'active',isSelf:true}},()=>true,esc);
  assert.match(midPanel,/data-action="trip-choice"/);

  // Pomodoro round completion unlocks 1 tailwind cheer AND upgrades null gift into Kyoto regional matcha treat!
  const pomoTw=s.travel.cheerTailwind(learner,{space_id:room,trip_id:dep1.trip.id,pomodoro_done:true},at+3600_000);
  assert.equal(pomoTw.giftUpgraded,true);
  const upgradedGift=JSON.parse(s.get('SELECT gift FROM pet_trips WHERE id=?',dep1.trip.id).gift);
  assert.equal(upgradedGift.effect,'pet_matcha','empty-handed trip upgraded to Kyoto specialty delicacy');
  assert.throws(()=>s.travel.cheerTailwind(learner,{space_id:room,trip_id:dep1.trip.id,pomodoro_done:true},at+3700_000),/先完成 1 项计划/,'Pomodoro bonus cannot be replayed twice on same trip');

  s.travel.maintain(pomoTw.travel.trip.returnAt);

  // 4. Second trip to Kyoto with ★★★ SSR rank -> verify multi-photo variants switcher & SSR foil rendering!
  const at2=pomoTw.travel.trip.returnAt+7200_000;
  const snack2=s.issue(learner,s.get('SELECT * FROM prizes WHERE room_id=? AND effect=?',room,'pet_snack'),'shop');
  s.travel.leaveBlessing(giver,{space_id:room,charm:'star',note:'拍张SSR异画回来'});
  // Force Kyoto via direct insertion of a 2nd returned trip or wish destination
  const stopKyoto=TRAVEL_STORIES.find(x=>x.id==='kyoto');
  const tid2=randomUUID();
  s.run('INSERT INTO pet_trips(id,space_id,departure,return_at,duration_hours,xp,supplies,destination,story,gift,status,mail_id,created) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)',
    tid2,room,at2,at2+3600_000,12,50,JSON.stringify([{id:snack2.id,title:'云朵粮',effect:'pet_snack',kind:'food',xp:5}]),
    stopKyoto.place,JSON.stringify({...stopKyoto,journeyVersion:2,route:'culture',mood:'night',lens:'film',candidMoment:'sneeze',starRank:3,pet:{form:'cloud-fox',stage:'winged',owned:true}}),'null','away',null,new Date(at2).toISOString());
  s.travel.maintain(at2+3600_000);

  const ssrCard=s.travel.readPostcard(learner,{space_id:room,trip_id:tid2});
  assert.equal(ssrCard.starRank,3);
  assert.equal(ssrCard.variants.length,2,'2 collected photo variants for Kyoto');
  const ssrHtml=postcardContents(ssrCard,{space:{personal:false}},true,esc,()=>'');
  assert.match(ssrHtml,/postcard-ssr/,'SSR shimmering foil stage active');
  assert.match(ssrHtml,/postcard-ssr-svg/,'SSR golden filigree overlay rendered');
  assert.match(ssrHtml,/胶片抓拍 · 打喷嚏瞬间/,'quirky candid film snapshot rendered');
  assert.match(ssrHtml,/本站相册珍藏（已收录 2 张）/,'same-stop multi-photo switcher rendered');
  assert.ok(!ssrHtml.includes('style='));

  const passHtml2=passport(s.travel.state(room,at2+7200_000),esc,'visited');
  assert.match(passHtml2,/passport-star-slots/,'★/★★/★★★ collection slots rendered in passport');
});
