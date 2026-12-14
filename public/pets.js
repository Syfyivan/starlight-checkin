import {PET_ITEMS,HEIRLOOM_OUTFITS,NATURAL_DYES,OUTFIT_SLOTS,COTTAGE_THEMES,normalizeEquipped,activePetSets,petItemLock,petEffectLabel,resolveWearable} from './pet-catalog.js';
import {stagesFor,eggPortrait} from './pet-growth.js';
import {artwork,ornament,silhouette} from './illustrations.js';
import {foodShelf,petMoment,careOutcome} from './pet-care.js';
import {keepsakeIcon} from './travel-art.js';
import {KEEPSAKES} from './travel-notes.js';
export {petEffectLabel};

export function petPurchaseHint(state,prize){
 const item=PET_ITEMS[prize.effect];if(!item)return '';
 const lock=petItemLock(state.pet,prize.effect);if(lock)return lock;
 if(item.kind==='outfit'&&(state.pet.outfits.includes(prize.effect)||state.cards.some(c=>c.status==='ready'&&c.effect===prize.effect)))return '已拥有';
 return '';
}

// Pixel-measured anchors calibrated via CV eye/crown/brow-width/neck/floor scans across all 24 storybook sprites (512x512 canvas).
// head: [cx, browY, browW, rot] where browY is the exact forehead rim line clear above eyebrows.
export const FIT={
 'nuonuo-seal':{
  young:{earClear:false,pawMask:false,earMask:false,prop:false,top:[255,100],head:[255,156,194,-2],ears:[255,112,206,0],face:[250,204,212,0],neck:[253,272,200,0],bow:[316,144,80,14],pin:[194,298,86,-8],chest:[252,344,96,-2],satchel:[318,348,104,4],ground:[102,404,152,0],float:[92,182,142,0],cape:[252,316,396,0]},
  winged:{earClear:false,pawMask:true,earMask:false,prop:true,top:[255,100],head:[255,156,194,-2],ears:[255,112,206,0],face:[250,204,212,0],neck:[253,272,200,0],bow:[316,144,80,14],pin:[190,296,84,-8],chest:[198,346,92,-6],satchel:[320,348,104,4],ground:[102,404,152,0],float:[92,182,142,0],cape:[252,316,396,0]},
  moon:{earClear:false,pawMask:false,earMask:false,prop:false,top:[255,100],head:[255,156,194,-2],ears:[255,112,206,0],face:[250,204,212,0],neck:[253,272,200,0],bow:[316,144,80,14],pin:[194,298,86,-8],chest:[252,344,96,-2],satchel:[318,348,104,4],ground:[102,404,152,0],float:[92,182,142,0],cape:[252,316,396,0]},
  star:{earClear:false,pawMask:true,earMask:false,prop:true,top:[251,100],head:[251,156,194,-2],ears:[251,112,206,0],face:[249,209,212,0],neck:[250,272,200,0],bow:[314,144,80,14],pin:[188,296,84,-8],chest:[196,346,92,-6],satchel:[318,348,104,4],ground:[100,404,152,0],float:[90,182,142,0],cape:[250,316,396,0]}
 },
 'cloud-fox':{
  young:{earClear:true,pawMask:false,earMask:true,prop:false,top:[204,125],head:[204,176,178,-2],ears:[204,132,158,-2],face:[204,231,192,0],neck:[204,298,154,0],bow:[268,162,74,16],pin:[168,308,84,-6],chest:[204,354,92,-2],satchel:[272,358,102,4],ground:[86,404,148,0],float:[58,196,120,0],cape:[208,328,354,0]},
  winged:{earClear:true,pawMask:true,earMask:true,prop:true,top:[208,134],head:[208,181,174,-2],ears:[208,140,154,-2],face:[208,232,180,0],neck:[208,292,144,0],bow:[270,164,74,16],pin:[168,304,82,-6],chest:[188,350,86,-6],satchel:[274,354,100,4],ground:[88,386,144,0],float:[60,192,118,0],cape:[210,320,344,0]},
  moon:{earClear:true,pawMask:false,earMask:true,prop:false,top:[203,125],head:[203,176,178,-2],ears:[203,132,158,-2],face:[203,231,192,0],neck:[203,298,154,0],bow:[268,162,74,16],pin:[168,308,84,-6],chest:[203,354,92,-2],satchel:[272,358,102,4],ground:[86,404,148,0],float:[58,196,120,0],cape:[208,328,354,0]},
  star:{earClear:true,pawMask:true,earMask:true,prop:true,top:[203,125],head:[203,176,178,-2],ears:[203,132,158,-2],face:[203,231,192,0],neck:[203,296,154,0],bow:[268,162,74,16],pin:[164,306,82,-6],chest:[184,350,86,-6],satchel:[272,358,102,4],ground:[86,404,148,0],float:[58,196,120,0],cape:[208,328,356,0]}
 },
 'pocket-glider':{
  young:{earClear:false,pawMask:true,earMask:true,prop:true,top:[212,95],head:[212,153,192,-2],ears:[212,104,168,0],face:[213,206,208,0],neck:[212,276,224,0],bow:[284,140,80,14],pin:[160,296,84,-8],chest:[166,346,92,-6],satchel:[290,352,104,4],ground:[84,404,146,0],float:[58,198,118,0],cape:[214,320,362,0]},
  winged:{earClear:false,pawMask:true,earMask:true,prop:true,top:[213,97],head:[213,153,188,-2],ears:[213,106,166,0],face:[214,205,200,0],neck:[213,274,214,0],bow:[284,138,80,14],pin:[160,292,84,-8],chest:[166,342,90,-6],satchel:[290,348,102,4],ground:[84,386,142,0],float:[60,196,116,0],cape:[215,314,352,0]},
  moon:{earClear:false,pawMask:true,earMask:true,prop:true,top:[211,96],head:[211,153,188,-2],ears:[211,105,166,0],face:[212,202,200,0],neck:[211,274,214,0],bow:[282,138,80,14],pin:[158,292,84,-8],chest:[164,342,90,-6],satchel:[288,348,102,4],ground:[84,386,142,0],float:[58,196,116,0],cape:[214,314,352,0]},
  star:{earClear:false,pawMask:true,earMask:true,prop:true,top:[196,97],head:[196,153,188,-2],ears:[196,106,166,0],face:[197,206,200,0],neck:[196,274,214,0],bow:[268,138,80,14],pin:[144,292,84,-8],chest:[150,342,90,-6],satchel:[274,348,102,4],ground:[80,386,142,0],float:[54,198,112,0],cape:[200,314,332,0]}
 },
 'moon-bunny':{
  young:{earClear:false,pawMask:false,earMask:false,prop:false,top:[254,83],head:[254,148,210,-2],ears:[254,96,222,0],face:[254,204,212,0],neck:[254,272,174,0],bow:[316,134,80,14],pin:[198,298,86,-8],chest:[254,344,96,-2],satchel:[314,352,104,4],ground:[98,404,150,0],float:[78,178,136,0],cape:[254,318,360,0]},
  winged:{earClear:false,pawMask:true,earMask:false,prop:true,top:[255,89],head:[255,150,204,-2],ears:[255,102,216,0],face:[255,206,198,0],neck:[255,270,170,0],bow:[316,136,80,14],pin:[200,296,84,-8],chest:[204,342,92,-6],satchel:[314,346,102,4],ground:[98,386,146,0],float:[78,178,136,0],cape:[255,310,348,0]},
  moon:{earClear:false,pawMask:false,earMask:false,prop:false,top:[254,83],head:[254,148,212,-2],ears:[254,96,224,0],face:[254,202,212,0],neck:[254,272,174,0],bow:[318,134,80,14],pin:[198,298,86,-8],chest:[254,344,96,-2],satchel:[316,352,104,4],ground:[98,404,150,0],float:[78,178,136,0],cape:[254,318,360,0]},
  star:{earClear:false,pawMask:true,earMask:false,prop:true,top:[255,89],head:[255,150,204,-2],ears:[255,102,216,0],face:[255,206,198,0],neck:[254,270,170,0],bow:[316,136,80,14],pin:[200,296,84,-8],chest:[204,342,92,-6],satchel:[314,346,102,4],ground:[98,386,146,0],float:[78,178,136,0],cape:[255,310,350,0]}
 },
 'cottonpod-hermit':{
  young:{earClear:false,pawMask:true,earMask:false,prop:false,top:[228,101],head:[228,163,198,-2],ears:[228,114,210,0],face:[228,220,206,0],neck:[229,284,196,0],bow:[298,146,80,14],pin:[180,282,84,-8],chest:[229,346,94,-2],satchel:[304,354,102,4],ground:[82,404,146,0],float:[74,182,134,0],cape:[236,320,390,0]},
  winged:{earClear:false,pawMask:true,earMask:false,prop:true,top:[233,100],head:[233,163,198,-2],ears:[233,113,210,0],face:[233,220,204,0],neck:[233,284,196,0],bow:[302,146,80,14],pin:[180,282,84,-8],chest:[182,346,90,-6],satchel:[308,354,102,4],ground:[84,404,146,0],float:[74,182,134,0],cape:[240,320,390,0]},
  moon:{earClear:false,pawMask:true,earMask:false,prop:false,top:[228,101],head:[228,163,198,-2],ears:[228,114,210,0],face:[228,219,206,0],neck:[229,284,196,0],bow:[298,146,80,14],pin:[180,282,84,-8],chest:[229,346,94,-2],satchel:[304,354,102,4],ground:[82,404,146,0],float:[74,182,134,0],cape:[236,320,390,0]},
  star:{earClear:false,pawMask:true,earMask:false,prop:true,top:[234,101],head:[234,163,198,-2],ears:[234,114,210,0],face:[234,220,202,0],neck:[234,284,196,0],bow:[302,146,80,14],pin:[180,282,84,-8],chest:[182,346,90,-6],satchel:[308,354,102,4],ground:[84,404,146,0],float:[74,182,134,0],cape:[240,320,390,0]}
 },
 'moss-dragon':{
  young:{earClear:true,pawMask:false,earMask:true,prop:false,top:[233,98],head:[233,154,186,0],ears:[233,106,162,0],face:[233,212,202,0],neck:[234,274,166,0],bow:[278,150,72,16],pin:[186,294,84,-6],chest:[234,340,94,-4],satchel:[298,348,102,4],ground:[94,386,146,0],float:[80,180,136,0],cape:[236,310,356,0]},
  winged:{earClear:true,pawMask:true,earMask:true,prop:true,top:[255,98],head:[255,154,186,0],ears:[255,106,162,0],face:[255,212,202,0],neck:[255,274,166,0],bow:[296,152,72,16],pin:[202,294,84,-6],chest:[204,344,90,-6],satchel:[316,348,102,4],ground:[98,386,146,0],float:[86,180,138,0],cape:[255,310,360,0]},
  moon:{earClear:true,pawMask:false,earMask:true,prop:false,top:[247,98],head:[247,154,186,0],ears:[247,106,162,0],face:[247,212,202,0],neck:[247,274,164,0],bow:[288,150,72,16],pin:[198,294,84,-6],chest:[247,340,94,-4],satchel:[312,348,102,4],ground:[96,386,146,0],float:[86,180,138,0],cape:[248,310,360,0]},
  star:{earClear:true,pawMask:true,earMask:true,prop:true,top:[255,98],head:[255,154,186,0],ears:[255,106,162,0],face:[255,212,202,0],neck:[255,274,166,0],bow:[294,152,72,16],pin:[202,294,84,-6],chest:[204,344,90,-6],satchel:[316,348,102,4],ground:[98,386,146,0],float:[86,180,138,0],cape:[255,310,360,0]}
 }
};

function motionClassFor(artKey,staticPose){
 if(staticPose)return '';
 if(artKey==='hummingbird')return 'outfit-fx-hover';
 if(['balloon','firefly','lotus_lantern'].includes(artKey))return 'outfit-fx-float';
 if(artKey==='planet')return 'outfit-fx-orbit';
 if(['wings','ribbon','celestial_shawl','aurora_cloak'].includes(artKey))return 'outfit-fx-flutter';
 if(['cat','clover','ducky','snowman','tea_stove'].includes(artKey))return 'outfit-fx-cozy';
 if(['sprout','flower'].includes(artKey))return 'outfit-fx-sway';
 return '';
}

function growthControls(p,canAct){
 if(!p.owned||!p.growth)return '';
 const g=p.growth;
 const nextHtml=g.next?(g.next.eligible
  ?`<div class="pet-next-growth is-ready"><span>经验已达标，可以进阶为新阶段</span><button class="btn sm" data-action="pet-evolve" ${canAct?'':'disabled'}>${g.next.action}</button></div>`
  :`<div class="pet-next-growth"><span>距离下一阶段还差 ${g.next.remaining.toLocaleString()} 经验</span><button class="text-btn nowrap-btn" data-action="pet-growth">阶段一览</button></div>`):'';
 return `<div class="pet-growth-status"><span>${g.name}${p.trait?' · '+p.trait:''}</span><button class="text-btn nowrap-btn" data-action="pet-growth">成长足迹 →</button></div>${nextHtml}`;
}

function resolveAnchor(form,fit,item){
 const a=item.art;
 // 1. Symmetrical back underlays (wings, celestial shawl, aurora cloak, starry cape)
 if(item.layer==='under'){
  const base=fit.cape||[251,314,350,0];
  if(a==='wings')return {anchor:[fit.neck[0],fit.neck[1]+14,Math.round(base[2]*1.16),0],artKey:'wings'};
  if(a==='ribbon'||a==='celestial_shawl'){
   const wide=form==='cottonpod-hermit'?1.12:1.05;
   return {anchor:[fit.neck[0],fit.neck[1]+6,Math.round(base[2]*wide),0],artKey:a};
  }
  return {anchor:base,artKey:a};
 }
 // 2. Calibrated headwear adaptation using exact measured browY (fit.head[1]), brow width (fit.head[2]) & skull crown (fit.top)
 const top=fit.top||[fit.head[0],fit.head[1]-54];
 const w=fit.head[2];
 const browY=fit.head[1];
 if(a==='sprout'){
  const sc=Math.round(w*0.56);
  return {anchor:[top[0],Math.max(Math.round(sc*0.36)+6,Math.round(top[1]-sc*0.18)),sc,fit.head[3]||0],artKey:'sprout'};
 }
 if(a==='ears'){
  const sc=Math.round(w*(fit.earMask?0.88:1.06));
  return {anchor:[top[0],Math.max(Math.round(sc*0.26)+6,Math.round(top[1]+sc*0.04)),sc,fit.head[3]||0],artKey:'ears'};
 }
 if(a==='flower')return {anchor:[Math.round(top[0]-w*(fit.earClear?0.21:0.31)),top[1]+(fit.earClear?30:28),Math.round(w*0.56),-14],artKey:'flower'};
 if(a==='beret'){
  const sc=Math.round(w*(fit.earMask?1.08:1.16));
  return {anchor:[top[0]+4,Math.max(Math.round(sc*0.30)+6,Math.round(browY-sc*0.24)),sc,-6],artKey:'beret'};
 }
 if(a==='rainhat'){
  const sc=Math.round(w*(fit.earMask?1.24:1.28));
  return {anchor:[top[0],Math.max(Math.round(sc*0.34)+6,Math.round(browY-sc*0.21)),sc,-3],artKey:'rainhat'};
 }
 if(a==='knit'){
  const sc=Math.round(w*(fit.earMask?1.04:1.08));
  return {anchor:[top[0],Math.max(Math.round(sc*0.40)+6,Math.round(browY-sc*0.29)),sc,fit.head[3]||0],artKey:'knit'};
 }
 if(a==='scholar'){
  const sc=Math.round(w*(fit.earMask?1.08:1.14));
  return {anchor:[top[0],Math.max(Math.round(sc*0.30)+6,Math.round(browY-sc*0.26)),sc,fit.head[3]||0],artKey:'scholar'};
 }
 if(a==='straw'){
  const sc=Math.round(w*(fit.earMask?1.28:1.32));
  return {anchor:[top[0],Math.max(Math.round(sc*0.24)+6,Math.round(browY-sc*0.24)),sc,fit.head[3]||0],artKey:'straw'};
 }
 if(a==='witch'){
  const sc=Math.round(w*(fit.earMask?1.22:1.26));
  return {anchor:[top[0],Math.max(Math.round(sc*0.44)+6,Math.round(browY-sc*0.26)),sc,fit.head[3]||0],artKey:'witch'};
 }
 if(a==='crown'){
  const sc=Math.round(w*(fit.earMask?0.70:0.80));
  return {anchor:[top[0],Math.max(Math.round(sc*0.32)+6,Math.round(top[1]-sc*0.06)),sc,-3],artKey:'crown'};
 }
 if(a==='sun_diadem'){
  const sc=Math.round(w*(fit.earMask?0.74:0.86));
  return {anchor:[top[0],Math.max(Math.round(sc*0.32)+6,Math.round(top[1]-sc*0.05)),sc,fit.head[3]||0],artKey:'sun_diadem'};
 }
 if(a==='conductor_cap'){
  const sc=Math.round(w*(fit.earMask?1.04:1.12));
  return {anchor:[top[0],Math.max(Math.round(sc*0.26)+6,Math.round(browY-sc*0.26)),sc,fit.head[3]||0],artKey:'conductor_cap'};
 }
 if(a==='helmet'){
  const hSc=form==='nuonuo-seal'?316:form==='moss-dragon'?330:form==='moon-bunny'?332:form==='cloud-fox'?336:330;
  const hCx=form==='pocket-glider'?fit.neck[0]+2:form==='cloud-fox'?fit.neck[0]+2:fit.face[0];
  const fOff=form==='nuonuo-seal'?25:form==='cloud-fox'?52:form==='pocket-glider'?33:form==='moon-bunny'?34:form==='cottonpod-hermit'?43:47;
  return {anchor:[hCx,Math.max(Math.round(hSc*0.43)+6,Math.round(fit.face[1]-fOff)),hSc,0],artKey:'helmet'};
 }
 // 3. Edge-to-edge calibrated neckwear anchored strictly below chin at true neck crease (never covering mouth/cheeks!)
 if(a==='bow')return {anchor:[fit.neck[0],fit.neck[1]+10,76,0],artKey:'bow'};
 if(a==='scarf')return {anchor:[fit.neck[0],fit.neck[1]+2,Math.round(fit.neck[2]*1.04),fit.neck[3]||0],artKey:'scarf'};
 if(a==='raincoat'||a==='andean_poncho')return {anchor:[fit.neck[0],fit.neck[1]+6,Math.round(fit.neck[2]*1.10),fit.neck[3]||0],artKey:a};
 if(a==='shell_lei')return {anchor:[fit.neck[0],fit.neck[1]+2,Math.round(fit.neck[2]*0.98),fit.neck[3]||0],artKey:'shell_lei'};
 if(a==='collar')return {anchor:[fit.neck[0],fit.neck[1]+2,Math.round(fit.neck[2]*0.99),fit.neck[3]||0],artKey:'collar'};
 if(a==='sailor')return {anchor:[fit.neck[0],fit.neck[1]+4,Math.round(fit.neck[2]*1.08),fit.neck[3]||0],artKey:'sailor'};
 if(a==='pearls')return {anchor:[fit.neck[0],fit.neck[1]+2,Math.round(fit.neck[2]*0.98),fit.neck[3]||0],artKey:'pearls'};
 // 4. Body & companion adaptation
 if(a==='balloon')return {anchor:[Math.max(58,fit.float[0]),fit.float[1]-12,Math.round(fit.float[2]*1.04),-4],artKey:'balloon'};
 if(a==='planet')return {anchor:[Math.max(46,fit.float[0]-6),fit.float[1]+10,Math.round(fit.float[2]*0.78),-8],artKey:'planet'};
 if(a==='hummingbird')return {anchor:[Math.max(56,fit.float[0]-4),fit.float[1]-8,Math.round(fit.float[2]*0.96),0],artKey:'hummingbird'};
 if(a==='snowman')return {anchor:[fit.ground[0],fit.ground[1]-10,Math.round(fit.ground[2]*1.22),0],artKey:'snowman'};
 if(a==='clover')return {anchor:[fit.ground[0],fit.ground[1]-6,Math.round(fit.ground[2]*1.18),0],artKey:'clover'};
 if(a==='tea_stove')return {anchor:[fit.ground[0],fit.ground[1]-6,Math.round(fit.ground[2]*1.14),0],artKey:'tea_stove'};
 if(a==='guitar')return {anchor:[fit.chest[0]+(fit.prop?0:6),fit.chest[1]+4,Math.round(fit.chest[2]*1.28),fit.prop?-8:-2],artKey:'guitar'};
 if(a==='camera')return {anchor:[fit.chest[0]+(fit.prop?-2:0),fit.chest[1]+2,102,fit.prop?-4:0],artKey:'camera'};
 if(a==='folding_fan'||a==='astrolabe')return {anchor:fit.prop?[fit.chest[0]-2,fit.chest[1]+4,100,-8]:[fit.chest[0],fit.chest[1]+2,104,0],artKey:a};
 const key=item.anchor||item.art||item.slot;
 return {anchor:fit[key]||fit[item.slot]||fit.chest,artKey:a};
}

function renderAccessory(form,stage,fit,effect,userT,dye='original',staticPose=false,small=false){
 const item=resolveWearable(effect);
 if(!item||item.ready===false)return null;
 const {anchor:a,artKey}=resolveAnchor(form,fit,item);
 if(!a)return null;
 const dx=Number(userT?.dx||0),dy=Number(userT?.dy||0);
 const mult=Number.isFinite(Number(userT?.scale))&&Number(userT?.scale)>0?Number(userT.scale):1;
 const drot=Number(userT?.rot||0);
 const cx=Math.round((a[0]+dx)*10)/10;
 const cy=Math.round((a[1]+dy)*10)/10;
 const scale=Math.round((a[2]/100)*mult*1000)/1000;
 const rot=Math.round(((a[3]||0)+drot)*10)/10;
 const rotPart=rot?` rotate(${rot})`:'';
 const slot=item.slot||'neck';
 const fxCls=motionClassFor(artKey,staticPose);
 // Small thumbnails and GPU-animated accessory layers skip 5-stage CPU feTurbulence filters while keeping watercolor gradients
 const opts={dye:dye||'original',earClearance:!!fit.earClear,flat:!!small||!!fxCls};
 // True 3D elliptical Saturn orbit lifted onto GPU-composited HTML <svg> layers (0 main-thread SVG layouts per frame!)
 if(artKey==='planet'&&!staticPose){
  const ocx=Math.round(((fit.neck?.[0]||251)+dx)*10)/10;
  const ocy=Math.round(((fit.neck?.[1]||282)+18+dy)*10)/10;
  const oScale=Math.round(1.04*mult*1000)/1000;
  const planetArt=ornament('planet',{...opts,flat:true});
  const frontSvg=`<svg class="fitted-outfit fitted-companion fitted-orbit-layer outfit-fx-orbit-front" viewBox="0 0 512 512" aria-hidden="true"><g data-outfit-slot="companion" transform="translate(${ocx} ${ocy}) scale(${oScale})"><g transform="translate(-50 -50)">${planetArt}</g></g></svg>`;
  const backSvg=`<svg class="fitted-outfit fitted-underlay fitted-orbit-layer outfit-fx-orbit-back" viewBox="0 0 512 512" aria-hidden="true"><g data-outfit-back="companion" transform="translate(${ocx} ${ocy}) scale(${oScale})"><g transform="translate(-50 -50)">${planetArt}</g></g></svg>`;
  return {slot,plane:'orbit',fxCls:'',frontSvg,backSvg};
 }
 const backArt=item.layer!=='under'?ornament(artKey,{...opts,part:'back'}):'';
 const backSvg=backArt?`<g data-outfit-back="${slot}" transform="translate(${cx} ${cy})${rotPart} scale(${scale}) translate(-50 -50)">${backArt}</g>`:'';
 const claspArt=item.layer==='under'?ornament(artKey,{...opts,part:'clasp'}):'';
 const nk=fit.neck||[251,271,200,0];
 const claspScale=Math.round((nk[2]/100)*mult*1000)/1000;
 const claspSvg=claspArt?`<g data-outfit-clasp="${slot}" transform="translate(${Math.round((nk[0]+dx)*10)/10} ${Math.round((nk[1]+dy)*10)/10}) scale(${claspScale}) translate(-50 -50)">${claspArt}</g>`:'';
 const mainInner=ornament(artKey,opts);
 const mainSvg=`<g data-outfit-slot="${slot}" transform="translate(${cx} ${cy})${rotPart} scale(${scale}) translate(-50 -50)">${mainInner}</g>`;
 const plane=item.layer==='under'?'under':artKey==='bow'?'fore':slot==='neck'?'garment':slot==='companion'?'companion':'fore';
 return {slot,plane,fxCls,backSvg,claspSvg,svg:mainSvg};
}

export function petPortrait(p,{form=p.form,small=false,locked=false,staticPose=false,liveIdle=false,happyPose=false}={}){
 if(locked||!p?.owned)return '<div class="pet-portrait pet-hidden '+(small?'pet-small':'')+'">'+silhouette('pet')+'</div>';
 const safe=Object.hasOwn(FIT,form)?form:'nuonuo-seal';
 if(p.growth?.isEgg)return '<div class="pet-portrait '+(small?'pet-small':'')+'">'+eggPortrait(p.growth.stage===3,safe)+'</div>';
 const rawStage=p.growth&&form===p.form?p.growth.visual:(p.stage||'young');
 const stage=['young','winged','moon','star'].includes(rawStage)?rawStage:'young';
 const fit=FIT[safe][stage]||FIT['nuonuo-seal'].young;
 const eq=normalizeEquipped({...p,level:p.level??10});
 const transforms=p.transforms&&typeof p.transforms==='object'?p.transforms:{};
 const slotDyes=p.slotDyes&&typeof p.slotDyes==='object'?p.slotDyes:{};
 const parts=OUTFIT_SLOTS.map(([slot])=>eq[slot]?renderAccessory(safe,stage,fit,eq[slot],transforms[slot],slotDyes[slot],small||staticPose,small):null).filter(Boolean);
 const orbitPart=parts.find(x=>x.plane==='orbit');
 const underStatic=[...parts.filter(x=>x.plane==='under'&&!x.fxCls).map(x=>x.svg),...parts.filter(x=>x.plane!=='orbit').map(x=>x.backSvg).filter(Boolean)].join('');
 const underAnimParts=parts.filter(x=>x.plane==='under'&&x.fxCls);
 const underStaticSvg=underStatic?`<svg class="fitted-outfit fitted-underlay" viewBox="0 0 512 512" aria-hidden="true">${underStatic}</svg>`:'';
 const underAnimSvg=underAnimParts.length?`<svg class="fitted-outfit fitted-underlay ${underAnimParts[0].fxCls}" viewBox="0 0 512 512" aria-hidden="true">${underAnimParts.map(x=>x.svg).join('')}</svg>`:'';
 const orbitBackSvg=orbitPart?.backSvg||'';
 const garment=[...parts.filter(x=>x.plane==='garment').map(x=>x.svg),...parts.map(x=>x.claspSvg).filter(Boolean)].join('');
 const garmentSvg=garment?`<svg class="fitted-outfit fitted-garment fitted-neck-layer" viewBox="0 0 512 512" aria-hidden="true">${garment}</svg>`:'';
 const pawMaskImg=garment&&fit.pawMask?`<img class="pet-fg-mask pet-fg-paws" src="pets/${safe}/${stage}-paws.png" alt="" width="512" height="512" decoding="async" aria-hidden="true">`:'';
 const headParts=parts.filter(x=>x.plane==='fore'&&x.slot==='head');
 const bodyParts=parts.filter(x=>x.plane==='fore'&&x.slot!=='head');
 const headFx=headParts.find(x=>x.fxCls)?.fxCls||'';
 const headForeSvg=headParts.length?`<svg class="fitted-outfit fitted-fore fitted-head-layer${headFx?' '+headFx:''}" viewBox="0 0 512 512" aria-hidden="true">${headParts.map(x=>x.svg).join('')}</svg>`:'';
 const bodyForeSvg=bodyParts.length?`<svg class="fitted-outfit fitted-fore fitted-body-layer" viewBox="0 0 512 512" aria-hidden="true">${bodyParts.map(x=>x.svg).join('')}</svg>`:'';
 const earMaskImg=!happyPose&&['pet_straw','pet_witch','pet_knit'].includes(eq.head)&&fit.earMask?`<img class="pet-fg-mask pet-fg-ears" src="pets/${safe}/${stage}-ears.png" alt="" width="512" height="512" decoding="async" aria-hidden="true">`:'';
 const compParts=parts.filter(x=>x.plane==='companion');
 const compFx=compParts.find(x=>x.fxCls)?.fxCls||'';
 const compSvg=compParts.length?`<svg class="fitted-outfit fitted-companion${compFx?' '+compFx:''}" viewBox="0 0 512 512" aria-hidden="true">${compParts.map(x=>x.svg).join('')}</svg>`:'';
 const orbitFrontSvg=orbitPart?.frontSvg||'';
 const cheekGlow=(!small&&!staticPose&&(eq.companion==='pet_firefly'||eq.companion==='heirloom_lotus_lantern'))?'<span class="pet-cheek-glow" aria-hidden="true"></span>':'';
 const catPurr=(!small&&!staticPose&&eq.companion==='pet_cat')?'<span class="pet-cat-purr" aria-hidden="true"><i>z</i><i>Z</i><i>♡</i></span>':'';
 const landRing=liveIdle?'<span class="pet-land-ring" aria-hidden="true"></span>':'';
 const imgFile=happyPose?`${stage}-happy-animated.png`:liveIdle?`${stage}-idle-animated.png`:`${stage}.png`;
 const imgLoad=liveIdle?'fetchpriority="high" decoding="async"':'loading="lazy" decoding="async"';
 const liveAttrs=liveIdle?` class="pet-base-img" data-idle-src="pets/${safe}/${stage}-idle-animated.png" data-happy-src="pets/${safe}/${stage}-happy-animated.png"`:'';
 const animEarsCls=liveIdle&&(safe==='cloud-fox'||safe==='pocket-glider')?' has-animated-ears':'';
 return `<div class="pet-portrait ${small?'pet-small':''}">${landRing}<div class="pet-assembly${animEarsCls}">${orbitBackSvg}${underStaticSvg}${underAnimSvg}<img${liveAttrs} src="pets/${safe}/${imgFile}" alt="成长小伙伴${parts.length?'，已穿戴配饰':''}" width="512" height="512" ${imgLoad}>${cheekGlow}${garmentSvg}${pawMaskImg}${headForeSvg}${bodyForeSvg}${earMaskImg}${compSvg}${orbitFrontSvg}${catPurr}</div></div>`;
}

export function wardrobePreview(p,form=p.form,outfitOrEquipped=p.equipped||p.outfit,transforms=p.transforms||{},slotDyes=p.slotDyes||{}){
 const validForm=(p.forms||[]).some(f=>f.id===form&&f.level<=p.level)?form:p.form;
 const heirSet=new Set(p.heirlooms||[]);
 const isAllowed=(eff)=>{
  const w=resolveWearable(eff);if(!w)return false;
  return w.kind==='heirloom'?heirSet.has(eff):(p.outfits?.includes(eff)&&!petItemLock(p,eff));
 };
 let equipped={head:'',neck:'',body:'',companion:''};
 if(typeof outfitOrEquipped==='string'){
  if(outfitOrEquipped&&isAllowed(outfitOrEquipped)){
   const s=resolveWearable(outfitOrEquipped)?.slot||'neck';
   equipped[s]=outfitOrEquipped;
  }
 }else if(outfitOrEquipped&&typeof outfitOrEquipped==='object'){
  for(const [slot] of OUTFIT_SLOTS){
   const eff=outfitOrEquipped[slot]||'';
   if(eff&&isAllowed(eff)&&resolveWearable(eff)?.slot===slot)equipped[slot]=eff;
  }
 }
 const names=OUTFIT_SLOTS.map(([slot])=>{
  const eff=equipped[slot];if(!eff)return '';
  const w=resolveWearable(eff);if(!w)return '';
  const dye=slotDyes?.[slot];
  return w.name+(dye&&dye!=='original'&&NATURAL_DYES[dye]?`（${NATURAL_DYES[dye].name}）`:'');
 }).filter(Boolean);
 const sets=activePetSets(equipped);
 const setHtml=sets.length?`<div class="wardrobe-sets">${sets.map(s=>`<span class="set-pill">${s.badge.replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u,'')} · ${s.bonus}</span>`).join('')}</div>`:'';
 return `<div class="wardrobe-mirror-stage">${petPortrait({...p,form:validForm,equipped,transforms,slotDyes,outfit:Object.values(equipped).find(Boolean)||''},{staticPose:false})}<span class="mirror-drag-badge">试衣镜 · 拖动微调</span></div><div class="wardrobe-mirror-meta"><strong>${names.length?names.join(' ＋ '):'原样不佩戴'}</strong><small>${names.length?'点下方可染色、缩放或微调角度。':'头饰、颈饰、随身和小伴可自由混搭。'}</small>${setHtml}</div>`;
}

function cottageWindowScene(theme='sunny'){
 const scenic=['kyoto_maple','silk_moon','alpine_train','aurora_fjord'].includes(theme);
 const view=scenic?`<img class="cottage-window-view" src="pets/window-${theme}.webp" alt="" width="560" height="410" aria-hidden="true">`:'';
 const needFg=scenic||['rain','starlight'].includes(theme);
 const fg=needFg?'<img class="cottage-window-fg" src="pets/window-cottage-fg.webp" alt="" width="1160" height="773" aria-hidden="true">':'';
 return {view,fg};
}

function cottageAtmosphere(theme='sunny'){
 const {view,fg}=cottageWindowScene(theme);
 const lantern='<div class="cottage-fx cottage-fx-lantern" aria-hidden="true"><i class="desk-lantern-glow"></i><i class="desk-lantern-pool"></i></div>';
 if(theme==='blossom')return view+fg+'<div class="cottage-fx cottage-fx-blossom" aria-hidden="true">'+'<span></span>'.repeat(10)+'</div>'+lantern;
 if(theme==='kyoto_maple')return view+fg+'<div class="cottage-fx cottage-fx-maple" aria-hidden="true">'+'<span></span>'.repeat(9)+'</div>'+lantern;
 if(theme==='rain')return view+'<div class="cottage-fx cottage-fx-outdoor cottage-fx-rain" aria-hidden="true">'+'<i class="rd"></i>'.repeat(12)+'<span></span>'.repeat(3)+'<b class="rs"></b>'.repeat(3)+'</div>'+fg+lantern;
 if(theme==='aurora_fjord')return view+'<div class="cottage-fx cottage-fx-outdoor cottage-fx-aurora" aria-hidden="true"><i class="aurora-veil aurora-v1"></i><i class="aurora-veil aurora-v2"></i><i class="aurora-veil aurora-v3"></i>'+'<span></span>'.repeat(7)+'</div>'+fg+lantern;
 if(theme==='starlight'||theme==='silk_moon')return view+'<div class="cottage-fx cottage-fx-outdoor cottage-fx-starlight" aria-hidden="true"><i class="shooting-star shooting-star-a"></i><i class="shooting-star shooting-star-b"></i>'+'<span></span>'.repeat(8)+'</div>'+fg+lantern;
 if(theme==='alpine_train')return view+'<div class="cottage-fx cottage-fx-outdoor cottage-fx-alpine" aria-hidden="true">'+'<span></span>'.repeat(9)+'</div>'+fg+lantern;
 return view+fg+'<div class="cottage-fx cottage-fx-sunny" aria-hidden="true"><i class="sun-beam sun-beam-a"></i><i class="sun-beam sun-beam-b"></i>'+'<span></span>'.repeat(8)+'</div>'+lantern;
}

function shelfDisplay(shelf=[],esc){
 if(!shelf?.length)return '';
 return `<div class="cottage-shelf-items">${shelf.slice(0,3).map((place,i)=>{
  const name=KEEPSAKES[place]?.items[KEEPSAKES[place].answer]||'旅行纪念物';
  return `<button type="button" class="cottage-souvenir pos-${i}" data-action="souvenir-play" data-place="${esc(place)}" data-name="${esc(name)}" title="点按互动：${esc(name)}" aria-label="互动窗台纪念物：${esc(name)}">${keepsakeIcon(place,{bare:true})}<i class="curio-particles" aria-hidden="true"><span>◦</span><span>·</span><span>♪</span><span>✦</span></i></button>`;
 }).join('')}</div>`;
}

// CSP-clean ('self' data:) in-memory sprite cache so happy-reaction APNGs swap in 0ms with zero flicker or rigid shaking
const spriteDataCache=new Map();
function cacheSpriteDataUrl(url){
 if(!url||typeof fetch==='undefined'||typeof FileReader==='undefined')return Promise.resolve(url);
 if(spriteDataCache.has(url))return spriteDataCache.get(url);
 const p=fetch(url).then(r=>{if(!r.ok)throw Error('sprite');return r.blob();}).then(blob=>new Promise((res,rej)=>{
  const fr=new FileReader();fr.onload=()=>res(fr.result);fr.onerror=rej;fr.readAsDataURL(blob);
 })).catch(()=>{spriteDataCache.delete(url);return url;});
 spriteDataCache.set(url,p);
 return p;
}
let happyPlaySeq=0,joyVariantSeq=0;
function freshDataUrl(dataUrl){
 return typeof dataUrl==='string'&&dataUrl.startsWith('data:image/png;base64,')
  ?dataUrl.replace('data:image/png;base64,',`data:image/png;r=${++happyPlaySeq};base64,`)
  :dataUrl;
}
function decodeSpriteUrl(url){
 if(typeof Image==='undefined'||!url)return Promise.resolve(url);
 const img=new Image();img.decoding='async';img.src=url;
 return img.decode?img.decode().catch(()=>{}).then(()=>url):Promise.resolve(url);
}
function restartClass(el,cls,extra=''){
 if(!el?.classList)return;
 const wasOn=el.classList.contains(cls);
 el.classList.remove(cls,'joy-tilt','joy-twirl');
 const apply=()=>{if(!el.isConnected)return;el.classList.add(cls);if(extra)el.classList.add(extra);};
 if(wasOn&&typeof requestAnimationFrame==='function')requestAnimationFrame(apply);
 else apply();
}
function playHappyPetSprite(el){
 if(typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const petBtn=el?.closest?.('.cottage-pet')||el;
 const baseImg=el?.querySelector?.('img.pet-base-img');
 if(!baseImg||!baseImg.dataset.happySrc)return;
 const assembly=baseImg.closest?.('.pet-assembly');
 const happyUrl=baseImg.dataset.happySrc,idleUrl=baseImg.dataset.idleSrc||baseImg.getAttribute('src');
 const variant=['','joy-tilt','joy-twirl'][joyVariantSeq++%3];
 Promise.all([cacheSpriteDataUrl(happyUrl),cacheSpriteDataUrl(idleUrl)]).then(async([happyData,idleData])=>{
  if(!baseImg.isConnected)return;
  const freshHappy=freshDataUrl(happyData);
  await decodeSpriteUrl(freshHappy);
  if(!baseImg.isConnected)return;
  clearTimeout(baseImg._happyTimer);
  restartClass(petBtn,'is-pet-joy',variant);
  clearTimeout(petBtn._joyTimer);
  petBtn._joyTimer=setTimeout(()=>petBtn?.classList?.remove('is-pet-joy','joy-tilt','joy-twirl'),1220);
  assembly?.classList.add('is-happy-playing');
  baseImg.src=freshHappy;
  baseImg._happyTimer=setTimeout(()=>{
   if(!baseImg.isConnected)return;
   const freshIdle=freshDataUrl(idleData);
   decodeSpriteUrl(freshIdle).then(()=>{if(baseImg.isConnected){baseImg.src=freshIdle;assembly?.classList.remove('is-happy-playing');}});
  },1840);
 });
}
function scheduleWarmSprites(){
 if(typeof document==='undefined'||typeof matchMedia==='undefined'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const run=()=>{
  const img=document.querySelector('.cottage-pet img.pet-base-img');
  if(img?.dataset.happySrc){cacheSpriteDataUrl(img.dataset.happySrc);cacheSpriteDataUrl(img.dataset.idleSrc);}
 };
 if(typeof requestIdleCallback==='function')requestIdleCallback(run,{timeout:1500});
 else setTimeout(run,600);
}
if(typeof document!=='undefined'){
 const warmPetHover=e=>{
  const img=e.target?.closest?.('.cottage-pet')?.querySelector?.('img.pet-base-img');
  if(img?.dataset.happySrc){cacheSpriteDataUrl(img.dataset.happySrc);cacheSpriteDataUrl(img.dataset.idleSrc);}
 };
 document.addEventListener('pointerover',warmPetHover,{passive:true});
 document.addEventListener('touchstart',warmPetHover,{passive:true});
}

// Hand-painted watercolor SVG stage burst particles (replaces raw Unicode text glyphs for storybook polish)
function stageBurstArt(kind){
 const heart='<svg class="burst-svg" viewBox="0 0 24 24"><path d="M12 20.5 4.2 12.6C1.4 9.5 3.4 4.5 7.4 4.5c2 0 3.7 1.1 4.6 2.7.9-1.6 2.6-2.7 4.6-2.7 4 0 6 5 3.2 8.1Z" fill="#e98a82" stroke="#8f4c46" stroke-width="1.4" stroke-linejoin="round"/><ellipse cx="8" cy="8.5" rx="2.1" ry="1.2" transform="rotate(-24 8 8.5)" fill="#fff5f2" opacity=".75"/></svg>';
 const spark='<svg class="burst-svg" viewBox="0 0 24 24"><path d="M12 2.5Q13.6 10.4 21.5 12Q13.6 13.6 12 21.5Q10.4 13.6 2.5 12Q10.4 10.4 12 2.5Z" fill="#f0c766" stroke="#997434" stroke-width="1.2" stroke-linejoin="round"/><circle cx="12" cy="12" r="2.1" fill="#fff9e2"/></svg>';
 const noteA='<svg class="burst-svg" viewBox="0 0 24 24"><path d="M10 17.5V6.5l8.5-2.2v9.5" fill="none" stroke="#6c5032" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="7.8" cy="17.8" rx="3.2" ry="2.4" transform="rotate(-18 7.8 17.8)" fill="#efb864" stroke="#6c5032" stroke-width="1.4"/><ellipse cx="16.3" cy="14.2" rx="3.2" ry="2.4" transform="rotate(-18 16.3 14.2)" fill="#e7968c" stroke="#6c5032" stroke-width="1.4"/></svg>';
 const noteB='<svg class="burst-svg" viewBox="0 0 24 24"><path d="M11 17.5V5.5q5 .5 6.8 3.6" fill="none" stroke="#6c5032" stroke-width="2" stroke-linecap="round"/><ellipse cx="8.6" cy="17.6" rx="3.4" ry="2.5" transform="rotate(-18 8.6 17.6)" fill="#94b88a" stroke="#536e4b" stroke-width="1.4"/></svg>';
 const drop='<svg class="burst-svg" viewBox="0 0 20 24"><path d="M10 2.5C14.5 9.5 16.5 13 16.5 16a6.5 6.5 0 0 1-13 0c0-3 2-6.5 6.5-13.5Z" fill="#cdebf7" stroke="#5f8aa0" stroke-width="1.4"/><path d="M7.6 15.5a2.6 2.6 0 0 1 1.6-3.2" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/></svg>';
 if(kind==='notes')return `<span>${noteA}</span><span>${noteB}</span><span>${spark}</span><span>${noteA}</span><span>${noteB}</span>`;
 if(kind==='droplets')return `<span>${drop}</span><span>${drop}</span><span>${drop}</span><span>${drop}</span><span>${drop}</span><span>${drop}</span>`;
 if(kind==='egg')return `<span>${spark}</span><span>${heart}</span><span>${spark}</span>`;
 return `<span>${heart}</span><span>${spark}</span><span>${heart}</span><span>${spark}</span>`;
}

// Gentle WebAudio procedural sound effects for Living Wardrobe & interactive curios (zero external audio files)
function playLivingSound(kind='chime'){
 try{
  if(typeof window==='undefined'||matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
  const Ctx=window.AudioContext||window.webkitAudioContext;
  if(!Ctx)return;
  const ctx=playLivingSound.ctx||(playLivingSound.ctx=new Ctx());
  if(ctx.state==='suspended')ctx.resume?.();
  const t0=ctx.currentTime;
  const notes=kind==='guitar'?[392,493.88,587.33,783.99]:kind==='shutter'?[1200,820]:kind==='lamp'?[540,720]:kind==='hatch'?[440,554.37,659.25,880]:kind==='rain'?[659.25,783.99,987.77]:kind==='musicbox'?[523.25,659.25,783.99,1046.5,783.99]:kind==='bottle'?[440,554.37,659.25]:kind==='snowglobe'?[783.99,987.77,1174.66,1567.98]:[523.25,659.25,783.99];
  const step=kind==='shutter'||kind==='lamp'?0.036:kind==='hatch'?0.11:0.072;
  notes.forEach((freq,i)=>{
   const osc=ctx.createOscillator(),gain=ctx.createGain();
   osc.type=kind==='guitar'?'triangle':kind==='shutter'||kind==='lamp'?'square':'sine';
   osc.frequency.setValueAtTime(freq,t0+i*step);
   gain.gain.setValueAtTime(0.001,t0+i*step);
   gain.gain.exponentialRampToValueAtTime(kind==='shutter'||kind==='lamp'?0.024:0.052,t0+i*step+0.015);
   gain.gain.exponentialRampToValueAtTime(0.0001,t0+i*step+(kind==='guitar'||kind==='hatch'?0.42:0.22));
   osc.connect(gain);gain.connect(ctx.destination);
   osc.start(t0+i*step);osc.stop(t0+i*step+0.46);
  });
 }catch{}
}

export function petUI({getState,esc,canAct,openDialog,actions,mutation}){
 let draftTransforms={},draftSlotDyes={},activeTuneSlot='head',activeDrawer='head',dragState=null;

 function cloneTransforms(raw){
  const out={};
  for(const [slot] of OUTFIT_SLOTS){
   const t=raw?.[slot];
   out[slot]={dx:Number(t?.dx||0),dy:Number(t?.dy||0),scale:Number(t?.scale||1),rot:Number(t?.rot||0)};
  }
  return out;
 }
 function cloneSlotDyes(raw){
  const out={};
  for(const [slot] of OUTFIT_SLOTS)out[slot]=raw?.[slot]||'original';
  return out;
 }

 function panel(){
  const s=getState(),p=s.pet,form=p.forms.find(f=>f.id===p.form)||p.forms[0],away=s.travel.away,supplies=s.cards.filter(c=>c.status==='ready'&&c.effect.startsWith('pet_'));
  const act=canAct(),egg=p.growth?.isEgg,adoption=supplies.find(c=>c.effect==='pet_companion'&&Date.parse(c.available)<=Date.now());
  const mail=s.travel.pendingGifts?.[0]?.tripId||s.travel.history?.[0]?.id;
  const eq=normalizeEquipped(p);
  const greetHint=egg?'轻轻敲一敲蛋壳':eq.body==='pet_guitar'?'点按听它拨一段尤克里里':eq.body==='pet_camera'?'点按请小摄影师咔嚓一张':'摸摸小伙伴';
  const scene=p.owned&&!away?(act?`<button class="cottage-pet" data-action="pet-greet" aria-label="${greetHint}">${petPortrait(p,{liveIdle:true})}</button>`:'<div class="cottage-pet">'+petPortrait(p,{liveIdle:true})+'</div>'):'';
  const caption=away?'正在外出旅行…':p.owned?(act?greetHint:esc(form.name)+' 在家'):'小伙伴还没入住';
  const sets=p.activeSets||[];
  const foundCount=(s.travel.album||[]).filter(a=>a.keepsakeFound).length;
  const dyeCount=(p.dyes||['original']).length-1;
  const heirloomCount=(p.heirlooms||[]).length;
  const themeObj=(p.cottageThemes||COTTAGE_THEMES).find(t=>t.id===(p.cottageTheme||'sunny'))||COTTAGE_THEMES[0];
  const wornNames=OUTFIT_SLOTS.map(([slot])=>eq[slot]?resolveWearable(eq[slot])?.name:'').filter(Boolean);
  const primaryActions=p.owned
   ?`<div class="pet-buttons"><button class="btn" data-action="pet-feed" ${act&&!away&&s.balance>=0?'':'disabled'}>${egg?'给蛋添暖':'喂一口'}</button><button class="btn secondary" data-action="pet-dress" ${act&&!away&&!egg?'':'disabled'}>换身打扮</button></div>
    <div class="pet-quick-grid">${!away&&!egg&&act?'<button class="pet-quick-btn" data-action="travel-pack">准备行囊</button>':'<button class="pet-quick-btn" data-action="pet-section" data-section="travel">查看旅程</button>'}${act?`<button class="pet-quick-btn" data-action="cottage-shelf">窗台摆件${p.shelf?.length?' · '+p.shelf.length:''}</button>`:''}<button class="pet-quick-btn" data-action="pet-shop">宠物小铺 ↗</button></div>`
   :`<div class="pet-buttons pet-buttons-single">${adoption&&act?`<button class="btn" data-action="pet-use" data-id="${esc(adoption.id)}">迎接云朵蛋</button>`:'<button class="btn" data-page="lucky">去奖池遇见它</button>'}</div>`;
  const collectionSummary=p.owned?`<p class="pet-collection-meta">${foundCount?`纪念物 ${foundCount} 件`:'旅行会带回小纪念物'}${dyeCount?` · 染料 ${dyeCount} 色`:''}${heirloomCount?` · 满章礼装 ${heirloomCount} 件`:''}</p>`:'';
  if(p.owned&&!away&&!egg)scheduleWarmSprites();
  const lampBtn='<button type="button" class="cottage-lamp-btn" data-action="cottage-lamp" title="点按开关桌边小黄铜灯" aria-label="开关桌边黄铜灯"></button>';
  return `<section class="panel pet-home cottage-home"><header class="pet-heading"><div class="pet-heading-main"><h2>${p.owned?(egg?esc(p.growth.name):esc(form.name)):'窗边的小屋'}</h2>${p.owned&&sets.length?`<div class="active-set-strip">${sets.map(st=>`<span class="set-pill">${esc(st.badge.replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u,''))}</span>`).join('')}</div>`:''}</div><span class="pet-level">${p.owned?'Lv.'+p.level:'等待入住'}</span></header>
  <div class="pet-main"><div class="cottage-stage-wrap"><div class="cottage-frame"><div class="cottage-scene theme-${esc(p.cottageTheme||'sunny')}">${cottageAtmosphere(p.cottageTheme)}${lampBtn}${shelfDisplay(p.shelf,esc)}${scene}<span class="cottage-caption" role="status" aria-live="polite">${caption}</span></div></div><div class="cottage-plate"><span>窗外 · ${esc(themeObj.name)}</span><span>${p.owned&&!egg?(wornNames.length?esc(wornNames.join(' · ')):'今日素颜在家'):(p.owned?'静静孵蛋中':'等待新伙伴入住')}</span></div></div>
  <div class="pet-progress"><div class="pet-ledger-meter"><div class="pet-xp-row"><strong>${p.xp.toLocaleString()} <small>累计经验</small></strong><span class="pet-xp-next">${p.nextXp?'还差 '+(p.nextXp-p.xp).toLocaleString()+' 升至 Lv.'+(p.level+1):'经验持续积攒中'}</span></div><progress class="progress" max="${p.nextXp?p.nextXp-p.levelStart:1}" value="${p.nextXp?p.xp-p.levelStart:1}" aria-label="宠物等级进度"></progress>${growthControls(p,act&&!away)}</div>
  <div class="pet-actions-block">${primaryActions}${collectionSummary}</div>
  ${p.owned?'':'<p class="pet-unowned-note">'+(adoption?'小伙伴的入住卡已在储物篮里，点击上方按钮即可迎接回家。':'抽到「小伙伴敲敲门」，就能带一颗云朵蛋回家。')+'</p>'}
  ${away?'<p class="cottage-letter is-notice"><i class="letter-dot"></i><span>预计 '+new Date(s.travel.trip.returnAt).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false})+' 回家</span></p>':''}
  ${mail?`<button class="cottage-letter" data-action="trip-letter" data-id="${esc(mail)}"><i class="letter-dot ${s.travel.pendingGifts?.length?'is-gift':''}"></i><span>${s.travel.pendingGifts?.length?'拆一封带礼物的来信':'翻看最近的旅行来信'}</span><b>↗</b></button>`:''}
  </div></div>${supplies.length?`<details class="pet-supplies"><summary><span>储物篮</span><em>${supplies.length} 件可用</em></summary><div class="pet-supplies-list">${supplies.slice(0,6).map(c=>{const item=PET_ITEMS[c.effect],locked=petItemLock(p,c.effect);return `<div class="record-row"><span class="supply-thumb">${locked?silhouette(item?.kind):artwork(item?.art||'pet_companion')}</span><div class="record-main"><strong>${locked?'神秘小礼物':esc(c.title)}</strong><small>${locked||petEffectLabel(c.effect)}</small></div><button class="btn secondary sm" data-action="pet-use" data-id="${c.id}" ${!canAct()||away||locked||Date.parse(c.available)>Date.now()||s.balance<0?'disabled':''}>${item?.kind==='gear'?'装进背包':'使用'}</button></div>`;}).join('')}${supplies.length>6?'<button class="text-btn" data-page="cards">查看全部 →</button>':''}</div></details>`:''}<details class="pet-rules"><summary><span>成长与衣橱说明</span><em>了解规则</em></summary><div class="pet-rules-body"><p>6 位小伙伴各有 6 段成长，经验达标后由你决定什么时候进阶，不扣学习币，已有衣橱一直保留。</p><p>衣橱里的配饰、旅途采集的植物染料和 4 套常用穿搭都可以随时免费切换；走完一整条旅行路线会解锁对应的纪念装扮与窗外风景。</p></div></details></section>`;
 }

 function renderLookbookBar(p){
  const presets=p.presets||[];
  return `<div class="lookbook-bar"><div class="lookbook-head"><div class="lookbook-save-group"><input type="text" id="preset-name-input" maxlength="14" placeholder="给这套穿搭起个名字"><button type="button" class="btn secondary sm" data-action="preset-save">存一套</button></div></div>${presets.length?`<div class="lookbook-chips">${presets.map(pr=>`<span class="lookbook-pill"><button type="button" class="text-btn" data-action="preset-apply" data-id="${esc(pr.id)}">${esc(pr.name)}</button><button type="button" class="preset-del" data-action="preset-delete" data-id="${esc(pr.id)}" aria-label="删除穿搭 ${esc(pr.name)}">×</button></span>`).join('')}</div>`:'<small class="tuner-hint">搭好后可以存下最多 4 套，下次一点就换好。</small>'}</div>`;
 }

 function dyeShortName(d){
  return d.badge.replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u,'').trim()||d.name;
 }

 function renderTunerControls(p,eq){
  const wornSlots=OUTFIT_SLOTS.filter(([slot])=>!!eq[slot]);
  if(!wornSlots.length)return '<div class="outfit-tuner empty-tuner"><small>先在下面选一件装扮，就可以换颜色或微调位置。</small></div>';
  if(!eq[activeTuneSlot])activeTuneSlot=wornSlots[0][0];
  const cur=draftTransforms[activeTuneSlot]||{dx:0,dy:0,scale:1,rot:0};
  const curDye=draftSlotDyes[activeTuneSlot]||'original';
  const unlockedDyes=new Set(p.dyes||['original']);
  const itemName=resolveWearable(eq[activeTuneSlot])?.name||'当前配饰';
  const shortSlotLabel={head:'头饰',neck:'颈饰',body:'随身',companion:'小伴'};
  return `<div class="outfit-tuner">
   <div class="tuner-head">
    <strong>调整「${esc(itemName)}」</strong>
    <button type="button" class="text-btn nowrap-btn" data-action="tune-reset" data-slot="${activeTuneSlot}">↺ 恢复默认</button>
   </div>
   <div class="tuner-slot-tabs">${wornSlots.map(([slot,label])=>`<button type="button" class="chip ${slot===activeTuneSlot?'active':''}" data-action="tune-slot" data-slot="${slot}" title="${esc(label+' · '+(resolveWearable(eq[slot])?.name||''))}">${shortSlotLabel[slot]||label}</button>`).join('')}</div>
   <div class="dye-palette-row">
    <span class="dye-label">染色</span>
    <div class="dye-swatches">${Object.values(NATURAL_DYES).map(d=>{
     const owned=unlockedDyes.has(d.id);
     return `<button type="button" class="dye-chip dye-tone-${d.id} ${curDye===d.id?'active':''} ${owned?'':'locked'}" data-action="dye-pick" data-dye="${d.id}" ${owned?'':'disabled'} title="${esc(owned?d.name+' · '+d.origin:'未采集 · '+d.origin)}"><i class="dye-dot"></i><span>${esc(dyeShortName(d))}</span></button>`;
    }).join('')}</div>
   </div>
   <div class="tuner-sliders">
    <label><span>大小 <b>${Math.round(cur.scale*100)}%</b></span><input type="range" data-tune="scale" min="55" max="175" step="1" value="${Math.round(cur.scale*100)}"></label>
    <label><span>角度 <b>${cur.rot>0?'+'+cur.rot:cur.rot}°</b></span><input type="range" data-tune="rot" min="-45" max="45" step="1" value="${Math.round(cur.rot)}"></label>
    <label><span>左右 <b>${cur.dx>0?'+'+Math.round(cur.dx):Math.round(cur.dx)}</b></span><input type="range" data-tune="dx" min="-120" max="120" step="1" value="${Math.round(cur.dx)}"></label>
    <label><span>上下 <b>${cur.dy>0?'+'+Math.round(cur.dy):Math.round(cur.dy)}</b></span><input type="range" data-tune="dy" min="-120" max="120" step="1" value="${Math.round(cur.dy)}"></label>
   </div>
   <small class="tuner-hint">也可以直接在上方试衣镜里按住拖动。</small>
  </div>`;
 }

 function applyLiveTransform(form,slot){
  const preview=form?.querySelector('#pet-wardrobe-preview');
  if(!preview)return false;
  const p=getState().pet,payload=readDressForm(form);
  const eff=payload.equipped?.[slot];
  if(!eff)return false;
  const safe=Object.hasOwn(FIT,payload.form)?payload.form:'nuonuo-seal';
  const rawStage=p.growth&&payload.form===p.form?p.growth.visual:(p.stage||'young');
  const stage=['young','winged','moon','star'].includes(rawStage)?rawStage:'young';
  const fit=FIT[safe][stage]||FIT['nuonuo-seal'].young;
  const item=resolveWearable(eff);
  if(!item)return false;
  const {anchor:a,artKey}=resolveAnchor(safe,fit,item);
  if(!a)return false;
  const userT=draftTransforms[slot]||{dx:0,dy:0,scale:1,rot:0};
  const dx=Number(userT.dx||0),dy=Number(userT.dy||0);
  const mult=Number.isFinite(Number(userT.scale))&&Number(userT.scale)>0?Number(userT.scale):1;
  const drot=Number(userT.rot||0);
  if(artKey==='planet'){
   const ocx=Math.round(((fit.neck?.[0]||251)+dx)*10)/10;
   const ocy=Math.round(((fit.neck?.[1]||282)+18+dy)*10)/10;
   const oScale=Math.round(1.04*mult*1000)/1000;
   const tf=`translate(${ocx} ${ocy}) scale(${oScale})`;
   const fEl=preview.querySelector(`[data-outfit-slot="${slot}"]`),bEl=preview.querySelector(`[data-outfit-back="${slot}"]`);
   if(fEl)fEl.setAttribute('transform',tf);
   if(bEl)bEl.setAttribute('transform',tf);
   return !!(fEl||bEl);
  }
  const cx=Math.round((a[0]+dx)*10)/10,cy=Math.round((a[1]+dy)*10)/10;
  const scale=Math.round((a[2]/100)*mult*1000)/1000;
  const rot=Math.round(((a[3]||0)+drot)*10)/10;
  const rotPart=rot?` rotate(${rot})`:'';
  const tf=`translate(${cx} ${cy})${rotPart} scale(${scale}) translate(-50 -50)`;
  const mEl=preview.querySelector(`[data-outfit-slot="${slot}"]`);
  const bEl=preview.querySelector(`[data-outfit-back="${slot}"]`);
  const cEl=preview.querySelector(`[data-outfit-clasp="${slot}"]`);
  if(mEl)mEl.setAttribute('transform',tf);
  if(bEl)bEl.setAttribute('transform',tf);
  if(cEl){
   const nk=fit.neck||[251,271,200,0];
   const claspScale=Math.round((nk[2]/100)*mult*1000)/1000;
   cEl.setAttribute('transform',`translate(${Math.round((nk[0]+dx)*10)/10} ${Math.round((nk[1]+dy)*10)/10}) scale(${claspScale}) translate(-50 -50)`);
  }
  return !!mEl;
 }

 function syncSliderReadouts(form,slot){
  const cur=draftTransforms[slot]||{dx:0,dy:0,scale:1,rot:0};
  const map={dx:Math.round(cur.dx),dy:Math.round(cur.dy),scale:Math.round(cur.scale*100),rot:Math.round(cur.rot)};
  for(const [k,val] of Object.entries(map)){
   const inp=form.querySelector(`input[data-tune="${k}"]`);
   if(!inp)continue;
   inp.value=String(val);
   const b=inp.closest('label')?.querySelector('b');
   if(b)b.textContent=k==='scale'?val+'%':k==='rot'?(val>0?'+'+val:val)+'°':(val>0?'+'+val:String(val));
  }
 }

 function renderSlotDrawerInner(p,eq,slot,slotLabel,heirSet,ownedCount){
  const slotItems=Object.entries(PET_ITEMS).filter(([,i])=>i.kind==='outfit'&&i.slot===slot);
  const slotHeirlooms=Object.entries(HEIRLOOM_OUTFITS).filter(([,h])=>h.slot===slot);
  const dyeForSlot=draftSlotDyes[slot]||'original';
  const totalSlot=slotItems.length+slotHeirlooms.length;
  return `<h3 class="wardrobe-title"><span>${slotLabel}</span><small>已拥有 ${ownedCount}/${totalSlot}</small></h3><div class="outfit-grid"><label class="outfit-choice outfit-choice-none"><input type="radio" name="slot_${slot}" value="" ${!eq[slot]?'checked':''}><span class="outfit-none-emblem" aria-hidden="true"></span><strong>不佩戴</strong><small>保持清爽原貌</small></label>${slotItems.map(([effect,i])=>{const locked=petItemLock(p,effect),owned=p.outfits.includes(effect);return `<label class="outfit-choice ${locked?'locked':owned?'':'unowned'}"><input type="radio" name="slot_${slot}" value="${effect}" ${eq[slot]===effect?'checked':''} ${locked||!owned?'disabled':''}>${locked?silhouette('outfit'):artwork(i.art,'',{dye:eq[slot]===effect?dyeForSlot:'original'})}<strong>${locked?'神秘装扮':esc(i.name)}</strong><small>${locked||(owned?'已拥有':'Lv.'+i.level+' 小铺可兑')}</small></label>`;}).join('')}${slotHeirlooms.map(([effect,h])=>{const owned=heirSet.has(effect);return `<label class="outfit-choice heirloom-choice ${owned?'':'locked'}"><input type="radio" name="slot_${slot}" value="${effect}" ${eq[slot]===effect?'checked':''} ${owned?'':'disabled'}>${owned?'<span class="heirloom-mark">传世</span>':''}${owned?artwork(h.art,'',{dye:eq[slot]===effect?dyeForSlot:'original'}):silhouette('outfit')}<strong>${owned?esc(h.name):'满章纪念装'}</strong><small>${esc(owned?'已解锁':h.desc)}</small></label>`;}).join('')}</div>`;
 }

 function renderWindowDrawerInner(p,themesAll,themesOwned,completedRoutes){
  return `<h3 class="wardrobe-title"><span>窗外风景</span><small>已解锁 ${themesOwned}/${themesAll.length}</small></h3><div class="cottage-theme-grid">${themesAll.map(t=>{const locked=t.routeId?!completedRoutes.has(t.routeId):p.level<t.level;return `<label class="outfit-choice window-theme-choice ${locked?'locked':''}"><input type="radio" name="cottage_theme" value="${t.id}" ${(p.cottageTheme||'sunny')===t.id?'checked':''} ${locked?'disabled':''}>${windowThemeThumb(t,locked)}<strong>${esc(t.name)}</strong><small>${locked?(t.routeId?esc(t.desc):'Lv.'+t.level+' 解锁'):esc(t.desc)}</small></label>`;}).join('')}</div>`;
 }

 function hydrateLazyDrawers(form,onlyDrawer=''){
  if(!form)return;
  const p=getState().pet,eq=readDressForm(form).equipped;
  const heirSet=new Set(p.heirlooms||[]),completedRoutes=new Set(p.completedRoutes||[]);
  const themesAll=p.cottageThemes||COTTAGE_THEMES;
  const themesOwned=themesAll.filter(t=>t.routeId?completedRoutes.has(t.routeId):p.level>=t.level).length;
  for(const sec of form.querySelectorAll('[data-drawer][data-lazy="1"]')){
   const d=sec.dataset.drawer;
   if(onlyDrawer&&onlyDrawer!=='all'&&d!==onlyDrawer)continue;
   if(d==='window'){
    sec.innerHTML=renderWindowDrawerInner({...p,cottageTheme:form.elements.cottage_theme?.value||p.cottageTheme||'sunny'},themesAll,themesOwned,completedRoutes);
   }else{
    const slotPair=OUTFIT_SLOTS.find(([s])=>s===d);
    if(slotPair){
     const [slot,label]=slotPair;
     const ownedCount=Object.entries(PET_ITEMS).filter(([eff,i])=>i.kind==='outfit'&&i.slot===slot&&p.outfits.includes(eff)).length+Object.entries(HEIRLOOM_OUTFITS).filter(([eff,h])=>h.slot===slot&&heirSet.has(eff)).length;
     sec.innerHTML=renderSlotDrawerInner(p,eq,slot,label,heirSet,ownedCount);
    }
   }
   delete sec.dataset.lazy;
  }
 }

 function applyDrawerVisibility(form){
  if(!form)return;
  hydrateLazyDrawers(form,activeDrawer);
  for(const tab of form.querySelectorAll('[data-action="wardrobe-tab"]')){
   tab.classList.toggle('active',tab.dataset.tab===activeDrawer);
  }
  for(const sec of form.querySelectorAll('[data-drawer]')){
   sec.hidden=activeDrawer!=='all'&&sec.dataset.drawer!==activeDrawer;
  }
 }

 function bindWardrobeInteractions(){
  if(typeof document==='undefined')return;
  const form=document.querySelector('#pet-dress-form');
  if(!form||form.dataset.bound==='1')return;
  form.dataset.bound='1';
  form.addEventListener('input',e=>{
   const tune=e.target.dataset?.tune;
   if(!tune)return;
   const cur=draftTransforms[activeTuneSlot]||(draftTransforms[activeTuneSlot]={dx:0,dy:0,scale:1,rot:0});
   const val=Number(e.target.value);
   if(tune==='scale')cur.scale=Math.round(val)/100;
   else cur[tune]=val;
   const b=e.target.closest('label')?.querySelector('b');
   if(b)b.textContent=tune==='scale'?val+'%':tune==='rot'?(val>0?'+'+val:val)+'°':(val>0?'+'+val:String(val));
   if(!applyLiveTransform(form,activeTuneSlot)){
    const p=getState().pet,payload=readDressForm(form);
    form.querySelector('#pet-wardrobe-preview').innerHTML=wardrobePreview(p,payload.form,payload.equipped,draftTransforms,draftSlotDyes);
   }
  });
  const preview=form.querySelector('#pet-wardrobe-preview');
  if(preview){
   preview.addEventListener('pointerdown',e=>{
    const portrait=e.target.closest('.pet-portrait');
    const payload=readDressForm(form);
    if(!portrait||!payload.equipped[activeTuneSlot])return;
    e.preventDefault();
    const rect=portrait.getBoundingClientRect();
    const cur=draftTransforms[activeTuneSlot]||(draftTransforms[activeTuneSlot]={dx:0,dy:0,scale:1,rot:0});
    dragState={startX:e.clientX,startY:e.clientY,origDx:cur.dx,origDy:cur.dy,ratio:512/Math.max(80,rect.width)};
    preview.setPointerCapture?.(e.pointerId);
   });
   preview.addEventListener('pointermove',e=>{
    if(!dragState)return;
    const cur=draftTransforms[activeTuneSlot];
    cur.dx=Math.max(-120,Math.min(120,Math.round(dragState.origDx+(e.clientX-dragState.startX)*dragState.ratio)));
    cur.dy=Math.max(-120,Math.min(120,Math.round(dragState.origDy+(e.clientY-dragState.startY)*dragState.ratio)));
    if(!applyLiveTransform(form,activeTuneSlot)){
     const p=getState().pet,payload=readDressForm(form);
     preview.innerHTML=wardrobePreview(p,payload.form,payload.equipped,draftTransforms,draftSlotDyes);
    }
    syncSliderReadouts(form,activeTuneSlot);
   });
   const endDrag=()=>{dragState=null;};
   preview.addEventListener('pointerup',endDrag);
   preview.addEventListener('pointercancel',endDrag);
  }
 }

 function windowThemeThumb(t,locked){
  const scenic=['kyoto_maple','silk_moon','alpine_train','aurora_fjord'].includes(t.id);
  const art=scenic
   ?`<img src="pets/window-${t.id}.webp" alt="" width="280" height="205" loading="lazy">`
   :`<span class="window-mood-sky mood-${t.id}"></span>`;
  return `<span class="window-theme-thumb ${locked?'is-locked':''}" aria-hidden="true">${art}<i class="window-mullion"></i></span>`;
 }

 let lastGreeting=-1;
 function wardrobe({openTuner=false,openLookbook=false}={}){
  const s=getState(),p=s.pet,eq=normalizeEquipped(p);
  const heirSet=new Set(p.heirlooms||[]);
  const completedRoutes=new Set(p.completedRoutes||[]);
  draftTransforms=cloneTransforms(p.transforms);
  draftSlotDyes=cloneSlotDyes(p.slotDyes);
  activeTuneSlot=OUTFIT_SLOTS.map(([k])=>k).find(k=>eq[k])||'head';
  const slotOwnedCount=(slot)=>{
   const shopOwn=Object.entries(PET_ITEMS).filter(([eff,i])=>i.kind==='outfit'&&i.slot===slot&&p.outfits.includes(eff)).length;
   const heirOwn=Object.entries(HEIRLOOM_OUTFITS).filter(([eff,h])=>h.slot===slot&&heirSet.has(eff)).length;
   return shopOwn+heirOwn;
  };
  const formsOwned=p.forms.filter(f=>p.level>=f.level).length;
  const themesAll=p.cottageThemes||COTTAGE_THEMES;
  const themesOwned=themesAll.filter(t=>t.routeId?completedRoutes.has(t.routeId):p.level>=t.level).length;
  const shortTabLabel={head:'头饰',neck:'颈饰',body:'随身',companion:'小伴'};
  const drawerTabs=[
   ...OUTFIT_SLOTS.map(([slot,label])=>[slot,shortTabLabel[slot]||label,String(slotOwnedCount(slot))]),
   ['forms','小伙伴',`${formsOwned}/${p.forms.length}`],
   ['window','窗景',`${themesOwned}/${themesAll.length}`],
   ['all','全部','']
  ];
  const presetCount=(p.presets||[]).length;
  openDialog('小伙伴的衣橱',`<form id="pet-dress-form" class="atelier-form"><div class="atelier-layout">
  <aside class="atelier-stage-col">
   <div class="wardrobe-preview wardrobe-sticky" id="pet-wardrobe-preview">${wardrobePreview(p,p.form,eq,draftTransforms,draftSlotDyes)}</div>
   <div class="atelier-tools">
    <details class="atelier-fold" id="atelier-tuner-fold" ${openTuner?'open':''}><summary>染色与位置微调</summary><div id="pet-outfit-tuner">${renderTunerControls(p,eq)}</div></details>
    <details class="atelier-fold" id="atelier-lookbook-fold" ${openLookbook?'open':''}><summary>常用穿搭（${presetCount}/4）</summary><div id="pet-lookbook-box">${renderLookbookBar(p)}</div></details>
   </div>
   <div class="atelier-footer"><p class="field-help">已拥有的装扮和染料随时免费混搭，不重复花币。</p>${actions('保存装扮')}</div>
  </aside>
  <div class="atelier-catalog-col">
   <div class="atelier-drawer-tabs" role="tablist" aria-label="衣橱分类">${drawerTabs.map(([id,label,meta])=>`<button type="button" class="chip ${activeDrawer===id?'active':''}" data-action="wardrobe-tab" data-tab="${id}">${label}${meta?` <small>${meta}</small>`:''}</button>`).join('')}</div>
   <section class="atelier-section" data-drawer="forms" ${activeDrawer!=='all'&&activeDrawer!=='forms'?'hidden':''}>
    <h3 class="wardrobe-title"><span>换个小伙伴</span><small>已解锁 ${formsOwned}/${p.forms.length}</small></h3>
    <div class="pet-form-grid">${p.forms.map(f=>{const locked=p.level<f.level;return `<label class="pet-form-option ${locked?'locked':''}"><input type="radio" name="form" value="${f.id}" ${p.form===f.id?'checked':''} ${locked?'disabled':''}>${petPortrait({...p,outfit:'',equipped:{}},{form:f.id,small:true,locked})}<strong>${locked?'神秘小伙伴':esc(f.name)}</strong><small>${locked?'Lv.'+f.level+' 解锁':esc(f.trait||'已解锁')}</small></label>`;}).join('')}</div>
   </section>
   ${OUTFIT_SLOTS.map(([slot,slotLabel])=>{
    const vis=activeDrawer==='all'||activeDrawer===slot;
    const inner=vis?renderSlotDrawerInner(p,eq,slot,slotLabel,heirSet,slotOwnedCount(slot)):`<input type="radio" name="slot_${slot}" value="${esc(eq[slot]||'')}" checked hidden>`;
    return `<section class="atelier-section" data-drawer="${slot}" ${vis?'':'data-lazy="1" hidden'}>${inner}</section>`;
   }).join('')}
   <section class="atelier-section" data-drawer="window" ${activeDrawer==='all'||activeDrawer==='window'?'':'data-lazy="1" hidden'}>
    ${activeDrawer==='all'||activeDrawer==='window'?renderWindowDrawerInner(p,themesAll,themesOwned,completedRoutes):`<input type="radio" name="cottage_theme" value="${esc(p.cottageTheme||'sunny')}" checked hidden>`}
   </section>
  </div>
  </div></form>`);
  bindWardrobeInteractions();
 }

 function shelfDialog(){
  const s=getState(),p=s.pet,found=(s.travel.album||[]).filter(a=>a.keepsakeFound);
  const picked=(p.shelf||[]).filter(id=>found.some(a=>a.id===id)).length;
  openDialog('窗台摆件',`<form id="pet-shelf-form"><div class="shelf-dialog-head"><p class="subtext">从旅行带回的纪念物里挑选最多 3 件摆在窗台上，回到小屋可以点按互动。</p><span class="shelf-counter" id="pet-shelf-counter">已选 ${picked} / 3</span></div>${found.length?`<div class="outfit-grid shelf-grid">${found.map(a=>{const name=KEEPSAKES[a.id]?.items[KEEPSAKES[a.id].answer]||a.place;return `<label class="outfit-choice shelf-choice"><input type="checkbox" name="shelf_place" value="${esc(a.id)}" ${p.shelf?.includes(a.id)?'checked':''}>${keepsakeIcon(a.id)}<strong>${esc(name)}</strong><small>${esc(a.place||'')}</small></label>`;}).join('')}</div>`:'<div class="pet-food-empty"><p>还没有收集到纪念物。等小伙伴旅行回来，拆开明信片就能找到线索。</p></div>'}${actions('保存摆件')}</form>`);
 }

 async function click(action,el){const s=getState(),p=s.pet;
  if(action==='wardrobe-tab'){
   activeDrawer=el.dataset.tab||'all';
   const form=typeof document!=='undefined'?document.querySelector('#pet-dress-form'):null;
   applyDrawerVisibility(form);
   return true;
  }
  if(action==='tune-slot'){
   activeTuneSlot=el.dataset.slot||'head';
   const form=typeof document!=='undefined'?document.querySelector('#pet-dress-form'):null;
   if(form){
    const payload=readDressForm(form);
    const tunerBox=form.querySelector('#pet-outfit-tuner');
    if(tunerBox)tunerBox.innerHTML=renderTunerControls(p,payload.equipped);
   }
   return true;
  }
  if(action==='dye-pick'){
   const dye=el.dataset.dye||'original';
   draftSlotDyes[activeTuneSlot]=dye;
   const form=typeof document!=='undefined'?document.querySelector('#pet-dress-form'):null;
   if(form){
    const payload=readDressForm(form);
    form.querySelector('#pet-wardrobe-preview').innerHTML=wardrobePreview(p,payload.form,payload.equipped,draftTransforms,draftSlotDyes);
    const tunerBox=form.querySelector('#pet-outfit-tuner');
    if(tunerBox)tunerBox.innerHTML=renderTunerControls(p,payload.equipped);
   }
   return true;
  }
  if(action==='tune-reset'){
   const slot=el.dataset.slot||activeTuneSlot;
   draftTransforms[slot]={dx:0,dy:0,scale:1,rot:0};
   draftSlotDyes[slot]='original';
   const form=typeof document!=='undefined'?document.querySelector('#pet-dress-form'):null;
   if(form){
    const payload=readDressForm(form);
    form.querySelector('#pet-wardrobe-preview').innerHTML=wardrobePreview(p,payload.form,payload.equipped,draftTransforms,draftSlotDyes);
    const tunerBox=form.querySelector('#pet-outfit-tuner');
    if(tunerBox)tunerBox.innerHTML=renderTunerControls(p,payload.equipped);
   }
   return true;
  }
  if(action==='preset-save'){
   const form=typeof document!=='undefined'?document.querySelector('#pet-dress-form'):null;
   if(!form)return true;
   const payload=readDressForm(form);
   const nameInput=form.querySelector('#preset-name-input');
   const name=(nameInput?.value||'').trim()||'穿搭记录 '+((p.presets?.length||0)+1);
   await mutation('pets/preset',{name,form:payload.form,equipped:payload.equipped,slot_dyes:payload.slot_dyes,transforms:payload.transforms},`已存入「${name}」`);
   wardrobe({openLookbook:true});
   return true;
  }
  if(action==='preset-apply'){
   const pr=(p.presets||[]).find(x=>x.id===el.dataset.id);
   const form=typeof document!=='undefined'?document.querySelector('#pet-dress-form'):null;
   if(!pr||!form)return true;
   hydrateLazyDrawers(form,'all');
   if(pr.form){const r=form.querySelector(`input[name="form"][value="${pr.form}"]`);if(r&&!r.disabled)r.checked=true;}
   for(const [slot] of OUTFIT_SLOTS){
    const val=pr.equipped?.[slot]||'';
    const r=form.querySelector(`input[name="slot_${slot}"][value="${val}"]`);
    if(r&&!r.disabled)r.checked=true;
   }
   draftTransforms=cloneTransforms(pr.transforms);
   draftSlotDyes=cloneSlotDyes(pr.slotDyes);
   const payload=readDressForm(form);
   form.querySelector('#pet-wardrobe-preview').innerHTML=wardrobePreview(p,payload.form,payload.equipped,draftTransforms,draftSlotDyes);
   const tunerBox=form.querySelector('#pet-outfit-tuner');
   if(tunerBox)tunerBox.innerHTML=renderTunerControls(p,payload.equipped);
   return true;
  }
  if(action==='preset-delete'){
   await mutation('pets/preset',{delete_id:el.dataset.id},'已删除这套穿搭');
   wardrobe({openLookbook:true});
   return true;
  }
  if(action==='cottage-lamp'){
   const sceneEl=el.closest('.cottage-scene');
   if(!sceneEl)return true;
   const autoLit=/theme-(rain|starlight|silk_moon|aurora_fjord)\b/.test(sceneEl.className);
   const nowLit=sceneEl.classList.contains('lamp-lit')||(!sceneEl.classList.contains('lamp-off')&&autoLit);
   sceneEl.classList.toggle('lamp-lit',!nowLit);
   sceneEl.classList.toggle('lamp-off',nowLit);
   playLivingSound('lamp');
   const cap=sceneEl.querySelector('[role="status"]');
   if(cap)cap.textContent=!nowLit?'拧亮了桌边的小黄铜灯，木桌泛起一层暖光。':'轻轻按灭桌灯，窗外天色显得更清透了。';
   return true;
  }
  if(action==='souvenir-play'){
   const sceneEl=el.closest('.cottage-scene');
   const name=el.dataset.name||'旅行纪念物';
   const svgEl=el.querySelector('.keepsake-icon');
   const isBox=svgEl?.classList.contains('curio-musicbox');
   const isBottle=svgEl?.classList.contains('curio-bottle');
   const isGlobe=svgEl?.classList.contains('curio-snowglobe');
   playLivingSound(isBox?'musicbox':isBottle?'bottle':isGlobe?'snowglobe':'chime');
   restartClass(el,'curio-burst');
   if(sceneEl){
    const cap=sceneEl.querySelector('[role="status"]');
    const fxNote=isBox?'发条轻轻转动，响起几声清脆的八音盒旋律 ♪':isBottle?'摇了摇玻璃瓶，里面的细沙和波纹轻轻晃动':isGlobe?'水晶球里飘起细雪，慢慢落回底座':'玻璃罩轻轻一响，透出柔和的光泽';
    if(cap)cap.textContent=`碰了碰窗台上的「${name}」——${fxNote}`;
   }
   if(typeof matchMedia!=='undefined'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    // Warm-cache happy reaction sprite on first curio interaction too
    const petBtn=sceneEl?.querySelector('.cottage-pet img.pet-base-img');
    if(petBtn?.dataset.happySrc)cacheSpriteDataUrl(petBtn.dataset.happySrc);
   }
   return true;
  }
  if(action==='pet-greet'){
   if(!canAct()||!p.owned||s.travel.away)return true;
   const eq=normalizeEquipped(p);
   const sceneEl=el.closest('.cottage-scene');
   const triggerStageFx=(cls,extraHtml='')=>{
    if(!sceneEl)return;
    let fxHost=sceneEl.querySelector('.cottage-stage-burst');
    if(!fxHost){fxHost=document.createElement('div');fxHost.className='cottage-stage-burst';fxHost.setAttribute('aria-hidden','true');sceneEl.appendChild(fxHost);}
    const apply=()=>{if(!fxHost.isConnected)return;fxHost.innerHTML=extraHtml;fxHost.className='cottage-stage-burst '+cls;};
    if(fxHost.className!=='cottage-stage-burst'&&typeof requestAnimationFrame==='function'){fxHost.className='cottage-stage-burst';requestAnimationFrame(apply);}
    else apply();
   };
   if(p.growth?.isEgg){
    playLivingSound('chime');
    triggerStageFx('burst-egg',stageBurstArt('egg'));
    restartClass(el,'is-egg-nudge');
    clearTimeout(el._eggTimer);el._eggTimer=setTimeout(()=>el?.classList?.remove('is-egg-nudge'),820);
   }else{
    if(eq.body==='pet_guitar'){
     playLivingSound('guitar');
     triggerStageFx('burst-notes',stageBurstArt('notes'));
    }else if(eq.body==='pet_camera'){
     playLivingSound('shutter');
     if(sceneEl)restartClass(sceneEl,'shutter-flash');
     triggerStageFx('burst-polaroid',`<div class="cottage-polaroid">${petPortrait(p,{small:true,staticPose:true})}<span>小屋留影 · ♡</span></div>`);
    }else if(eq.neck==='pet_raincoat'||eq.head==='pet_rainhat'){
     playLivingSound('rain');
     triggerStageFx('burst-droplets',stageBurstArt('droplets'));
    }else{
     playLivingSound('chime');
     triggerStageFx('burst-heart',stageBurstArt('heart'));
    }
    playHappyPetSprite(el);
   }

   const outfitLines=[];
   if(eq.body==='pet_guitar')outfitLines.push('它抱稳尤克里里，轻轻拨出几声和弦 ♪');
   if(eq.body==='pet_camera')outfitLines.push('快门轻响一声，它用胶片机拍下了一张小屋留影。');
   if(eq.neck==='pet_raincoat'||eq.head==='pet_rainhat'){
    outfitLines.push(p.cottageTheme==='rain'?'听着窗外的雨声，它抖了抖雨披，甩落几颗水珠。':'它抖了抖荷叶帽边，好像随时准备出门听雨。');
   }
   if(eq.companion==='pet_cat')outfitLines.push('身旁的小橘猫翻了个身，发出呼噜呼噜的声音。');
   if(eq.companion==='pet_firefly'||eq.companion==='heirloom_lotus_lantern')outfitLines.push('身旁的小提灯一明一暗，把脸颊映得柔柔的。');
   if(eq.head==='pet_helmet'||eq.companion==='pet_planet')outfitLines.push('环绕的小土星慢慢转了半圈，它在泡泡盔里朝你点点头。');

   const traitLines={
    'nuonuo-seal':'它捧稳小贝壳，满足地拍了拍圆肚皮。',
    'cloud-fox':'它蓬松的尾巴轻轻扫过你的手背。',
    'pocket-glider':'它把最饱满的一颗橡果往你手边推了推。',
    'moon-bunny':'它晃了晃长垂耳，空气里飘来一点桂花香。',
    'cottonpod-hermit':'它扶稳背上的棉桃小壳，举起圆螯打了个招呼。',
    'moss-dragon':'它把随身本抱在怀里，歪着嫩芽角听你说话。'
   };
   const lines=p.growth?.isEgg?['蛋壳轻轻摇了两下。','里面传来一声小小的叩叩。','掌心里暖起来了。']:[...outfitLines,'它眯起眼睛，往你掌心蹭了蹭。',traitLines[p.form]||'它打了个哈欠，又挪近了一点。','它朝旅行包看了一眼，又回头望望你。'];
   lastGreeting=(lastGreeting+1+Math.floor(Math.random()*Math.max(1,lines.length-1)))%lines.length;
   if(sceneEl)sceneEl.querySelector('[role="status"]').textContent=lines[lastGreeting];
   return true;
  }
  if(action==='pet-growth'){const stages=stagesFor(p.form);openDialog('成长足迹',`<ol class="pet-growth-list">${stages.map((x,i)=>`<li class="${i===p.growth.stage?'current':i<p.growth.stage?'done':'locked'}"><span class="growth-node">${i<p.growth.stage?'✓':i+1}</span><div class="growth-body"><strong>${i<=p.growth.stage?x.name:'未解锁阶段'}</strong><small>${i===p.growth.stage?'当前阶段':i<p.growth.stage?'已完成':x.xp.toLocaleString()+' 经验后可进阶'}</small></div><b class="growth-xp-tag">${x.xp?x.xp.toLocaleString()+' 经验':i===0?'初始':'破壳'}</b></li>`).join('')}</ol><p class="field-help">每位伙伴都有 6 段成长过程。经验达标后由你主动进阶，不花学习币、不清空衣橱。</p>`);return true;}
  if(action==='pet-evolve'){const g=p.growth;if(!g?.next)return true;openDialog(g.next.action,`<form id="pet-evolve-form" data-from="${g.stage}"><div class="growth-confirm">${petPortrait(p)}</div><h3>${g.next.name}</h3><p>${g.stage===2?'会暂时化作一颗灵蛋，3400 经验时破壳蜕变为灵阶伙伴。期间口粮仍可使用，换装和旅行等孵化后继续。':'准备好和小伙伴迎接新模样了吗？'}</p><p class="field-help">不扣学习币或经验，已有装扮会替你留好。</p>${actions(g.next.action)}</form>`);return true;}
  if(action==='pet-feed'){openDialog(p.growth?.isEgg?'给小伙伴添一点暖':'今天吃点什么',foodShelf(s,esc));return true;}
  if(action==='pet-dress'){wardrobe();return true;}
  if(action==='cottage-shelf'){shelfDialog();return true;}
  if(action==='pet-stock'){openDialog('补齐宠物小铺',`<form id="pet-stock-form"><p>加入 ${Object.values(PET_ITEMS).filter(i=>i.ready!==false&&i.shop!==false).length} 款口粮、多部位配饰与旅行行囊。已上架的同款保留原价和库存；曾移除的模板会恢复，稍后可以逐项调整。</p><p class="field-help">等级不够时，领奖人只看到神秘轮廓；另有 4 款地域风物点心与 7 款天然染料由宠物旅行专属带回。</p>${actions('补齐宠物用品')}</form>`);return true;}
  if(action==='pet-use'||action==='use-effect'&&s.cards.find(c=>c.id===el.dataset.id)?.effect.startsWith('pet_')){const card=s.cards.find(c=>c.id===el.dataset.id);if(!card)return false;const item=PET_ITEMS[card.effect],lock=petItemLock(p,card.effect),duplicate=item?.kind==='outfit'&&p.outfits.includes(card.effect);
   if(s.travel.away){openDialog('等小伙伴回家',`<p>小伙伴还在旅行。口粮和装扮已经替你收好，回来再一起挑。</p><button class="btn" data-page="growth">看看它走到哪了</button>`);return true;}
   if(lock){openDialog('一份还没揭晓的小礼物',`${silhouette(item?.kind)}<p>${esc(lock)}。这张卡会替你留好。</p>`);return true;}
   if(p.growth?.isEgg&&['outfit','gear'].includes(item?.kind)){openDialog('先和小伙伴见一面',`<p>小伙伴还在蛋里，孵化后就能换装和旅行啦。这张卡会替你留好。</p><button class="btn" data-page="growth">看看成长进度</button>`);return true;}
   if(item?.kind==='gear'){openDialog(esc(card.title),artwork(item.art)+'<p>出发时消耗这件行囊，回来获得 '+item.xp+' 经验。</p><button class="btn" data-action="travel-pack" data-card="'+esc(card.id)+'">准备旅行</button>');return true;}
   const previewEquipped=item?.kind==='outfit'?{...normalizeEquipped(p),[item.slot||'neck']:card.effect}:normalizeEquipped(p);
   const text=card.effect==='pet_companion'?(p.owned?'这次小伙伴会带回 60 经验。':'使用后会收到一颗云朵蛋，孵化后迎接伙伴，已有经验保留。'):duplicate?'已拥有这件装扮，使用会消耗此卡并穿戴到对应部位，不重复增加经验。':item?.kind==='food'?`吃掉这份${item.specialty||'口粮'}，增加 ${item.xp} 经验；也可以先留着，下次旅行再带。`:`解锁并穿戴到「${OUTFIT_SLOTS.find(([k])=>k===item.slot)?.[1]||'装扮'}」部位，增加 ${item.xp} 经验，以后免费混搭。`;
   openDialog(esc(card.title),`<form id="pet-use-form" data-id="${esc(card.id)}">${item?.kind==='outfit'?'<div class="wardrobe-preview">'+petPortrait({...p,equipped:previewEquipped,outfit:card.effect},{staticPose:true})+'<p>叠穿之后，是这个模样</p></div>':'<div class="pet-use-illustration">'+artwork(item?.art||'pet_companion')+'</div>'}<p>${text}</p><p class="field-help">只消耗这张卡，不再扣学习币。</p>${actions('确认使用')}</form>`);return true;
  }return false;
 }

 function readDressForm(form){
  const equipped={head:'',neck:'',body:'',companion:''};
  for(const [slot] of OUTFIT_SLOTS)equipped[slot]=form.elements['slot_'+slot]?.value||'';
  return {form:form.elements.form?.value,equipped,transforms:draftTransforms,slot_dyes:draftSlotDyes,cottage_theme:form.elements.cottage_theme?.value||'sunny'};
 }

 async function submit(form,data,key){
  if(form.id==='pet-evolve-form'){const before=getState().pet;const r=await mutation('pets/evolve',{from:Number(form.dataset.from)},'',key);if(before.growth?.isEgg&&!r.pet.growth?.isEgg)setTimeout(()=>playLivingSound('hatch'),840);else playLivingSound('chime');openDialog(r.note,petMoment(before,r.pet,{kind:'evolve',portrait:petPortrait})+'<p class="pet-result">'+r.pet.growth.name+' · '+r.pet.xp+' 经验</p><p class="field-help">成长已经记好，关闭窗口也不会丢失。</p><button class="btn full-width" data-page="growth">回到小伙伴身边</button>');return true;}
  if(form.id==='pet-stock-form'){await mutation('admin/templates',{templates:Object.entries(PET_ITEMS).filter(([,i])=>i.ready!==false&&i.shop!==false).map(([id])=>id)},'宠物小铺已补齐',key);return true;}
  if(form.id==='pet-dress-form'){const before=getState().pet,payload=form.elements.slot_head?readDressForm(form):data,r=await mutation('pets/dress',payload,'',key);const worn=Object.values(r.pet.equipped||{}).filter(Boolean).map(e=>resolveWearable(e)?.name).filter(Boolean);openDialog('装扮已换好',petMoment(before,r.pet,{kind:'dress',portrait:petPortrait})+'<p class="pet-result">'+esc(worn.length?worn.join(' ＋ '):'原样不佩戴')+'</p><p class="field-help">装扮、植物染色与位置微调已保存。</p><button class="btn full-width" data-page="growth">返回小屋</button>');return true;}
  if(form.id==='pet-shelf-form'){const chosen=[...form.querySelectorAll('input[name="shelf_place"]:checked')].map(i=>i.value).slice(0,3);await mutation('pets/shelf',{shelf:chosen},'窗台摆件已更新',key);return true;}
  if(form.id==='pet-use-form'){const before=getState().pet,effect=getState().cards.find(c=>c.id===form.dataset.id)?.effect,item=PET_ITEMS[effect];const r=await mutation('pets/use',{card_id:form.dataset.id},'',key);openDialog(r.note,petMoment(before,r.pet,{kind:item?.kind==='food'?'feed':item?.kind==='outfit'?'dress':'welcome',effect,portrait:petPortrait})+careOutcome(before,r.pet,r.petXp,esc,petPortrait)+(item?.kind==='food'?'<button class="btn full-width" data-action="pet-feed">再看看口粮篮</button>':'')+'<button class="btn secondary full-width mt" data-page="growth">回到小伙伴身边</button>');return true;}
  return false;
 }

 function change(form){
  if(form.id==='pet-shelf-form'){
   const boxes=[...form.querySelectorAll('input[name="shelf_place"]')];
   const checked=boxes.filter(b=>b.checked);
   if(checked.length>3){
    const active=typeof document!=='undefined'?document.activeElement:null;
    if(active&&active.name==='shelf_place'&&active.checked)active.checked=false;
    else checked[checked.length-1].checked=false;
   }
   const count=boxes.filter(b=>b.checked).length;
   const counter=form.querySelector('#pet-shelf-counter');
   if(counter)counter.textContent=`已选 ${count} / 3`;
   return;
  }
  if(form.id!=='pet-dress-form')return;
  const p=getState().pet,payload=readDressForm(form);
  const activeEl=typeof document!=='undefined'?document.activeElement:null;
  if(activeEl?.name?.startsWith('slot_')){
   const changedSlot=activeEl.name.slice(5);
   if(payload.equipped[changedSlot])activeTuneSlot=changedSlot;
  }
  form.querySelector('#pet-wardrobe-preview').innerHTML=wardrobePreview(p,payload.form,payload.equipped,draftTransforms,draftSlotDyes);
  const tunerBox=form.querySelector('#pet-outfit-tuner');
  if(tunerBox)tunerBox.innerHTML=renderTunerControls(p,payload.equipped);
 }
 return {panel,click,submit,change};
}
