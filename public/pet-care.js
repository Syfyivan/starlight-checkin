import {PET_ITEMS,petItemLock} from './pet-catalog.js';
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

// Calibrated mouth coordinates for all 6 unified upright storybook species (512x512 canvas)
const faces={
 'nuonuo-seal':{young:[251,224],winged:[251,224],moon:[251,224],star:[247,225]},
 'cloud-fox':{young:[203,252],winged:[208,246],moon:[203,252],star:[202,252]},
 'pocket-glider':{young:[213,232],winged:[213,228],moon:[213,228],star:[196,229]},
 'moon-bunny':{young:[253,230],winged:[255,224],moon:[254,226],star:[254,224]},
 'cottonpod-hermit':{young:[229,238],winged:[233,240],moon:[229,238],star:[233,240]},
 'moss-dragon':{young:[231,228],winged:[255,234],moon:[248,232],star:[254,233]}
};

function bite(art){
 if(art==='berry')return '<circle r="9" fill="#8d7595"/><path d="m-4-5 4 3 4-3" fill="none" stroke="#e5cce0" stroke-width="2"/>';
 if(art==='soup'||art==='cocoa')return '<path d="M-10-3Q0-16 10-3L7 8H-7Z" fill="#d8b390" stroke="#ac8667"/><path d="M-5 7h10v7H-5Z" fill="#f6e4be"/>';
 if(art==='matcha')return '<circle cx="-6" cy="2" r="6" fill="#f4b8c1"/><circle cx="0" cy="-2" r="6" fill="#fbf5e6"/><circle cx="6" cy="-6" r="6" fill="#98bd86"/>';
 return '<path d="M-10 6Q-14-5-4-7Q0-15 6-7Q17-4 10 7Z" fill="#fff0cf" stroke="#cab38b" stroke-width="1.5"/><path d="m-4 0 4 3 4-4" fill="none" stroke="#abc093" stroke-width="2"/>';
}

function sparkles(){
 return '<svg class="moment-sparks" viewBox="0 0 512 512" aria-hidden="true">'+[[120,164,1],[386,178,.9],[124,328,.82],[376,340,.88],[256,88,1.08],[186,112,.72]].map(([x,y,sc],i)=>'<g class="moment-spark spark-'+i+'" transform="translate('+x+' '+y+') scale('+sc+')"><path d="M0-10 Q1.8-1.8 10 0 Q1.8 1.8 0 10 Q-1.8 1.8-10 0 Q-1.8-1.8 0-10 Z" fill="#dfb96b"/><circle cx="13" cy="-11" r="2.4" fill="#a2b793"/></g>').join('')+'</svg>';
}

// All motion is presentational: called only after a successful server mutation.
export function petMoment(before,after,{kind='welcome',effect='',portrait}){
 const item=PET_ITEMS[effect],egg=after.growth?.isEgg,hatch=before.growth?.isEgg&&!egg,stage=after.growth?.visual||after.stage;
 const face=faces[after.form]?.[stage]||[251,232];
 const mode=kind==='evolve'?(hatch?'hatch':egg?'cocoon':'grow'):kind==='feed'&&egg?'warm':kind;
 const beforeHtml=['hatch','cocoon','grow'].includes(mode)?'<div class="moment-before">'+portrait(before,{staticPose:true})+'</div>':'';
 const crack=hatch?'<svg class="moment-crack" viewBox="0 0 512 512" aria-hidden="true"><path d="m246 139-12 46 29 29-26 44 42 34-19 45 19 43" fill="none" stroke="#b8a58b" stroke-width="3" stroke-linejoin="round"/></svg><svg class="moment-shells" viewBox="0 0 512 512" aria-hidden="true"><path class="shell-left" d="m205 310 22 12 13-19 17 20-9 64q-57-5-66-51Z" fill="#efe4d0" stroke="#c7b796"/><path class="shell-right" d="m269 321 19-23 18 23 21-11 5 31q-13 38-58 46Z" fill="#f4ead6" stroke="#c7b796"/></svg>':'';
 const bites=mode==='feed'?'<div class="moment-dish">'+artwork(item?.art||'bowl')+'</div><svg class="moment-bites" viewBox="0 0 512 512" aria-hidden="true">'+[0,1,2].map(i=>'<g class="bite-slot bite-slot-'+i+'" transform="translate('+face[0]+' '+face[1]+')"><g class="moment-bite">'+bite(item?.art)+'</g></g>').join('')+'</svg>':'';
 const afterOpts=!egg&&['feed','dress','hatch','grow'].includes(mode)?{staticPose:true,happyPose:true}:{staticPose:true};
 return '<div class="pet-moment moment-'+mode+'" aria-hidden="true"><span class="moment-halo"></span>'+beforeHtml+'<div class="moment-after">'+portrait(after,afterOpts)+'</div>'+crack+bites+sparkles()+(mode==='feed'||mode==='warm'?'<svg class="moment-heart" viewBox="0 0 40 40"><path d="M20 32 6 18C-3 4 17 0 20 12 25 0 43 4 34 18Z" fill="#dba99e"/></svg>':'')+'</div>';
}

export function careOutcome(before,after,xp,esc,portrait){
 const unlocks=newlyUnlocked(before,after),forms=(after.forms||[]).filter(f=>f.level>before.level&&f.level<=after.level);
 return '<div class="care-outcome" role="status"><strong>'+(after.level>before.level?'升至 Lv.'+after.level:xp>0?'+'+xp+' 经验':'换好装扮了')+'</strong><p>'+before.xp+' → '+after.xp+' 经验'+(after.level>before.level?' · 解锁了新物品':'')+'</p></div>'+((unlocks.length||forms.length)?'<div class="care-unlocks"><h3>新解锁</h3><div>'+unlocks.map(i=>'<span>'+artwork(i.art)+'<small>'+esc(i.name)+'</small></span>').join('')+forms.map(f=>'<span>'+(portrait?portrait({...after,outfit:'',equipped:{}},{form:f.id,small:true,staticPose:true}):artwork('pet_companion'))+'<small>'+esc(f.name)+'</small></span>').join('')+'</div></div>':'');
}
