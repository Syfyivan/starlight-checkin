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

// Pixel-measured anchors calibrated to all 24 unified upright storybook watercolor sprites (512x512 canvas).
export const FIT={
 'nuonuo-seal':{
  young:{earClear:false,pawMask:false,earMask:false,prop:false,top:[251,98],head:[251,108,162,-2],ears:[251,114,174,0],face:[249,191,202,0],neck:[252,271,222,0],bow:[312,142,80,14],pin:[192,298,78,-8],chest:[251,332,98,-2],satchel:[320,344,108,4],ground:[68,392,130,0],float:[64,178,126,0],cape:[251,314,358,0]},
  winged:{earClear:false,pawMask:true,earMask:false,prop:true,top:[251,98],head:[251,108,162,-2],ears:[251,114,174,0],face:[249,192,202,0],neck:[252,271,222,0],bow:[312,142,80,14],pin:[188,296,78,-8],chest:[180,336,96,-8],satchel:[322,344,108,4],ground:[68,392,130,0],float:[64,178,126,0],cape:[251,314,362,0]},
  moon:{earClear:false,pawMask:false,earMask:false,prop:false,top:[251,98],head:[251,108,162,-2],ears:[251,114,174,0],face:[250,191,200,0],neck:[252,271,222,0],bow:[312,142,80,14],pin:[192,298,78,-8],chest:[251,332,98,-2],satchel:[320,344,108,4],ground:[68,392,130,0],float:[64,178,126,0],cape:[251,314,362,0]},
  star:{earClear:false,pawMask:true,earMask:false,prop:true,top:[247,98],head:[247,108,162,-2],ears:[247,114,174,0],face:[246,191,198,0],neck:[248,272,220,0],bow:[308,142,80,14],pin:[186,298,78,-8],chest:[178,336,96,-8],satchel:[320,344,108,4],ground:[68,392,130,0],float:[64,178,126,0],cape:[247,314,364,0]}
 },
 'cloud-fox':{
  young:{earClear:true,pawMask:false,earMask:true,prop:false,top:[203,122],head:[203,131,162,-2],ears:[205,140,152,-2],face:[206,231,198,0],neck:[203,288,170,0],bow:[264,158,78,14],pin:[156,314,76,-8],chest:[203,344,96,-3],satchel:[272,352,106,4],ground:[66,394,130,0],float:[60,180,126,0],cape:[208,326,356,0]},
  winged:{earClear:true,pawMask:true,earMask:true,prop:true,top:[208,130],head:[208,136,158,-2],ears:[209,144,148,-2],face:[211,228,184,0],neck:[207,283,162,0],bow:[266,158,78,14],pin:[154,306,74,-8],chest:[148,340,94,-10],satchel:[272,350,106,4],ground:[66,390,130,0],float:[60,180,126,0],cape:[212,322,356,0]},
  moon:{earClear:true,pawMask:false,earMask:true,prop:false,top:[203,122],head:[203,131,162,-2],ears:[205,140,152,-2],face:[206,230,196,0],neck:[203,288,170,0],bow:[264,158,78,14],pin:[156,314,76,-8],chest:[203,344,96,-3],satchel:[272,352,106,4],ground:[66,394,130,0],float:[60,180,126,0],cape:[208,326,358,0]},
  star:{earClear:true,pawMask:true,earMask:true,prop:true,top:[202,122],head:[202,131,162,-2],ears:[204,140,152,-2],face:[204,231,196,0],neck:[202,287,168,0],bow:[264,158,78,14],pin:[154,312,76,-8],chest:[148,342,94,-10],satchel:[274,352,106,4],ground:[66,394,130,0],float:[60,180,126,0],cape:[208,324,360,0]}
 },
 'pocket-glider':{
  young:{earClear:false,pawMask:true,earMask:true,prop:true,top:[213,95],head:[213,106,164,-2],ears:[215,112,168,0],face:[218,206,222,0],neck:[213,273,196,0],bow:[284,138,82,14],pin:[150,298,76,-8],chest:[144,336,96,-8],satchel:[294,348,108,4],ground:[66,392,130,0],float:[58,180,124,0],cape:[216,316,368,0]},
  winged:{earClear:false,pawMask:true,earMask:true,prop:true,top:[213,96],head:[213,107,162,-2],ears:[215,113,166,0],face:[221,200,212,0],neck:[213,270,194,0],bow:[284,136,82,14],pin:[148,296,76,-8],chest:[142,334,96,-8],satchel:[292,346,108,4],ground:[66,390,130,0],float:[58,180,124,0],cape:[216,314,368,0]},
  moon:{earClear:false,pawMask:true,earMask:true,prop:true,top:[213,96],head:[213,107,162,-2],ears:[215,113,166,0],face:[221,200,222,0],neck:[213,270,194,0],bow:[284,136,82,14],pin:[148,296,76,-8],chest:[142,334,96,-8],satchel:[292,346,108,4],ground:[66,390,130,0],float:[58,180,124,0],cape:[216,314,368,0]},
  star:{earClear:false,pawMask:true,earMask:true,prop:true,top:[197,96],head:[198,107,162,-2],ears:[200,113,166,0],face:[204,200,216,0],neck:[197,270,194,0],bow:[272,136,82,14],pin:[140,296,76,-8],chest:[136,334,96,-8],satchel:[284,346,108,4],ground:[64,390,130,0],float:[56,180,124,0],cape:[204,314,372,0]}
 },
 'moon-bunny':{
  young:{earClear:false,pawMask:true,earMask:false,prop:false,top:[253,82],head:[253,94,164,-2],ears:[253,104,176,0],face:[253,195,224,0],neck:[253,270,210,0],bow:[316,130,82,14],pin:[194,304,78,-8],chest:[253,334,98,-2],satchel:[316,348,108,4],ground:[68,392,130,0],float:[56,174,124,0],cape:[253,314,368,0]},
  winged:{earClear:false,pawMask:true,earMask:false,prop:true,top:[255,88],head:[255,99,158,-2],ears:[255,108,172,0],face:[253,192,216,0],neck:[255,265,208,0],bow:[316,132,82,14],pin:[196,300,78,-8],chest:[184,336,96,-8],satchel:[316,348,108,4],ground:[68,390,130,0],float:[56,174,124,0],cape:[255,312,364,0]},
  moon:{earClear:false,pawMask:true,earMask:false,prop:false,top:[254,83],head:[254,95,166,-2],ears:[254,104,178,0],face:[254,189,224,0],neck:[254,268,212,0],bow:[318,130,82,14],pin:[194,304,78,-8],chest:[254,334,98,-2],satchel:[318,348,108,4],ground:[68,392,130,0],float:[56,174,124,0],cape:[254,314,370,0]},
  star:{earClear:false,pawMask:true,earMask:false,prop:true,top:[254,88],head:[254,99,160,-2],ears:[254,108,174,0],face:[254,188,228,0],neck:[254,265,210,0],bow:[316,132,82,14],pin:[196,300,78,-8],chest:[184,336,96,-8],satchel:[316,348,108,4],ground:[68,390,130,0],float:[56,174,124,0],cape:[254,312,368,0]}
 },
 'cottonpod-hermit':{
  young:{earClear:false,pawMask:true,earMask:false,prop:false,top:[229,98],head:[229,110,164,-2],ears:[229,116,178,0],face:[228,212,206,0],neck:[229,276,208,0],bow:[298,144,82,14],pin:[172,292,76,-8],chest:[229,336,96,-2],satchel:[306,350,106,4],ground:[64,394,128,0],float:[60,178,126,0],cape:[242,318,382,0]},
  winged:{earClear:false,pawMask:true,earMask:false,prop:true,top:[233,98],head:[233,110,162,-2],ears:[233,116,176,0],face:[233,210,208,0],neck:[233,276,206,0],bow:[300,144,82,14],pin:[172,292,76,-8],chest:[166,338,94,-8],satchel:[308,350,106,4],ground:[64,394,128,0],float:[60,178,126,0],cape:[244,318,382,0]},
  moon:{earClear:false,pawMask:true,earMask:false,prop:false,top:[229,98],head:[229,110,164,-2],ears:[229,116,178,0],face:[228,211,204,0],neck:[229,276,208,0],bow:[298,144,82,14],pin:[172,292,76,-8],chest:[229,336,96,-2],satchel:[306,350,106,4],ground:[64,394,128,0],float:[60,178,126,0],cape:[242,318,386,0]},
  star:{earClear:false,pawMask:true,earMask:false,prop:true,top:[233,98],head:[233,110,162,-2],ears:[233,116,176,0],face:[233,210,202,0],neck:[233,276,206,0],bow:[300,144,82,14],pin:[172,292,76,-8],chest:[166,338,94,-8],satchel:[308,350,106,4],ground:[64,394,128,0],float:[60,178,126,0],cape:[244,318,386,0]}
 },
 'moss-dragon':{
  young:{earClear:true,pawMask:false,earMask:true,prop:false,top:[231,96],head:[231,106,154,0],ears:[231,112,156,0],face:[232,201,218,0],neck:[231,266,194,0],bow:[292,134,80,14],pin:[180,300,76,-8],chest:[228,332,96,-4],satchel:[298,346,106,4],ground:[66,390,130,0],float:[62,178,126,0],cape:[236,312,360,0]},
  winged:{earClear:true,pawMask:true,earMask:true,prop:true,top:[255,96],head:[255,106,156,0],ears:[255,112,158,0],face:[253,202,222,0],neck:[255,271,196,0],bow:[312,134,80,14],pin:[200,298,74,-8],chest:[180,340,94,-8],satchel:[318,348,106,4],ground:[66,390,130,0],float:[62,178,126,0],cape:[255,314,368,0]},
  moon:{earClear:true,pawMask:false,earMask:true,prop:false,top:[248,96],head:[248,106,156,0],ears:[248,112,158,0],face:[246,199,218,0],neck:[248,269,198,0],bow:[306,134,80,14],pin:[194,302,76,-8],chest:[242,334,96,-4],satchel:[312,348,106,4],ground:[66,390,130,0],float:[62,178,126,0],cape:[249,314,368,0]},
  star:{earClear:true,pawMask:true,earMask:true,prop:true,top:[254,96],head:[254,106,156,0],ears:[254,112,158,0],face:[253,200,216,0],neck:[254,270,196,0],bow:[312,134,80,14],pin:[202,298,74,-8],chest:[182,340,94,-8],satchel:[318,348,106,4],ground:[66,390,130,0],float:[62,178,126,0],cape:[255,314,370,0]}
 }
};

function motionClassFor(artKey,staticPose){
 if(staticPose)return '';
 if(['balloon','firefly','lotus_lantern','hummingbird'].includes(artKey))return 'outfit-fx-float';
 if(artKey==='planet')return 'outfit-fx-orbit';
 if(['wings','ribbon','celestial_shawl','aurora_cloak'].includes(artKey))return 'outfit-fx-flutter';
 if(['cat','clover','ducky','snowman','tea_stove'].includes(artKey))return 'outfit-fx-cozy';
 if(['sprout','flower'].includes(artKey))return 'outfit-fx-sway';
 return '';
}

function growthControls(p,canAct){
 if(!p.owned||!p.growth)return '';
 const g=p.growth;
 return `<div class="pet-growth-status"><span>${g.name}${p.trait?' · '+p.trait:''}</span><button class="text-btn" data-action="pet-growth">成长足迹 →</button></div>${g.next?`<div class="pet-next-growth"><span>${g.next.eligible?'新的成长，准备好啦':'再积攒 '+g.next.remaining+' 经验，迎接下一阶段'}</span><button class="btn secondary sm" data-action="pet-evolve" ${canAct&&g.next.eligible?'':'disabled'}>${g.next.action}</button></div>`:''}`;
}

function resolveAnchor(form,fit,item){
 const a=item.art;
 // 1. Symmetrical back underlays (wings, celestial shawl, aurora cloak, starry cape)
 if(item.layer==='under'){
  const base=fit.cape||[251,314,362,0];
  if(a==='wings')return {anchor:[fit.neck[0],fit.neck[1]-8,Math.round(base[2]*1.16),0],artKey:'wings'};
  if(a==='ribbon'||a==='celestial_shawl')return {anchor:[fit.neck[0],fit.neck[1]+6,Math.round(base[2]*1.04),0],artKey:a};
  return {anchor:base,artKey:a};
 }
 // 2. Calibrated headwear adaptation
 if(a==='sprout'){
  const top=fit.top||[fit.head[0],fit.head[1]-12];
  const sc=Math.round(fit.head[2]*0.68);
  return {anchor:[top[0],Math.round(top[1]-sc*0.24),sc,fit.head[3]||0],artKey:'sprout'};
 }
 if(a==='ears')return {anchor:fit.ears||[fit.head[0],fit.head[1]+14,Math.round(fit.head[2]*1.18),fit.head[3]||0],artKey:'ears'};
 if(a==='flower')return {anchor:[Math.round(fit.head[0]-fit.head[2]*0.34),fit.head[1]+16,Math.round(fit.head[2]*0.66),-14],artKey:'flower'};
 if(a==='beret')return {anchor:[fit.head[0]+5,fit.head[1]+14,Math.round(fit.head[2]*1.15),-6],artKey:'beret'};
 if(a==='rainhat')return {anchor:[fit.head[0],fit.head[1]+10,Math.round(fit.head[2]*1.22),fit.head[3]||0],artKey:'rainhat'};
 if(a==='knit')return {anchor:[fit.head[0],fit.head[1]+9,Math.round(fit.head[2]*1.12),fit.head[3]||0],artKey:'knit'};
 if(a==='scholar')return {anchor:[fit.head[0],fit.head[1]+8,Math.round(fit.head[2]*1.12),fit.head[3]||0],artKey:'scholar'};
 if(a==='straw')return {anchor:[fit.head[0],fit.head[1]+6,Math.round(fit.head[2]*1.22),fit.head[3]||0],artKey:'straw'};
 if(a==='witch')return {anchor:[fit.head[0],fit.head[1]+4,Math.round(fit.head[2]*1.18),fit.head[3]||0],artKey:'witch'};
 if(a==='crown'||a==='sun_diadem')return {anchor:[fit.head[0],fit.head[1]+3,Math.round(fit.head[2]*0.94),fit.head[3]||0],artKey:a};
 if(a==='conductor_cap')return {anchor:[fit.head[0],fit.head[1]+4,Math.round(fit.head[2]*1.06),fit.head[3]||0],artKey:'conductor_cap'};
 if(a==='helmet'){
  const hSc=form==='nuonuo-seal'?316:form==='moss-dragon'?334:form==='moon-bunny'?346:338;
  const hCx=form==='pocket-glider'?fit.neck[0]+3:form==='cloud-fox'?fit.neck[0]+5:fit.face[0];
  return {anchor:[hCx,Math.round(fit.neck[1]+3-hSc*0.32),hSc,0],artKey:'helmet'};
 }
 // 3. Unbroken contoured neckwear tucked snugly under chin mask & behind held props
 if(a==='bow')return {anchor:fit.prop?fit.bow:[fit.neck[0],fit.neck[1]-2,82,0],artKey:'bow'};
 if(a==='scarf')return {anchor:fit.neck,artKey:'scarf'};
 if(a==='raincoat'||a==='andean_poncho')return {anchor:[fit.neck[0],fit.neck[1]+6,Math.round(fit.neck[2]*1.04),fit.neck[3]||0],artKey:a};
 if(a==='shell_lei')return {anchor:[fit.neck[0],fit.neck[1]+2,Math.round(fit.neck[2]*0.96),fit.neck[3]||0],artKey:'shell_lei'};
 if(a==='collar')return {anchor:[fit.neck[0],fit.neck[1],Math.round(fit.neck[2]*0.96),fit.neck[3]||0],artKey:'collar'};
 if(a==='sailor')return {anchor:[fit.neck[0],fit.neck[1]+4,Math.round(fit.neck[2]*1.0),fit.neck[3]||0],artKey:'sailor'};
 if(a==='pearls')return {anchor:[fit.neck[0],fit.neck[1]+1,Math.round(fit.neck[2]*0.96),fit.neck[3]||0],artKey:'pearls'};
 // 4. Body & companion adaptation
 if(a==='balloon')return {anchor:[fit.float[0]-4,fit.float[1]-12,Math.round(fit.float[2]*1.06),-4],artKey:'balloon'};
 if(a==='guitar')return {anchor:[fit.chest[0]+(fit.prop?-14:8),fit.chest[1]+4,Math.round(fit.chest[2]*1.28),fit.prop?-10:-2],artKey:'guitar'};
 if(a==='camera')return {anchor:[fit.chest[0]+(fit.prop?-12:0),fit.chest[1]+4,106,fit.prop?-6:0],artKey:'camera'};
 if(a==='folding_fan'||a==='astrolabe')return {anchor:fit.prop?[fit.chest[0]-12,fit.chest[1]+6,104,-10]:[fit.chest[0],fit.chest[1]+2,108,0],artKey:a};
 const key=item.anchor||item.art||item.slot;
 return {anchor:fit[key]||fit[item.slot]||fit.chest,artKey:a};
}

function renderAccessory(form,stage,fit,effect,userT,dye='original',staticPose=false){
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
 const opts={dye:dye||'original',earClearance:!!fit.earClear};
 // True 3D elliptical orbit for Saturn: front pass in companion plane, rear pass in underlay plane!
 if(artKey==='planet'&&!staticPose){
  const ocx=Math.round(((fit.neck?.[0]||251)+dx)*10)/10;
  const ocy=Math.round(((fit.neck?.[1]||268)+36+dy)*10)/10;
  const oScale=Math.round(0.84*mult*1000)/1000;
  const frontPlanet=`<g data-outfit-slot="companion" transform="translate(${ocx} ${ocy}) scale(${oScale})"><g class="outfit-fx-orbit-front"><g transform="translate(-50 -50)">${ornament('planet',opts)}</g></g></g>`;
  const backPlanet=`<g data-outfit-back="companion" transform="translate(${ocx} ${ocy}) scale(${oScale})"><g class="outfit-fx-orbit-back"><g transform="translate(-50 -50)">${ornament('planet',opts)}</g></g></g>`;
  return {slot,plane:'companion',backSvg:backPlanet,svg:frontPlanet};
 }
 const backArt=item.layer!=='under'?ornament(artKey,{...opts,part:'back'}):'';
 const backSvg=backArt?`<g data-outfit-back="${slot}" transform="translate(${cx} ${cy})${rotPart} scale(${scale}) translate(-50 -50)">${backArt}</g>`:'';
 const claspArt=item.layer==='under'?ornament(artKey,{...opts,part:'clasp'}):'';
 const nk=fit.neck||[251,271,200,0];
 const claspScale=Math.round((nk[2]/100)*mult*1000)/1000;
 const claspSvg=claspArt?`<g data-outfit-clasp="${slot}" transform="translate(${Math.round((nk[0]+dx)*10)/10} ${Math.round((nk[1]+dy)*10)/10}) scale(${claspScale}) translate(-50 -50)">${claspArt}</g>`:'';
 const mainInner=ornament(artKey,opts);
 const mainSvg=`<g data-outfit-slot="${slot}" transform="translate(${cx} ${cy})${rotPart} scale(${scale}) translate(-50 -50)">${fxCls?`<g class="${fxCls}">${mainInner}</g>`:mainInner}</g>`;
 const plane=item.layer==='under'?'under':slot==='neck'?'garment':slot==='companion'?'companion':'fore';
 return {slot,plane,backSvg,claspSvg,svg:mainSvg};
}

export function petPortrait(p,{form=p.form,small=false,locked=false,staticPose=false,liveIdle=false}={}){
 if(locked||!p?.owned)return '<div class="pet-portrait pet-hidden '+(small?'pet-small':'')+'">'+silhouette('pet')+'</div>';
 const safe=Object.hasOwn(FIT,form)?form:'nuonuo-seal';
 if(p.growth?.isEgg)return '<div class="pet-portrait '+(small?'pet-small':'')+'">'+eggPortrait(p.growth.stage===3,safe)+'</div>';
 const rawStage=p.growth&&form===p.form?p.growth.visual:(p.stage||'young');
 const stage=['young','winged','moon','star'].includes(rawStage)?rawStage:'young';
 const fit=FIT[safe][stage]||FIT['nuonuo-seal'].young;
 const eq=normalizeEquipped({...p,level:p.level??10});
 const transforms=p.transforms&&typeof p.transforms==='object'?p.transforms:{};
 const slotDyes=p.slotDyes&&typeof p.slotDyes==='object'?p.slotDyes:{};
 const parts=OUTFIT_SLOTS.map(([slot])=>eq[slot]?renderAccessory(safe,stage,fit,eq[slot],transforms[slot],slotDyes[slot],small||staticPose):null).filter(Boolean);
 const under=[...parts.filter(x=>x.plane==='under').map(x=>x.svg),...parts.map(x=>x.backSvg).filter(Boolean)].join('');
 const garment=[...parts.filter(x=>x.plane==='garment').map(x=>x.svg),...parts.map(x=>x.claspSvg).filter(Boolean)].join('');
 const fore=parts.filter(x=>x.plane==='fore').map(x=>x.svg).join('');
 const comp=parts.filter(x=>x.plane==='companion').map(x=>x.svg).join('');
 const underSvg=under?`<svg class="fitted-outfit fitted-underlay" viewBox="0 0 512 512" aria-hidden="true">${under}</svg>`:'';
 const garmentSvg=garment?`<svg class="fitted-outfit fitted-garment" viewBox="0 0 512 512" aria-hidden="true">${garment}</svg>`:'';
 const pawMaskImg=garment&&fit.pawMask?`<img class="pet-fg-mask pet-fg-paws" src="pets/${safe}/${stage}-paws.png" alt="" width="512" height="512" aria-hidden="true">`:'';
 const foreSvg=fore?`<svg class="fitted-outfit fitted-fore" viewBox="0 0 512 512" aria-hidden="true">${fore}</svg>`:'';
 const earMaskImg=eq.head&&!['pet_helmet','pet_ears','pet_sprout','pet_flower'].includes(eq.head)&&fit.earMask?`<img class="pet-fg-mask pet-fg-ears" src="pets/${safe}/${stage}-ears.png" alt="" width="512" height="512" aria-hidden="true">`:'';
 const compSvg=comp?`<svg class="fitted-outfit fitted-companion" viewBox="0 0 512 512" aria-hidden="true">${comp}</svg>`:'';
 const cheekGlow=(!small&&!staticPose&&(eq.companion==='pet_firefly'||eq.companion==='heirloom_lotus_lantern'))?'<span class="pet-cheek-glow" aria-hidden="true"></span>':'';
 const catPurr=(!small&&!staticPose&&eq.companion==='pet_cat')?'<span class="pet-cat-purr" aria-hidden="true"><i>z</i><i>Z</i><i>♡</i></span>':'';
 const imgFile=liveIdle?`${stage}-idle-animated.png`:`${stage}.png`;
 const liveAttrs=liveIdle?` class="pet-base-img" data-idle-src="pets/${safe}/${stage}-idle-animated.png" data-happy-src="pets/${safe}/${stage}-happy-animated.png"`:'';
 return `<div class="pet-portrait ${small?'pet-small':''}"><div class="pet-assembly">${underSvg}<img${liveAttrs} src="pets/${safe}/${imgFile}" alt="成长小伙伴${parts.length?'，已穿戴配饰':''}" width="512" height="512" loading="lazy">${cheekGlow}${garmentSvg}${pawMaskImg}${foreSvg}${earMaskImg}${compSvg}${catPurr}</div></div>`;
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
 const setHtml=sets.length?`<div class="wardrobe-sets">${sets.map(s=>`<span class="set-pill">${s.badge} · ${s.bonus}</span>`).join('')}</div>`:'';
 return petPortrait({...p,form:validForm,equipped,transforms,slotDyes,outfit:Object.values(equipped).find(Boolean)||''},{staticPose:false})+`<div><span class="pet-eyebrow">森系裁缝台 · 水彩层叠试衣镜（支持按住直接拖动配饰）</span><strong>${names.length?names.join(' ＋ '):'原来的可爱'}</strong><small>${names.length?'已按统一绘本体型校准接触阴影与前后遮挡；可切换旅途天然植物染或微调角度。':'头饰、颈饰、随身与小伴可自由叠穿，旅行满章还能解锁传世礼装。'}</small>${setHtml}</div>`;
}

function cottageWindowScene(theme='sunny'){
 if(['kyoto_maple','silk_moon','alpine_train','aurora_fjord'].includes(theme)){
  return `<img class="cottage-window-view" src="pets/window-${theme}.webp" alt="" width="560" height="410" aria-hidden="true"><img class="cottage-window-fg" src="pets/window-cottage-fg.webp" alt="" width="1160" height="773" aria-hidden="true">`;
 }
 return '';
}

function cottageAtmosphere(theme='sunny'){
 const view=cottageWindowScene(theme);
 if(theme==='blossom'||theme==='kyoto_maple')return view+'<div class="cottage-fx cottage-fx-blossom" aria-hidden="true"><span></span><span></span><span></span></div>';
 if(theme==='rain')return view+'<div class="cottage-fx cottage-fx-rain" aria-hidden="true"></div>';
 if(theme==='starlight'||theme==='silk_moon'||theme==='aurora_fjord')return view+'<div class="cottage-fx cottage-fx-starlight" aria-hidden="true"><span>✦</span><span>✧</span><span>✦</span></div>';
 return view;
}

function shelfDisplay(shelf=[],esc){
 if(!shelf?.length)return '';
 return `<div class="cottage-shelf-items">${shelf.slice(0,3).map((place,i)=>{
  const name=KEEPSAKES[place]?.items[KEEPSAKES[place].answer]||'旅行纪念物';
  return `<button type="button" class="cottage-souvenir pos-${i}" data-action="souvenir-play" data-place="${esc(place)}" data-name="${esc(name)}" title="点按把玩：${esc(name)}" aria-label="把玩窗台纪念物：${esc(name)}">${keepsakeIcon(place,{bare:true})}<i class="curio-particles" aria-hidden="true"><span>❄</span><span>✦</span><span>♪</span></i></button>`;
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
function playHappyPetSprite(el){
 if(typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const baseImg=el?.querySelector?.('img.pet-base-img');
 if(!baseImg||!baseImg.dataset.happySrc)return;
 const happyUrl=baseImg.dataset.happySrc,idleUrl=baseImg.dataset.idleSrc||baseImg.getAttribute('src');
 Promise.all([cacheSpriteDataUrl(happyUrl),cacheSpriteDataUrl(idleUrl)]).then(([happyData,idleData])=>{
  if(!baseImg.isConnected)return;
  clearTimeout(baseImg._happyTimer);
  baseImg.src=happyData;
  baseImg._happyTimer=setTimeout(()=>{if(baseImg.isConnected)baseImg.src=idleData;},1320);
 });
}
if(typeof document!=='undefined'){
 const warmPetHover=e=>{
  const img=e.target?.closest?.('.cottage-pet')?.querySelector?.('img.pet-base-img');
  if(img?.dataset.happySrc){cacheSpriteDataUrl(img.dataset.happySrc);cacheSpriteDataUrl(img.dataset.idleSrc);}
 };
 document.addEventListener('pointerover',warmPetHover,{passive:true});
 document.addEventListener('touchstart',warmPetHover,{passive:true});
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
  const notes=kind==='guitar'?[392,493.88,587.33,783.99]:kind==='shutter'?[1200,820]:kind==='rain'?[659.25,783.99,987.77]:kind==='musicbox'?[523.25,659.25,783.99,1046.5,783.99]:kind==='bottle'?[440,554.37,659.25]:kind==='snowglobe'?[783.99,987.77,1174.66,1567.98]:[523.25,659.25,783.99];
  notes.forEach((freq,i)=>{
   const osc=ctx.createOscillator(),gain=ctx.createGain();
   osc.type=kind==='guitar'?'triangle':kind==='shutter'?'square':'sine';
   osc.frequency.setValueAtTime(freq,t0+i*(kind==='shutter'?0.04:0.075));
   gain.gain.setValueAtTime(0.001,t0+i*0.07);
   gain.gain.exponentialRampToValueAtTime(kind==='shutter'?0.03:0.055,t0+i*0.07+0.015);
   gain.gain.exponentialRampToValueAtTime(0.0001,t0+i*0.07+(kind==='guitar'?0.38:0.22));
   osc.connect(gain);gain.connect(ctx.destination);
   osc.start(t0+i*0.07);osc.stop(t0+i*0.07+0.42);
  });
 }catch{}
}

export function petUI({getState,esc,canAct,openDialog,actions,mutation}){
 let draftTransforms={},draftSlotDyes={},activeTuneSlot='head',activeDrawer='all',dragState=null;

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
  const caption=away?'背着小行囊远行探索中…':p.owned?(act?greetHint:esc(form.name)+' 在家'):'小伙伴还没入住';
  const sets=p.activeSets||[];
  const foundCount=(s.travel.album||[]).filter(a=>a.keepsakeFound).length;
  const dyeCount=(p.dyes||['original']).length-1;
  const heirloomCount=(p.heirlooms||[]).length;
  const shortcuts=p.owned?`<button class="btn sm" data-action="pet-feed" ${act&&!away&&s.balance>=0?'':'disabled'}>${egg?'给蛋添暖':'喂一口'}</button>
  <button class="btn secondary sm" data-action="pet-dress" ${act&&!away&&!egg?'':'disabled'}>森系裁缝台</button>
  ${!away&&!egg&&act?'<button class="btn secondary sm" data-action="travel-pack">准备行囊</button>':'<button class="btn secondary sm" data-action="pet-section" data-section="travel">查看旅程</button>'}
  ${act?`<button class="btn secondary sm" data-action="cottage-shelf">窗台珍玩${p.shelf?.length?' · '+p.shelf.length:''}</button>`:'<button class="text-btn" data-action="pet-shop">宠物小铺 ↗</button>'}`:
  (adoption&&act?`<button class="btn" data-action="pet-use" data-id="${esc(adoption.id)}">迎接云朵蛋</button>`:'<button class="btn" data-page="lucky">去奖池遇见它</button>');
  return `<section class="panel pet-home cottage-home"><header class="pet-heading"><div><h2>${p.owned?(egg?esc(p.growth.name):esc(form.name)):'窗边的小屋'}</h2>${p.owned&&sets.length?`<div class="active-set-strip">${sets.map(st=>`<span class="set-pill">${esc(st.badge)}</span>`).join('')}</div>`:''}</div><span class="pet-level">${p.owned?'Lv.'+p.level:'等待入住'}</span></header>
  <div class="pet-main"><div class="cottage-scene theme-${esc(p.cottageTheme||'sunny')}">${cottageAtmosphere(p.cottageTheme)}${shelfDisplay(p.shelf,esc)}${scene}<span class="cottage-caption" role="status" aria-live="polite">${caption}</span></div>
  <div class="pet-progress"><div class="pet-buttons">${shortcuts}</div>
  ${p.owned&&act?`<div class="pet-sub-links"><button class="text-btn" data-action="pet-shop">去宠物小铺 ↗</button><small>${foundCount?`珍玩 ${foundCount} 件`:'旅行可带回珍玩'}${dyeCount?` · 旅途植物染 ${dyeCount} 色`:''}${heirloomCount?` · 传世礼装 ${heirloomCount} 件`:''}</small></div>`:''}
  ${p.owned?'':'<p>'+(adoption?'小伙伴的入住卡已在储物篮里。':'抽到「小伙伴敲敲门」，就能带一颗云朵蛋回家。')+'</p>'}
  ${away?'<p class="cottage-letter">预计 '+new Date(s.travel.trip.returnAt).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false})+' 回家</p>':''}
  ${mail?`<button class="cottage-letter" data-action="trip-letter" data-id="${esc(mail)}">${s.travel.pendingGifts?.length?'拆一封有礼物的信':'看看旅行来信'} ↗</button>`:''}
  <strong>${p.xp.toLocaleString()} <small>累计经验</small></strong><progress class="progress" max="${p.nextXp?p.nextXp-p.levelStart:1}" value="${p.nextXp?p.xp-p.levelStart:1}" aria-label="宠物等级进度"></progress><small>${p.nextXp?'还差 '+(p.nextXp-p.xp)+' 经验升到 Lv.'+(p.level+1):'经验持续积攒中'}</small>${growthControls(p,act&&!away)}</div></div>${supplies.length?`<details class="pet-supplies"><summary>小伙伴的储物篮 · ${supplies.length} 件</summary>${supplies.slice(0,6).map(c=>{const item=PET_ITEMS[c.effect],locked=petItemLock(p,c.effect);return `<div class="record-row"><span class="supply-thumb">${locked?silhouette(item?.kind):artwork(item?.art||'pet_companion')}</span><div class="record-main"><strong>${locked?'神秘小礼物':esc(c.title)}</strong><small>${locked||petEffectLabel(c.effect)}</small></div><button class="btn secondary sm" data-action="pet-use" data-id="${c.id}" ${!canAct()||away||locked||Date.parse(c.available)>Date.now()||s.balance<0?'disabled':''}>${item?.kind==='gear'?'装进背包':'使用'}</button></div>`;}).join('')}${supplies.length>6?'<button class="text-btn" data-page="cards">查看全部 →</button>':''}</details>`:''}<details class="pet-rules"><summary>统一绘本成长、植物染裁缝台与传世礼装规则</summary><p>6 位绘本风伙伴采用统一水彩手绘比例与 6 段成长线，达标后主动进阶，不扣币、不清空衣橱。</p><p>森系裁缝台支持 4 槽位自由叠穿、拖动微调、4 套穿搭手账存档，以及由旅行带回的 7 款地域天然矿物/植物染料；集齐任一主题集章路线还可加冕专属传世礼装与真景木窗。</p></details></section>`;
 }

 function renderLookbookBar(p){
  const presets=p.presets||[];
  return `<div class="lookbook-bar"><div class="lookbook-head"><strong>📖 穿搭手账册（${presets.length}/4）</strong><div class="lookbook-save-group"><input type="text" id="preset-name-input" maxlength="14" placeholder="给当前穿搭起个名字"><button type="button" class="btn secondary sm" data-action="preset-save">存入穿搭册</button></div></div>${presets.length?`<div class="lookbook-chips">${presets.map(pr=>`<span class="lookbook-pill"><button type="button" class="text-btn" data-action="preset-apply" data-id="${esc(pr.id)}">✨ ${esc(pr.name)}</button><button type="button" class="preset-del" data-action="preset-delete" data-id="${esc(pr.id)}" aria-label="删除穿搭 ${esc(pr.name)}">×</button></span>`).join('')}</div>`:'<small class="tuner-hint">搭出满意的造型后，可保存最多 4 套常用穿搭一键换装。</small>'}</div>`;
 }

 function renderTunerControls(p,eq){
  const wornSlots=OUTFIT_SLOTS.filter(([slot])=>!!eq[slot]);
  if(!wornSlots.length)return '<div class="outfit-tuner empty-tuner"><small>💡 勾选任意一件装扮后，即可在这里切换旅途植物染色，或微调大小、角度与位置。</small></div>';
  if(!eq[activeTuneSlot])activeTuneSlot=wornSlots[0][0];
  const cur=draftTransforms[activeTuneSlot]||{dx:0,dy:0,scale:1,rot:0};
  const curDye=draftSlotDyes[activeTuneSlot]||'original';
  const unlockedDyes=new Set(p.dyes||['original']);
  const itemName=resolveWearable(eq[activeTuneSlot])?.name||'当前配饰';
  return `<div class="outfit-tuner">
   <div class="tuner-head">
    <strong>🎨 染坊与贴合微调 · 正在调「${esc(itemName)}」</strong>
    <button type="button" class="text-btn" data-action="tune-reset" data-slot="${activeTuneSlot}">↺ 恢复默认</button>
   </div>
   <div class="tuner-slot-tabs">${wornSlots.map(([slot,label])=>`<button type="button" class="chip ${slot===activeTuneSlot?'active':''}" data-action="tune-slot" data-slot="${slot}">${label} · ${esc(resolveWearable(eq[slot])?.name||'')}</button>`).join('')}</div>
   <div class="dye-palette-row">
    <span class="dye-label">旅途植物/矿物染：</span>
    <div class="dye-swatches">${Object.values(NATURAL_DYES).map(d=>{
     const owned=unlockedDyes.has(d.id);
     return `<button type="button" class="dye-chip dye-tone-${d.id} ${curDye===d.id?'active':''} ${owned?'':'locked'}" data-action="dye-pick" data-dye="${d.id}" ${owned?'':'disabled'} title="${esc(owned?d.name+' · '+d.origin:'未采集 · '+d.origin)}"><i class="dye-dot"></i><span>${esc(d.badge.replace(/^.\s*/, ''))}</span></button>`;
    }).join('')}</div>
   </div>
   <div class="tuner-sliders">
    <label><span>大小 <b>${Math.round(cur.scale*100)}%</b></span><input type="range" data-tune="scale" min="55" max="175" step="1" value="${Math.round(cur.scale*100)}"></label>
    <label><span>角度 <b>${cur.rot>0?'+'+cur.rot:cur.rot}°</b></span><input type="range" data-tune="rot" min="-45" max="45" step="1" value="${Math.round(cur.rot)}"></label>
    <label><span>左右位置 <b>${cur.dx>0?'+'+Math.round(cur.dx):Math.round(cur.dx)}</b></span><input type="range" data-tune="dx" min="-120" max="120" step="1" value="${Math.round(cur.dx)}"></label>
    <label><span>上下位置 <b>${cur.dy>0?'+'+Math.round(cur.dy):Math.round(cur.dy)}</b></span><input type="range" data-tune="dy" min="-120" max="120" step="1" value="${Math.round(cur.dy)}"></label>
   </div>
   <small class="tuner-hint">小技巧：直接在上方试衣镜里按住「${esc(itemName)}」拖动即可挪位置；新染料由宠物去对应地区旅行自动采集。</small>
  </div>`;
 }

 function applyDrawerVisibility(form){
  if(!form)return;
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
   const p=getState().pet,payload=readDressForm(form);
   form.querySelector('#pet-wardrobe-preview').innerHTML=wardrobePreview(p,payload.form,payload.equipped,draftTransforms,draftSlotDyes);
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
    const p=getState().pet,payload=readDressForm(form);
    preview.innerHTML=wardrobePreview(p,payload.form,payload.equipped,draftTransforms,draftSlotDyes);
    const tunerBox=form.querySelector('#pet-outfit-tuner');
    if(tunerBox)tunerBox.innerHTML=renderTunerControls(p,payload.equipped);
   });
   const endDrag=()=>{dragState=null;};
   preview.addEventListener('pointerup',endDrag);
   preview.addEventListener('pointercancel',endDrag);
  }
 }

 let lastGreeting=-1;
 function wardrobe(){
  const s=getState(),p=s.pet,eq=normalizeEquipped(p);
  const heirSet=new Set(p.heirlooms||[]);
  const completedRoutes=new Set(p.completedRoutes||[]);
  draftTransforms=cloneTransforms(p.transforms);
  draftSlotDyes=cloneSlotDyes(p.slotDyes);
  activeTuneSlot=OUTFIT_SLOTS.map(([k])=>k).find(k=>eq[k])||'head';
  const drawerTabs=[['all','全部抽屉'],['forms','伙伴形象'],['head','头饰'],['neck','颈饰披肩'],['body','随身小物'],['companion','身旁小伴'],['window','木屋窗景']];
  openDialog('森系裁缝台 · 绘本纸娃娃与植物染工坊',`<form id="pet-dress-form"><div class="wardrobe-preview" id="pet-wardrobe-preview">${wardrobePreview(p,p.form,eq,draftTransforms,draftSlotDyes)}</div>
  <div id="pet-lookbook-box">${renderLookbookBar(p)}</div>
  <div id="pet-outfit-tuner">${renderTunerControls(p,eq)}</div>
  <div class="atelier-drawer-tabs" role="tablist" aria-label="衣橱分类抽屉">${drawerTabs.map(([id,label])=>`<button type="button" class="chip ${activeDrawer===id?'active':''}" data-action="wardrobe-tab" data-tab="${id}">${label}</button>`).join('')}</div>
  <section data-drawer="forms" ${activeDrawer!=='all'&&activeDrawer!=='forms'?'hidden':''}>
   <h3 class="wardrobe-title">选择绘本小伙伴（统一暖棕水彩画风 · 完整 6 段进化）</h3>
   <div class="pet-form-grid">${p.forms.map(f=>{const locked=p.level<f.level;return `<label class="pet-form-option ${locked?'locked':''}"><input type="radio" name="form" value="${f.id}" ${p.form===f.id?'checked':''} ${locked?'disabled':''}>${petPortrait({...p,outfit:'',equipped:{}},{form:f.id,small:true,locked})}<strong>${locked?'神秘小伙伴':esc(f.name)}</strong><small>${locked?'Lv.'+f.level+' 解锁':esc(f.trait||'已解锁')}</small></label>`;}).join('')}</div>
  </section>
  ${OUTFIT_SLOTS.map(([slot,slotLabel])=>{
   const slotItems=Object.entries(PET_ITEMS).filter(([,i])=>i.kind==='outfit'&&i.slot===slot);
   const slotHeirlooms=Object.entries(HEIRLOOM_OUTFITS).filter(([,h])=>h.slot===slot);
   const dyeForSlot=draftSlotDyes[slot]||'original';
   return `<section data-drawer="${slot}" ${activeDrawer!=='all'&&activeDrawer!==slot?'hidden':''}><h3 class="wardrobe-title">${slotLabel}</h3><div class="outfit-grid"><label class="outfit-choice"><input type="radio" name="slot_${slot}" value="" ${!eq[slot]?'checked':''}>${artwork('pet_companion')}<strong>不佩戴</strong><small>留出清爽本色</small></label>${slotItems.map(([effect,i])=>{const locked=petItemLock(p,effect),owned=p.outfits.includes(effect);return `<label class="outfit-choice ${locked?'locked':''}"><input type="radio" name="slot_${slot}" value="${effect}" ${eq[slot]===effect?'checked':''} ${locked||!owned?'disabled':''}>${locked?silhouette('outfit'):artwork(i.art,'',{dye:eq[slot]===effect?dyeForSlot:'original'})}<strong>${locked?'神秘装扮':esc(i.name)}</strong><small>${locked||(owned?'已收进衣橱':'Lv.'+i.level+' 小铺可兑')}</small></label>`;}).join('')}${slotHeirlooms.map(([effect,h])=>{const owned=heirSet.has(effect);return `<label class="outfit-choice heirloom-choice ${owned?'':'locked'}"><input type="radio" name="slot_${slot}" value="${effect}" ${eq[slot]===effect?'checked':''} ${owned?'':'disabled'}>${owned?artwork(h.art,'',{dye:eq[slot]===effect?dyeForSlot:'original'}):silhouette('outfit')}<strong>${owned?'👑 '+esc(h.name):'传世礼装 · 待加冕'}</strong><small>${esc(owned?'满章加冕已解锁':h.desc)}</small></label>`;}).join('')}</div></section>`;
  }).join('')}
  <section data-drawer="window" ${activeDrawer!=='all'&&activeDrawer!=='window'?'hidden':''}>
   <h3 class="wardrobe-title">窗边小屋光影与远方真景窗棂</h3>
   <div class="cottage-theme-grid">${(p.cottageThemes||COTTAGE_THEMES).map(t=>{const locked=t.routeId?!completedRoutes.has(t.routeId):p.level<t.level;return `<label class="outfit-choice ${locked?'locked':''}"><input type="radio" name="cottage_theme" value="${t.id}" ${(p.cottageTheme||'sunny')===t.id?'checked':''} ${locked?'disabled':''}><strong>${t.routeId?'🏞️ ':''}${esc(t.name)}</strong><small>${locked?(t.routeId?esc(t.desc):'Lv.'+t.level+' 解锁'):esc(t.desc)}</small></label>`;}).join('')}</div>
  </section>
  <p class="field-help">已拥有的装扮与植物染料随时免费混搭，不重复花币；凑齐同系列两件可激活套装共鸣。</p>${actions('穿好啦')}</form>`);
  bindWardrobeInteractions();
 }

 function shelfDialog(){
  const s=getState(),p=s.pet,found=(s.travel.album||[]).filter(a=>a.keepsakeFound);
  openDialog('窗台与书桌 · 立体珍玩柜',`<form id="pet-shelf-form"><p class="subtext">从旅行带回的立体手作珍玩中挑选最多 3 件摆上桌面；回到小屋点按它们还会轻轻晃动发声哦！</p>${found.length?`<div class="outfit-grid">${found.map(a=>{const name=KEEPSAKES[a.id]?.items[KEEPSAKES[a.id].answer]||a.place;return `<label class="outfit-choice"><input type="checkbox" name="shelf_place" value="${esc(a.id)}" ${p.shelf?.includes(a.id)?'checked':''}>${keepsakeIcon(a.id)}<strong>${esc(name)}</strong><small>${esc(a.place||'')}</small></label>`;}).join('')}</div>`:'<p class="subtext">还没有找到旅行纪念物。等小伙伴旅行归来，拆开明信片翻翻它的口袋就能收集啦。</p>'}${actions('摆好纪念物')}</form>`);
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
   await mutation('pets/preset',{name,form:payload.form,equipped:payload.equipped,slot_dyes:payload.slot_dyes,transforms:payload.transforms},`已存入穿搭手账「${name}」`);
   wardrobe();
   return true;
  }
  if(action==='preset-apply'){
   const pr=(p.presets||[]).find(x=>x.id===el.dataset.id);
   const form=typeof document!=='undefined'?document.querySelector('#pet-dress-form'):null;
   if(!pr||!form)return true;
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
   await mutation('pets/preset',{delete_id:el.dataset.id},'已收起这套穿搭记录');
   wardrobe();
   return true;
  }
  if(action==='souvenir-play'){
   const sceneEl=el.closest('.cottage-scene');
   const name=el.dataset.name||'旅行珍玩';
   const svgEl=el.querySelector('.keepsake-icon');
   const isBox=svgEl?.classList.contains('curio-musicbox');
   const isBottle=svgEl?.classList.contains('curio-bottle');
   const isGlobe=svgEl?.classList.contains('curio-snowglobe');
   playLivingSound(isBox?'musicbox':isBottle?'bottle':isGlobe?'snowglobe':'chime');
   el.classList.remove('curio-burst');void el.offsetWidth;el.classList.add('curio-burst');
   if(sceneEl){
    const cap=sceneEl.querySelector('[role="status"]');
    const fxNote=isBox?'发条轻轻旋动，流淌出一串清澈的八音盒旋律 ♪':isBottle?'玻璃瓶里的蔚蓝海浪轻轻晃动，传来远方潮声 🌊':isGlobe?'水晶球里细雪纷纷扬扬飘落，亮起柔和星芒 ❄':'玻璃钟罩里泛起温暖微光 ✨';
    if(cap)cap.textContent=`把玩了窗台上的「${name}」——${fxNote}`;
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
    fxHost.className='cottage-stage-burst';
    void fxHost.offsetWidth;
    fxHost.className='cottage-stage-burst '+cls;
    fxHost.innerHTML=extraHtml;
   };
   if(eq.body==='pet_guitar'){
    playLivingSound('guitar');
    triggerStageFx('burst-notes','<span>♪</span><span>♫</span><span>♬</span>');
   }else if(eq.body==='pet_camera'){
    playLivingSound('shutter');
    if(sceneEl){sceneEl.classList.remove('shutter-flash');void sceneEl.offsetWidth;sceneEl.classList.add('shutter-flash');}
    triggerStageFx('burst-polaroid',`<div class="cottage-polaroid">${petPortrait(p,{small:true,staticPose:true})}<span>📸 小屋留影 · ♥</span></div>`);
   }else if(eq.neck==='pet_raincoat'||eq.head==='pet_rainhat'){
    playLivingSound('rain');
    triggerStageFx('burst-droplets','<span>💧</span><span>💧</span><span>💧</span><span>✦</span>');
   }else{
    playLivingSound('chime');
    if(!p.growth?.isEgg)triggerStageFx('burst-heart','<span>♡</span><span>✦</span>');
   }
   if(!p.growth?.isEgg)playHappyPetSprite(el);

   const outfitLines=[];
   if(eq.body==='pet_guitar')outfitLines.push('它抱稳原木尤克里里，轻轻拨出一串暖融融的分解和弦 ♪');
   if(eq.body==='pet_camera')outfitLines.push('咔嚓！闪光灯一亮，它用复古胶片机拍下了一张暖洋洋的小屋拍立得快照 📷');
   if(eq.neck==='pet_raincoat'||eq.head==='pet_rainhat'){
    outfitLines.push(p.cottageTheme==='rain'?'听着「听雨屋檐」外的淅沥雨声，它欢快地抖了抖小雨披，甩出一串晶莹水珠 💧':'它抖了抖荷叶边与小雨披，甩落几颗亮晶晶的小水珠 💧');
   }
   if(eq.companion==='pet_cat')outfitLines.push('身旁的小橘猫翻了个身，和它一起发出呼噜呼噜的安心声 🐾');
   if(eq.companion==='pet_firefly'||eq.companion==='heirloom_lotus_lantern')outfitLines.push('身旁的小提灯一明一暗，把它的脸颊映得暖黄柔和 ✨');
   if(eq.head==='pet_helmet'||eq.companion==='pet_planet')outfitLines.push('环绕的小土星轻轻转过半圈，它在泡泡盔里朝你敬了个宇航员礼 🪐');

   const traitLines={
    'nuonuo-seal':'它捧稳心爱的小贝壳，满足地拍了拍圆肚皮。',
    'cloud-fox':'它蓬松的云朵尾巴轻轻扫过你的手背，暖融融的。',
    'pocket-glider':'它把最饱满的一颗橡果往你手边推了推。',
    'moon-bunny':'它晃了晃软软的长垂耳，空气里有一点桂花甜香。',
    'cottonpod-hermit':'它背稳软绵绵的棉桃小壳，举起圆螯开心地打招呼。',
    'moss-dragon':'它把小书卷抱在怀里，歪着嫩芽角认真听你说话。'
   };
   const lines=p.growth?.isEgg?['蛋壳轻轻摇了两下。','里面传来一声小小的叩叩。','掌心里暖起来了。']:[...outfitLines,'它眯起眼睛，往你掌心蹭了蹭。',traitLines[p.form]||'它打了个哈欠，又挪近了一点。','它朝旅行包看了一眼，又回头望望你。'];
   lastGreeting=(lastGreeting+1+Math.floor(Math.random()*Math.max(1,lines.length-1)))%lines.length;
   if(sceneEl)sceneEl.querySelector('[role="status"]').textContent=lines[lastGreeting];
   return true;
  }
  if(action==='pet-growth'){const stages=stagesFor(p.form);openDialog('一起长大的足迹',`<ol class="pet-growth-list">${stages.map((x,i)=>`<li class="${i===p.growth.stage?'current':i<p.growth.stage?'done':'locked'}"><span>${i<p.growth.stage?'✓':i+1}</span><div><strong>${i<=p.growth.stage?x.name:'还未揭晓的成长'}</strong><small>${i===p.growth.stage?'我们在这里':i<p.growth.stage?'已经走过':x.xp+' 经验后，主动迎接'}</small></div></li>`).join('')}</ol><p class="field-help">每位绘本伙伴都有专属的 6 段成长线。达标后由你主动迎接，进阶不花币、不清空衣橱。</p>`);return true;}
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
   const text=card.effect==='pet_companion'?(p.owned?'这次小伙伴会带回 60 经验。':'使用后会收到一颗云朵蛋，轻轻孵化就能迎接伙伴，已有经验保留。'):duplicate?'已拥有这件装扮，使用会消耗此卡并穿戴到对应部位，不重复增加经验。':item?.kind==='food'?`吃掉这份${item.specialty||'口粮'}，增加 ${item.xp} 经验；也可以先留着，下次旅行再带。`:`解锁并穿戴到「${OUTFIT_SLOTS.find(([k])=>k===item.slot)?.[1]||'装扮'}」槽位，增加 ${item.xp} 经验，以后免费混搭。`;
   openDialog(esc(card.title),`<form id="pet-use-form" data-id="${esc(card.id)}">${item?.kind==='outfit'?'<div class="wardrobe-preview">'+petPortrait({...p,equipped:previewEquipped,outfit:card.effect},{staticPose:true})+'<p>叠穿之后，是这个模样</p></div>':'<div class="pet-use-illustration">'+artwork(item?.art||'pet_companion')+'</div>'}<p>${text}</p><p class="field-help">只消耗这张卡，不再扣学习币。</p>${actions('确认使用')}</form>`);return true;
  }return false;
 }

 function readDressForm(form){
  const equipped={head:'',neck:'',body:'',companion:''};
  for(const [slot] of OUTFIT_SLOTS)equipped[slot]=form.elements['slot_'+slot]?.value||'';
  return {form:form.elements.form?.value,equipped,transforms:draftTransforms,slot_dyes:draftSlotDyes,cottage_theme:form.elements.cottage_theme?.value||'sunny'};
 }

 async function submit(form,data,key){
  if(form.id==='pet-evolve-form'){const before=getState().pet;const r=await mutation('pets/evolve',{from:Number(form.dataset.from)},'',key);openDialog(r.note,petMoment(before,r.pet,{kind:'evolve',portrait:petPortrait})+'<p class="pet-result">'+r.pet.growth.name+' · '+r.pet.xp+' 经验</p><p class="field-help">成长已经记好，关闭窗口也不会丢失。</p><button class="btn full-width" data-page="growth">回到小伙伴身边</button>');return true;}
  if(form.id==='pet-stock-form'){await mutation('admin/templates',{templates:Object.entries(PET_ITEMS).filter(([,i])=>i.ready!==false&&i.shop!==false).map(([id])=>id)},'宠物小铺准备好啦',key);return true;}
  if(form.id==='pet-dress-form'){const before=getState().pet,payload=form.elements.slot_head?readDressForm(form):data,r=await mutation('pets/dress',payload,'',key);const worn=Object.values(r.pet.equipped||{}).filter(Boolean).map(e=>resolveWearable(e)?.name).filter(Boolean);openDialog('今天也很好看',petMoment(before,r.pet,{kind:'dress',portrait:petPortrait})+'<p class="pet-result">'+esc(worn.length?worn.join(' ＋ '):'原来的可爱')+'</p><p class="field-help">衣橱里的装扮、植物染色与大小角度设置已保存，随时可以再调整。</p><button class="btn full-width" data-page="growth">穿好啦，回小屋</button>');return true;}
  if(form.id==='pet-shelf-form'){const chosen=[...form.querySelectorAll('input[name="shelf_place"]:checked')].map(i=>i.value).slice(0,3);await mutation('pets/shelf',{shelf:chosen},'窗台陈列已更新',key);return true;}
  if(form.id==='pet-use-form'){const before=getState().pet,effect=getState().cards.find(c=>c.id===form.dataset.id)?.effect,item=PET_ITEMS[effect];const r=await mutation('pets/use',{card_id:form.dataset.id},'',key);openDialog(r.note,petMoment(before,r.pet,{kind:item?.kind==='food'?'feed':item?.kind==='outfit'?'dress':'welcome',effect,portrait:petPortrait})+careOutcome(before,r.pet,r.petXp,esc,petPortrait)+(item?.kind==='food'?'<button class="btn full-width" data-action="pet-feed">再看看口粮篮</button>':'')+'<button class="btn secondary full-width mt" data-page="growth">回到小伙伴身边</button>');return true;}
  return false;
 }

 function change(form){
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
