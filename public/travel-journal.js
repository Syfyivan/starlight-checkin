import {postcardScene,postcardForeground,postalStampSvg,keepsakeIcon,ssrOverlaySvg} from './travel-art.js';
import {petPortrait} from './pets.js';
import {HEIRLOOM_OUTFITS,COTTAGE_THEMES} from './pet-catalog.js';
import {KEEPSAKES,THEMED_ROUTES,TRAVEL_ROUTES} from './travel-notes.js';

const MOOD_LABELS={dawn:'晨光',day:'晴日',dusk:'暮色',night:'星夜'};
const STAR_LABELS={1:'★ 旅途留影',2:'★★ 风景佳片',3:'★★★ 珍藏明信片'};
const CANDID_NOTES={
 sneeze:{badge:'胶片抓拍 · 打喷嚏瞬间',caption:'刚对好焦它就被山风吹得打了个小喷嚏，胡须都抖成了一团小绒花。'},
 snack_back:{badge:'胶片抓拍 · 偷吃背影',caption:'快门刚好拍到它趁没人注意，捧着小点心偷啃一口的圆滚滚背影。'},
 close_nose:{badge:'胶片抓拍 · 贴近镜头',caption:'倒计时还没结束，它好奇地把小鼻尖凑到了镜头最前面。'}
};
const stripEmoji=s=>String(s||'').replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u,'').trim();
const KNOWN_COORDS={
 'great-wall':'40°25′N · 116°05′E','fujian-tulou':'24°39′N · 117°00′E','lijiang':'26°52′N · 100°14′E','kyoto':'35°01′N · 135°46′E',
 'mogao':'40°02′N · 94°48′E','terracotta-army':'34°23′N · 109°16′E','jiuzhaigou':'33°12′N · 103°55′E','grand-canyon':'36°06′N · 112°06′W',
 'bernina':'46°24′N · 09°59′E','venice':'45°26′N · 12°20′E','vatnajokull':'64°24′N · 16°48′W','wuyishan':'27°43′N · 117°58′E',
 'samarkand':'39°39′N · 66°58′E','machupicchu':'13°09′S · 72°32′W','reef':'18°17′S · 147°42′E','rome':'41°53′N · 12°29′E'
};
function geoCoordFor(placeId='great-wall'){
 if(KNOWN_COORDS[placeId])return KNOWN_COORDS[placeId];
 let h=0;for(let i=0;i<placeId.length;i++)h=(h*31+placeId.charCodeAt(i))>>>0;
 const lat=(12+(h%48))+'°'+String((h>>6)%60).padStart(2,'0')+'′'+(h%5===0?'S':'N');
 const lon=(8+((h>>4)%145))+'°'+String((h>>10)%60).padStart(2,'0')+'′'+(h%4===0?'W':'E');
 return `${lat} · ${lon}`;
}
function waxSealSvg(){
 return `<svg class="wax-seal-svg" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 5q11-1 18 6t8 18-6 19-19 8-19-6-7-19 7-19 18-7Z" fill="#b84a42" stroke="#7a2923" stroke-width="2"/><circle cx="32" cy="31" r="19" fill="none" stroke="#f3cf88" stroke-width="1.6" stroke-dasharray="3 2"/><ellipse cx="32" cy="35" rx="7" ry="5.5" fill="#f5d99b"/><circle cx="24" cy="26" r="3" fill="#f5d99b"/><circle cx="32" cy="23" r="3" fill="#f5d99b"/><circle cx="40" cy="26" r="3" fill="#f5d99b"/></svg>`;
}

export function postcardPicture(h){
 const mood=h.mood||'day';
 const rank=Math.max(1,Math.min(3,h.starRank||1));
 const stars='★'.repeat(rank);
 const poseCls=h.cameraPose?`pose-${h.cameraPose}`:'';
 const candidCls=h.candidMoment?`candid-${h.candidMoment}`:'';
 const ssrCls=rank>=3?'postcard-ssr':'';
 return `<div class="postcard-stage mood-stage-${mood} lens-stage-${h.lens||'classic'} ${poseCls} ${candidCls} ${ssrCls}">
  ${postcardScene(h.placeId,{mood,cameo:h.cameo||'',fx:h.fx||'',lens:h.lens||'classic'})}
  ${h.buddyPet?`<div class="postcard-buddy mood-tint-${mood}">${petPortrait({...h.buddyPet,owned:true},{small:true,staticPose:true})}</div>`:''}
  ${h.pet?`<div class="postcard-companion mood-tint-${mood}">${petPortrait({...h.pet,owned:true},{small:true,staticPose:true})}</div>`:''}
  ${postcardForeground(h.placeId,h.cameraPose||'')}
  ${rank>=3?ssrOverlaySvg():''}
  <span class="postcard-star-badge rank-${rank}" aria-label="明信片星级 ${stars}">${stars}</span>
 </div>`;
}

export function passport(t,esc,filter='all'){
 const album=t.album||[];
 const routes=(t.themedRoutes||THEMED_ROUTES.map(r=>({...r,done:r.places.filter(id=>album.find(a=>a.id===id)?.visits).length,total:r.places.length})));
 const activeRoute=filter.startsWith('route:')?routes.find(r=>r.id===filter.slice(6)):null;
 const routePlaces=activeRoute?new Set(activeRoute.places):null;
 const filtered=routePlaces?album.filter(a=>routePlaces.has(a.id)):filter==='visited'?album.filter(a=>a.visits):filter==='keepsake'?album.filter(a=>a.keepsakeFound):album;
 const doneRoutes=routes.filter(r=>r.done===r.total).length;
 return `<details class="themed-routes-box" ${activeRoute?'open':''}><summary><h3>主题路线集章 · ${doneRoutes} / ${routes.length}</h3><span>展开筛选</span></summary><div class="themed-routes-grid">${routes.map(r=>{
  const heirloom=Object.values(HEIRLOOM_OUTFITS).find(h=>h.routeId===r.id);
  const windowView=COTTAGE_THEMES.find(w=>w.routeId===r.id);
  const rewardText=[heirloom?`礼装「${heirloom.name}」`:'',windowView?`窗景「${windowView.name}」`:''].filter(Boolean).join(' ＋ ');
  const isPicked=activeRoute?.id===r.id;
  return `<button type="button" class="route-stamp-card ${r.done===r.total?'completed':''} ${isPicked?'is-selected':''}" data-action="passport-filter" data-filter="${isPicked?'all':'route:'+esc(r.id)}"><strong>${esc(r.name)}</strong><span>${esc(stripEmoji(r.badge))}</span><small>${r.done} / ${r.total} 站${r.done===r.total?' · 已集齐':''}</small>${rewardText?`<small class="route-reward-note">${r.done===r.total?'已解锁：':'满章可得：'}${esc(rewardText)}</small>`:''}</button>`;
 }).join('')}</div></details>
 <h3>足迹与纪念物 · ${album.filter(a=>a.keepsakeFound).length} / ${album.length}</h3>
 <p class="subtext">${activeRoute?`当前路线：${esc(activeRoute.name)}（${filtered.length} 站）· 点选任意路线或切回全部`:'点开去过的地方可以翻看明信片背面、猜旅行纪念物；每站也会采集当地植物染料。'}</p>
 <div class="reward-tools passport-filters"><button type="button" class="btn secondary sm" data-action="passport-filter" data-filter="all" ${filter==='all'?'disabled':''}>全部 ${album.length}</button><button type="button" class="btn secondary sm" data-action="passport-filter" data-filter="visited" ${filter==='visited'?'disabled':''}>已抵达 ${album.filter(a=>a.visits).length}</button><button type="button" class="btn secondary sm" data-action="passport-filter" data-filter="keepsake" ${filter==='keepsake'?'disabled':''}>已收纪念物 ${album.filter(a=>a.keepsakeFound).length}</button></div>
 <div class="travel-passport">${filtered.map(a=>{
  const tierSet=new Set(a.starTiers||(a.bestStar?[a.bestStar]:[]));
  const tierTrack=a.visits?`<span class="passport-star-slots" aria-label="已收集相片星级">${[1,2,3].map(n=>`<b class="${tierSet.has(n)?'lit':'dim'}">${'★'.repeat(n)}</b>`).join('')}</span>`:'';
  return `<${a.visits?'button':'div'} class="passport-place ${a.visits?'visited':'locked'}" ${a.visits?'data-action="trip-letter" data-id="'+a.tripId+'"':''}>${postcardScene(a.id,{locked:!a.visits})}<strong>${a.visits?esc(a.place):'尚未到访'}</strong>${tierTrack}<small>${a.visits?esc(a.stamp)+' · 来过 '+a.visits+' 次':''}</small><small>${a.visits?(a.keepsakeFound?keepsakeIcon(a.id)+esc(KEEPSAKES[a.id].items[KEEPSAKES[a.id].answer]):'有一条纪念物线索'):'待采集印章'}</small></${a.visits?'button':'div'}>`;
 }).join('')}</div>`;
}

export function journalIntro(t,esc){
 const h=t.history?.[0];
 return (t.roadLetter&&t.away?'<details class="road-letter" open><summary>途中来信</summary><p>'+esc(t.roadLetter.text)+'</p><small>同步存放在信箱中。</small></details>':!t.away&&h?'<div class="travel-return"><div><strong>小伙伴回来了</strong><small>从 '+esc(h.destination)+' 寄回一张 '+('★'.repeat(h.starRank||1))+' 明信片。</small></div><button class="btn secondary sm" data-action="trip-letter" data-id="'+h.id+'">拆开明信片</button></div>':'')+(t.pendingGifts?.length?'<p class="travel-pending">还有 '+t.pendingGifts.length+' 份旅行礼物待领取。<button class="text-btn" data-action="trip-letter" data-id="'+t.pendingGifts[0].tripId+'">去看看 →</button></p>':'');
}

export function routePicker(weekly,esc){
 const choices=weekly?.choices||[];
 const note=weekly?.used?'本周指定目的地已用完，下周刷新。':choices.length?'本周已打卡满 3 天，可指定一次目的地。':`本周已打卡 ${Math.min(3,weekly?.days||0)} / 3 天，满 3 天可指定一次目的地。`;
 const routes=TRAVEL_ROUTES.concat(choices.map(({id,place})=>['wish:'+id,place]));
 return `<fieldset class="travel-route-picker"><legend>这趟想怎么走？</legend>${routes.map(([id,label])=>`<label><input type="radio" name="route" value="${esc(id)}" ${id==='auto'?'checked':''}><span>${esc(label)}</span></label>`).join('')}</fieldset><p class="field-help">${note}</p><p id="travel-route-preview" class="field-help" aria-live="polite"></p>`;
}

function keepsake(h,canAct,esc){
 const clue=KEEPSAKES[h.placeId];if(!clue)return '';
 return `<section class="keepsake-pocket"><h3>${h.keepsakeFound?'已收入纪念柜':'旅途纪念物 · 猜一猜'}</h3><p>${esc(clue.clue)}</p>${h.keepsakeFound?'<div class="keepsake-found-row"><strong class="keepsake-found">'+keepsakeIcon(h.placeId)+esc(clue.items[clue.answer])+'</strong>'+(canAct?'<button type="button" class="btn secondary sm" data-action="cottage-shelf">摆上小屋窗台 →</button>':'')+'</div>':canAct?`<div class="travel-quiz-options">${clue.items.map((item,i)=>`<button class="btn secondary sm" data-action="trip-keepsake" data-index="${i}">${esc(item)}</button>`).join('')}</div><small id="keepsake-feedback" role="status">根据线索猜猜这次带回的是哪一件。</small>`:'<small>等小伙伴的主人来揭晓。</small>'}</section>`;
}

export function postcardContents(h,s,canAct,esc,actions){
 const k=h.knowledge;
 const starLabel=STAR_LABELS[h.starRank||1]||STAR_LABELS[1];
 const candid=CANDID_NOTES[h.candidMoment]||null;
 const badges=[
  starLabel,
  ...(h.letterBadge?[stripEmoji(h.letterBadge)]:[]),
  MOOD_LABELS[h.mood]||MOOD_LABELS.day,
  ...(candid?[candid.badge]:[]),
  ...(h.dyeBadge?['采集 '+stripEmoji(h.dyeBadge)]:[]),
  ...(h.buddyPet?['与 '+h.buddyPet.ownerName+' 的伙伴同框']:[]),
  ...(h.blessing?[stripEmoji(h.blessing.charmBadge)]:[]),
  ...(h.combos||[]).map(stripEmoji),
  ...(h.cameo?['偶遇当地生灵']:[])
 ].filter(Boolean);
 const canShare=canAct&&!s?.space?.personal;
 const postDate=new Date(h.returnAt||Date.now()).toLocaleDateString('zh-CN',{year:'numeric',month:'2-digit',day:'2-digit'});
 const coordText=geoCoordFor(h.placeId);
 const variantBar=h.variants?.length>1?`<div class="postcard-variants-bar"><span>本站相册珍藏（已收录 ${h.variants.length} 张）</span><div class="variant-pills">${h.variants.map(v=>`<button type="button" class="chip ${v.id===h.id?'active':''}" data-action="trip-letter" data-id="${esc(v.id)}">${'★'.repeat(v.starRank||1)} · ${esc(MOOD_LABELS[v.mood]||'晴日')}</button>`).join('')}</div></div>`:'';
 return `<div class="wax-seal-banner" id="active-wax-banner">
   <div class="wax-seal-info">
    ${waxSealSvg()}
    <div><strong>来自「${esc(h.destination)}」的远行明信片</strong><small>${esc(coordText)} · ${esc(postDate)}</small></div>
   </div>
   <button type="button" class="btn secondary sm" data-action="unseal-postcard">拆开看信</button>
  </div>
  ${variantBar}
  <div class="postcard-flip-wrap" id="active-postcard-wrap">
   <div class="postcard-flipper" id="active-postcard-flipper">
    <div class="postcard-face postcard-front">
     ${postcardPicture(h)}
     ${candid?`<p class="candid-caption">${esc(candid.caption)}</p>`:''}
     <div class="postcard-front-bar">
      <span>${esc(h.destination)} · ${esc(coordText)}</span>
      <button type="button" class="text-btn" data-action="postcard-flip">翻到背面看信 ↻</button>
     </div>
    </div>
    <div class="postcard-face postcard-back">
     <div class="postal-back-head">
      <div class="postal-recipient">
       <span class="postal-title">POSTCARD</span>
       <strong>寄给：小屋主人</strong>
       <small>${esc(h.destination)} · ${esc(coordText)} · ${esc(postDate)}</small>
      </div>
      ${postalStampSvg(h.placeId)}
     </div>
     <div class="postal-handwriting">
      <p class="mail-letter">${esc(h.story)}</p>
      ${h.postscript?`<div class="travel-postscript"><strong>收到你回信后的小插曲</strong><p>${esc(h.postscript)}</p></div>`:''}
      ${h.blessing?`<p class="postal-blessing-note">${esc(h.blessing.senderName)} 的护身寄语：「${esc(h.blessing.note)}」</p>`:''}
     </div>
     <div class="postcard-front-bar">
      <small>归来 +${h.xp} 经验${h.tailwindCount?`（含 ${h.tailwindCount} 次顺风）`:''}</small>
      <button type="button" class="text-btn" data-action="postcard-flip">↺ 翻回正面</button>
     </div>
    </div>
   </div>
  </div>
  <p class="postcard-meta-line">${badges.map(b=>`<span>${esc(b)}</span>`).join('<i aria-hidden="true">·</i>')}</p>
  <div class="postcard-story-summary"><p class="mail-letter">${esc(h.story)}</p>${h.postscript?`<div class="travel-postscript"><strong>收到你回信后的小插曲</strong><p>${esc(h.postscript)}</p></div>`:''}</div>
  <p class="field-help">归来获得 ${h.xp} 经验。${canShare?(h.shared?' <span>· 已分享给小屋伙伴</span>':` <button type="button" class="text-btn" data-action="trip-share" data-id="${esc(h.id)}">分享给小屋伙伴 ↗</button>`):''}</p>
  ${keepsake(h,canAct,esc)}
  ${h.hasGift?`<div class="travel-letter-gift"><span><strong>${esc(h.giftTitle||'旅行礼物')}</strong><small>${h.claimed?'已领取':'与信箱为同一份礼物，领取一次即可。'}</small></span>${!h.claimed&&canAct?'<button class="btn sm" data-action="trip-gift" data-id="'+h.id+'" data-mail="'+h.mailId+'">收下礼物</button>':''}</div>`:''}
  ${k?`<section class="travel-knowledge"><span class="pet-eyebrow">当地见闻</span><h3>${esc(k.stamp)}</h3><p>${esc(k.fact)}</p><details class="travel-quiz"><summary>小问答：${esc(k.question)}</summary><div class="travel-quiz-options">${k.choices.map((c,i)=>'<button class="btn secondary sm" data-action="trip-quiz" data-index="'+i+'">'+esc(c)+'</button>').join('')}</div><p id="travel-quiz-feedback" aria-live="polite">随手猜一猜，不计分。</p></details></section>`:''}
  ${/^https:\/\/whc\.unesco\.org\/en\/list\/\d+\/$/.test(h.source||'')?'<p><a href="'+esc(h.source)+'" target="_blank" rel="noopener">资料来源：UNESCO ↗</a></p>':''}
  ${canAct?`<form id="travel-memory-form" data-id="${h.id}"><label class="field-label" for="travel-memory">我的旅行笔记</label><textarea id="travel-memory" name="memory" maxlength="240" rows="3" placeholder="写下想记住的一两句话。">${esc(h.memory)}</textarea><p class="field-help">选填，最多 240 字，保存在这张明信片上。</p>${actions('保存笔记')}</form>`:h.memory?'<div class="travel-memory"><strong>伙伴的笔记</strong><p>'+esc(h.memory)+'</p></div>':''}
  ${k?`<div class="travel-practice"><strong>延伸小练习</strong><p>${esc(k.practice)}</p><small>预计 ${k.minutes} 分钟 · 完成后按本屋规则计分</small>${h.practiceTask?'<p class="subtext">已加入计划'+(h.practiceTask.archived?'（已归档）':'')+'，同一趟不重复添加。</p>':canAct?'<button class="btn secondary sm" data-action="trip-practice" data-id="'+h.id+'">加入今日计划 →</button>':''}</div>`:''}`;
}
