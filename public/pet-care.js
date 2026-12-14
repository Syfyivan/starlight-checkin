import {PET_ITEMS,petItemLock} from './pet-catalog.js';
import {eggStyleFor} from './pet-growth.js';
import {artwork,silhouette} from './illustrations.js';

// Group physical cards for the UI; the server still consumes one exact card ID.
export function foodInventory(state,at=state.serverNow??Date.now()){
 const groups=new Map();
 for(const c of state.cards){if(c.status!=='ready'||PET_ITEMS[c.effect]?.kind!=='food')continue;
  if(!groups.has(c.effect))groups.set(c.effect,[]);groups.get(c.effect).push(c);
 }
 return [...groups].map(([effect,cards])=>{const item=PET_ITEMS[effect],lock=petItemLock(state.pet,effect),ready=cards.filter(c=>Date.parse(c.available)<=at).sort((a,b)=>a.available.localeCompare(b.available)||a.id.localeCompare(b.id));
  return {effect,item,count:cards.length,ready:ready.length,card:ready[0],lock,blocked:lock||(state.travel.away?'旅行中，回来再喂':state.balance<0?'先补足待补余额':!ready.length?'还没到可用时间':'')};
 });
}
export function newlyUnlocked(before,after){
 return Object.entries(PET_ITEMS).filter(([,i])=>i.ready!==false&&i.shop!==false&&i.level>before.level&&i.level<=after.level).map(([effect,item])=>({effect,...item}));
}
export function foodShelf(state,esc){
 const groups=foodInventory(state);
 return '<p class="subtext">挑一份已经收好的口粮或旅行带回的地域风物。喂食用掉一张卡，旅行就不能再带同一份啦。</p><div class="pet-food-shelf">'+groups.map(g=>'<button class="food-choice '+(g.lock?'locked':'')+'" data-action="pet-use" data-id="'+esc(g.card?.id||'')+'" '+(g.blocked?'disabled':'')+'><span class="food-choice-art">'+(g.lock?silhouette('food'):artwork(g.item.art))+'</span><span><strong>'+esc(g.lock?'神秘口粮':g.item.name)+(g.item.specialty&&!g.lock?' <em class="specialty-tag">'+esc(g.item.specialty)+'</em>':'')+'</strong><small>'+esc(g.blocked||'喂一份 · +'+g.item.xp+' 经验')+'</small></span><b>×'+g.count+'</b></button>').join('')+'</div>'+(!groups.length?'<div class="pet-food-empty">'+artwork('bowl')+'<p>小碗还空着，去小铺挑一份或让伙伴去旅行带特产吧。</p></div>':'')+'<button class="btn secondary full-width" data-action="pet-shop">去小铺补充口粮</button>';
}

// Pixel-grid calibrated true mouth (ω) coordinates for all 6 unified upright storybook species (512x512 canvas)
const faces={
 'nuonuo-seal':{young:[251,234],winged:[251,234],moon:[251,234],star:[247,235]},
 'cloud-fox':{young:[204,270],winged:[208,264],moon:[203,270],star:[202,270]},
 'pocket-glider':{young:[212,236],winged:[213,232],moon:[213,232],star:[196,233]},
 'moon-bunny':{young:[254,238],winged:[255,234],moon:[254,236],star:[254,234]},
 'cottonpod-hermit':{young:[229,248],winged:[233,250],moon:[229,248],star:[233,250]},
 'moss-dragon':{young:[233,238],winged:[255,242],moon:[248,240],star:[254,241]}
};

function bite(art){
 if(art==='berry')return '<circle r="10.5" fill="#7c578a" stroke="#533761" stroke-width="1.8"/><circle cx="-3" cy="-3" r="3" fill="#b898c6" opacity=".75"/><path d="M-3-10q3-6 8-4q-3 5-8 4Z" fill="#7ba368" stroke="#4f6d43" stroke-width="1.2"/>';
 if(art==='soup'||art==='cocoa')return '<path d="M-11 2Q0-14 11 2L8 10H-8Z" fill="#e6be8a" stroke="#8c6443" stroke-width="1.8"/><path d="M-5-3q5-5 10 0" fill="none" stroke="#fff6e0" stroke-width="1.8" stroke-linecap="round"/>';
 if(art==='matcha')return '<line x1="-10" y1="8" x2="10" y2="-10" stroke="#9e7b56" stroke-width="2" stroke-linecap="round"/><circle cx="-6" cy="4" r="6.2" fill="#eea3b1" stroke="#8a5a64" stroke-width="1.4"/><circle cx="0" cy="-1" r="6.2" fill="#fbf3dc" stroke="#947b5c" stroke-width="1.4"/><circle cx="6" cy="-6" r="6.2" fill="#89b478" stroke="#56734a" stroke-width="1.4"/>';
 if(art==='bento')return '<path d="M0-11 11 8Q11 11 8 11H-8Q-11 11-11 8Z" fill="#fff7e2" stroke="#8a6c4c" stroke-width="1.8"/><rect x="-6.5" y="2" width="13" height="9" rx="2" fill="#465243"/>';
 return '<path d="M0-12 3.5-4 12-3 5.5 2.5 7.5 11 0 6.5 -7.5 11 -5.5 2.5 -12-3 -3.5-4Z" fill="#eab966" stroke="#8c6134" stroke-width="1.8" stroke-linejoin="round"/><circle cx="-2" cy="-2" r="2.2" fill="#fff4cf" opacity=".85"/>';
}

function sparkles(){
 return '<svg class="moment-sparks" viewBox="0 0 512 512" aria-hidden="true">'+[[120,164,1],[386,178,.9],[124,328,.82],[376,340,.88],[256,88,1.08],[186,112,.72]].map(([x,y,sc],i)=>'<g class="moment-spark spark-'+i+'" transform="translate('+x+' '+y+') scale('+sc+')"><path d="M0-10 Q1.8-1.8 10 0 Q1.8 1.8 0 10 Q-1.8 1.8-10 0 Q-1.8-1.8 0-10 Z" fill="#dfb96b"/><circle cx="13" cy="-11" r="2.4" fill="#a2b793"/></g>').join('')+'</svg>';
}

// All motion is presentational: called only after a successful server mutation.
export function petMoment(before,after,{kind='welcome',effect='',portrait}){
 const item=PET_ITEMS[effect],egg=after.growth?.isEgg,hatch=before.growth?.isEgg&&!egg,stage=after.growth?.visual||after.stage;
 const face=faces[after.form]?.[stage]||[251,234];
 const mode=kind==='evolve'?(hatch?'hatch':egg?'cocoon':'grow'):kind==='feed'&&egg?'warm':kind;
 const beforeHtml=['hatch','cocoon','grow'].includes(mode)?'<div class="moment-before">'+portrait(before,{staticPose:true})+'</div>':'';
 const eggCol=hatch?eggStyleFor(before.growth?.stage===3,before.form||after.form):null;
 const crack=hatch?`<span class="moment-rays" aria-hidden="true"></span><svg class="moment-crack" viewBox="0 0 512 512" aria-hidden="true"><path d="m252 136-14 48 30 30-26 44 40 34-18 44 16 42" fill="none" stroke="${eggCol.edge}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg><svg class="moment-shells" viewBox="0 0 512 512" aria-hidden="true"><path class="shell-left" d="m198 306 24 14 14-20 16 20-8 64q-58-6-68-52Z" fill="${eggCol.shell}" stroke="${eggCol.edge}" stroke-width="2.5"/><path class="shell-right" d="m274 318 18-22 18 22 22-12 4 32q-14 38-58 46Z" fill="${eggCol.shell}" stroke="${eggCol.edge}" stroke-width="2.5"/></svg>`:'';
 const ribbonVeil=mode==='dress'||mode==='grow'?'<span class="moment-ribbon-veil" aria-hidden="true"></span>':'';
 const bites=mode==='feed'?'<div class="moment-dish">'+artwork(item?.art||'bowl')+'</div><svg class="moment-bites" viewBox="0 0 512 512" aria-hidden="true">'+[0,1,2].map(i=>'<g class="bite-slot bite-slot-'+i+'" transform="translate('+face[0]+' '+face[1]+')"><g class="moment-bite">'+bite(item?.art)+'</g></g>').join('')+'<g class="moment-crumbs" transform="translate('+face[0]+' '+face[1]+')"><circle class="crumb-0" r="3.4" fill="#f0c878"/><circle class="crumb-1" r="2.6" fill="#e99a8c"/><circle class="crumb-2" r="3" fill="#9bc28c"/><circle class="crumb-3" r="2.4" fill="#f5de96"/></g></svg>':'';
 const afterOpts=!egg&&['feed','dress','hatch','grow'].includes(mode)?{staticPose:true,happyPose:true}:{staticPose:true};
 return '<div class="pet-moment moment-'+mode+'" aria-hidden="true"><span class="moment-halo"></span>'+beforeHtml+'<div class="moment-after">'+portrait(after,afterOpts)+'</div>'+ribbonVeil+crack+bites+sparkles()+(mode==='feed'||mode==='warm'?'<svg class="moment-heart" viewBox="0 0 40 40"><path d="M20 32 6 18C-3 4 17 0 20 12 25 0 43 4 34 18Z" fill="#dba99e"/></svg>':'')+'</div>';
}

export function careOutcome(before,after,xp,esc,portrait){
 const unlocks=newlyUnlocked(before,after),forms=(after.forms||[]).filter(f=>f.level>before.level&&f.level<=after.level);
 return '<div class="care-outcome" role="status"><strong>'+(after.level>before.level?'升至 Lv.'+after.level:xp>0?'+'+xp+' 经验':'换好装扮了')+'</strong><p>'+before.xp+' → '+after.xp+' 经验'+(after.level>before.level?' · 解锁了新物品':'')+'</p></div>'+((unlocks.length||forms.length)?'<div class="care-unlocks"><h3>新解锁</h3><div>'+unlocks.map(i=>'<span>'+artwork(i.art)+'<small>'+esc(i.name)+'</small></span>').join('')+forms.map(f=>'<span>'+(portrait?portrait({...after,outfit:'',equipped:{}},{form:f.id,small:true,staticPose:true}):artwork('pet_companion'))+'<small>'+esc(f.name)+'</small></span>').join('')+'</div></div>':'');
}
