import {postcardScene,postcardForeground,postalStampSvg,keepsakeIcon,ssrOverlaySvg} from './travel-art.js';
import {petPortrait} from './pets.js';
import {HEIRLOOM_OUTFITS,COTTAGE_THEMES} from './pet-catalog.js';
import {KEEPSAKES,THEMED_ROUTES,TRAVEL_ROUTES} from './travel-notes.js';

const MOOD_LABELS={dawn:'🌅 晨曦微光',day:'☀️ 晴朗午后',dusk:'🌇 落日琥珀',night:'🌌 星垂夜幕'};
const STAR_LABELS={1:'★ 旅途留影',2:'★★ 奇遇佳片',3:'★★★ SSR 星夜闪耀异画'};
const CANDID_NOTES={
 sneeze:{badge:'🎞️ 胶片抓拍 · 打喷嚏瞬间',caption:'刚对好焦它就被山风吹得打了个小喷嚏，胡须都抖成了一团小绒花！'},
 snack_back:{badge:'🎞️ 胶片抓拍 · 贪吃圆背影',caption:'快门抓拍到它趁没人注意、捧着小点心偷啃一口的圆滚滚背影！'},
 close_nose:{badge:'🎞️ 胶片抓拍 · 好奇贴镜头',caption:'倒计时还没结束，它好奇地把湿漉漉的小鼻尖凑到了镜头最前面！'}
};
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
  <span class="postcard-star-badge rank-${rank}" aria-label="明信片星级 ${stars}">${rank>=3?'✦ SSR · '+stars:stars}</span>
 </div>`;
}

export function passport(t,esc,filter='all'){
 const album=t.album||[];
 const routes=(t.themedRoutes||THEMED_ROUTES.map(r=>({...r,done:r.places.filter(id=>album.find(a=>a.id===id)?.visits).length,total:r.places.length})));
 const filtered=filter==='visited'?album.filter(a=>a.visits):filter==='keepsake'?album.filter(a=>a.keepsakeFound):album;
 return `<div class="themed-routes-box"><h3>主题探索集章与传世加冕礼 · ${routes.filter(r=>r.done===r.total).length} / ${routes.length} 枚印章</h3><div class="themed-routes-grid">${routes.map(r=>{
  const heirloom=Object.values(HEIRLOOM_OUTFITS).find(h=>h.routeId===r.id);
  const windowView=COTTAGE_THEMES.find(w=>w.routeId===r.id);
  const rewardText=[heirloom?`礼装「${heirloom.name}」`:'',windowView?`窗景「${windowView.name}」`:''].filter(Boolean).join(' ＋ ');
  return `<div class="route-stamp-card ${r.done===r.total?'completed':''}"><strong>${esc(r.name)}</strong><span>${esc(r.badge)}</span><small>${r.done} / ${r.total} 站${r.done===r.total?' · 已集齐加冕 ✓':''}</small>${rewardText?`<small class="route-reward-note">${r.done===r.total?'🎁 已解锁：':'🔒 满章礼：'}${esc(rewardText)}</small>`:''}</div>`;
 }).join('')}</div></div>
 <h3>世界足迹与立体珍玩柜 · ${album.filter(a=>a.keepsakeFound).length} / ${album.length}</h3>
 <p class="subtext">点开去过的地方可 180° 翻转查看明信片邮戳、猜旅行口袋珍玩；每站还可采集地域植物染料，满章直接解锁传世礼装与真景木窗。</p>
 <div class="reward-tools passport-filters"><button type="button" class="btn secondary sm" data-action="passport-filter" data-filter="all" ${filter==='all'?'disabled':''}>全部 ${album.length}</button><button type="button" class="btn secondary sm" data-action="passport-filter" data-filter="visited" ${filter==='visited'?'disabled':''}>已抵达 ${album.filter(a=>a.visits).length}</button><button type="button" class="btn secondary sm" data-action="passport-filter" data-filter="keepsake" ${filter==='keepsake'?'disabled':''}>已收珍玩 ${album.filter(a=>a.keepsakeFound).length}</button></div>
 <div class="travel-passport">${filtered.map(a=>{
  const tierSet=new Set(a.starTiers||(a.bestStar?[a.bestStar]:[]));
  const tierTrack=a.visits?`<span class="passport-star-slots" aria-label="已收集相片星级">${[1,2,3].map(n=>`<b class="${tierSet.has(n)?'lit':'dim'}">${'★'.repeat(n)}</b>`).join('')}</span>`:'';
  return `<${a.visits?'button':'div'} class="passport-place ${a.visits?'visited':'locked'}" ${a.visits?'data-action="trip-letter" data-id="'+a.tripId+'"':''}>${postcardScene(a.id,{locked:!a.visits})}<strong>${a.visits?esc(a.place):'等待一场偶遇'}</strong>${tierTrack}<small>${a.visits?esc(a.stamp)+' · 来过 '+a.visits+' 次':''}</small><small>${a.visits?(a.keepsakeFound?keepsakeIcon(a.id)+esc(KEEPSAKES[a.id].items[KEEPSAKES[a.id].answer]):'有一条珍玩线索'):'尚未抵达 · 神秘轮廓'}</small></${a.visits?'button':'div'}>`;
 }).join('')}</div>`;
}

export function journalIntro(t,esc){
 const h=t.history?.[0];
 return (t.roadLetter&&t.away?'<details class="road-letter" open><summary>途中来信 · 小伙伴惦记着你</summary><p>'+esc(t.roadLetter.text)+'</p><small>虚构的宠物旅行故事，也已放进信箱。</small></details>':!t.away&&h?'<div class="travel-return"><div><strong>欢迎回家，小旅行家</strong><small>从 '+esc(h.destination)+' 带回了 '+('★'.repeat(h.starRank||1))+' 新见闻。</small></div><button class="btn secondary sm" data-action="trip-letter" data-id="'+h.id+'">拆开火漆来信</button></div>':'')+(t.pendingGifts?.length?'<p class="travel-pending">还有 '+t.pendingGifts.length+' 份旅行礼物没收下。<button class="text-btn" data-action="trip-letter" data-id="'+t.pendingGifts[0].tripId+'">去看看 →</button></p>':'');
}

export function routePicker(weekly,esc){
 const choices=weekly?.choices||[];
 const note=weekly?.used?'这周的指定地点已用过，下周再相约。':choices.length?'这周打卡满三天啦，可以指定一次目的地。':`本周已打卡 ${Math.min(3,weekly?.days||0)} / 3 天，满三天可指定一次目的地。`;
 const routes=TRAVEL_ROUTES.concat(choices.map(({id,place})=>['wish:'+id,place]));
 return `<fieldset class="travel-route-picker"><legend>这趟想怎么走？</legend>${routes.map(([id,label])=>`<label><input type="radio" name="route" value="${esc(id)}" ${id==='auto'?'checked':''}><span>${esc(label)}</span></label>`).join('')}</fieldset><p class="field-help">${note}</p><p id="travel-route-preview" class="field-help" aria-live="polite"></p>`;
}

function keepsake(h,canAct,esc){
 const clue=KEEPSAKES[h.placeId];if(!clue)return '';
 return `<section class="keepsake-pocket"><h3>${h.keepsakeFound?'已收入立体珍玩柜':'翻翻旅行口袋 · 猜手作珍玩'}</h3><p>${esc(clue.clue)}</p>${h.keepsakeFound?'<div class="keepsake-found-row"><strong class="keepsake-found">'+keepsakeIcon(h.placeId)+esc(clue.items[clue.answer])+'</strong>'+(canAct?'<button type="button" class="btn secondary sm" data-action="cottage-shelf">摆上小屋窗台 →</button>':'')+'</div>':canAct?`<div class="travel-quiz-options">${clue.items.map((item,i)=>`<button class="btn secondary sm" data-action="trip-keepsake" data-index="${i}">${esc(item)}</button>`).join('')}</div><small id="keepsake-feedback" role="status">根据线索猜猜它亲手做的是哪一件立体珍玩？</small>`:'<small>等小伙伴的主人来揭晓。</small>'}</section>`;
}

export function postcardContents(h,s,canAct,esc,actions){
 const k=h.knowledge;
 const starLabel=STAR_LABELS[h.starRank||1]||STAR_LABELS[1];
 const candid=CANDID_NOTES[h.candidMoment]||null;
 const badges=[
  starLabel,
  ...(h.letterBadge?[h.letterBadge]:[]),
  MOOD_LABELS[h.mood]||MOOD_LABELS.day,
  ...(candid?[candid.badge]:[]),
  ...(h.dyeBadge?['🎨 采集 '+h.dyeBadge]:[]),
  ...(h.buddyPet?['🐾 与 '+h.buddyPet.ownerName+' 的伙伴偶遇同框']:[]),
  ...(h.blessing?[h.blessing.charmBadge]:[]),
  ...(h.combos||[]),
  ...(h.cameo?['🦌 当地生灵入镜']:[])
 ];
 const canShare=canAct&&!s?.space?.personal;
 const postDate=new Date(h.returnAt||Date.now()).toLocaleDateString('zh-CN',{year:'numeric',month:'2-digit',day:'2-digit'});
 const coordText=geoCoordFor(h.placeId);
 const variantBar=h.variants?.length>1?`<div class="postcard-variants-bar"><span>📷 本站相册珍藏（已收录 ${h.variants.length} 张）：</span><div class="variant-pills">${h.variants.map(v=>`<button type="button" class="chip ${v.id===h.id?'active':''}" data-action="trip-letter" data-id="${esc(v.id)}">${'★'.repeat(v.starRank||1)} · ${esc((MOOD_LABELS[v.mood]||'').slice(0,5))}</button>`).join('')}</div></div>`:'';
 return `<div class="wax-seal-banner" id="active-wax-banner">
   <div class="wax-seal-info">
    ${waxSealSvg()}
    <div><strong>来自「${esc(h.destination)}」的火漆远行信</strong><small>经纬邮戳 ${esc(coordText)} · ${esc(postDate)}</small></div>
   </div>
   <button type="button" class="btn secondary sm" data-action="unseal-postcard">🕯️ 轻启火漆印并翻看手写信</button>
  </div>
  ${variantBar}
  <div class="postcard-flip-wrap">
   <div class="postcard-flipper" id="active-postcard-flipper">
    <div class="postcard-face postcard-front">
     ${postcardPicture(h)}
     ${candid?`<p class="candid-caption">${esc(candid.caption)}</p>`:''}
     <div class="postcard-front-bar">
      <span>📍 ${esc(h.destination)} · ${esc(coordText)}</span>
      <button type="button" class="btn secondary sm" data-action="postcard-flip">↻ 180° 翻转看邮票与手写信</button>
     </div>
    </div>
    <div class="postcard-face postcard-back">
     <div class="postal-back-head">
      <div class="postal-recipient">
       <span class="postal-title">POSTCARD · 绘本远行手札</span>
       <strong>寄给：认真生活的你</strong>
       <small>${esc(h.destination)} · ${esc(coordText)} · 邮戳 ${esc(postDate)}</small>
      </div>
      ${postalStampSvg(h.placeId)}
     </div>
     <div class="postal-handwriting">
      <p class="mail-letter">${esc(h.story)}</p>
      ${h.postscript?`<div class="travel-postscript"><strong>💌 收到你回信后的专属奇遇</strong><p>${esc(h.postscript)}</p></div>`:''}
      ${h.blessing?`<p class="postal-blessing-note">${esc(h.blessing.charmBadge)} 来自 ${esc(h.blessing.senderName)} 的护身寄语：「${esc(h.blessing.note)}」</p>`:''}
     </div>
     <div class="postcard-front-bar">
      <small>归来获得 +${h.xp} 经验${h.tailwindCount?`（含 ${h.tailwindCount} 次顺风应援）`:''}</small>
      <button type="button" class="btn secondary sm" data-action="postcard-flip">↺ 翻回明信片正面合照</button>
     </div>
    </div>
   </div>
  </div>
  <div class="postcard-tags">${badges.map(b=>`<span class="set-pill">${esc(b)}</span>`).join('')}</div>
  <div class="postcard-story-summary"><p class="mail-letter">${esc(h.story)}</p>${h.postscript?`<div class="travel-postscript"><strong>💌 收到你回信后的旅途彩蛋</strong><p>${esc(h.postscript)}</p></div>`:''}</div>
  <p class="field-help">虚构的宠物旅行故事 · 归来已获得 ${h.xp} 经验。${canShare?(h.shared?' <span>· 已抄送给小屋伙伴 ✓</span>':` <button type="button" class="text-btn" data-action="trip-share" data-id="${esc(h.id)}">把明信片抄送给小屋伙伴 ↗</button>`):''}</p>
  ${keepsake(h,canAct,esc)}
  ${h.hasGift?`<div class="travel-letter-gift"><span><strong>${esc(h.giftTitle||'一份旅行小礼物')}</strong><small>${h.claimed?'已经收好啦':'和信箱是同一份礼物，只需领取一次。'}</small></span>${!h.claimed&&canAct?'<button class="btn sm" data-action="trip-gift" data-id="'+h.id+'" data-mail="'+h.mailId+'">收下礼物</button>':''}</div>`:''}
  ${k?`<section class="travel-knowledge"><span class="pet-eyebrow">捎给你的小知识</span><h3>${esc(k.stamp)}</h3><p>${esc(k.fact)}</p><details class="travel-quiz"><summary>猜一猜：${esc(k.question)}</summary><div class="travel-quiz-options">${k.choices.map((c,i)=>'<button class="btn secondary sm" data-action="trip-quiz" data-index="'+i+'">'+esc(c)+'</button>').join('')}</div><p id="travel-quiz-feedback" aria-live="polite">只是一起想一想，答错也没有关系，不计分。</p></details></section>`:''}
  ${/^https:\/\/whc\.unesco\.org\/en\/list\/\d+\/$/.test(h.source||'')?'<p><a href="'+esc(h.source)+'" target="_blank" rel="noopener">小知识来源：UNESCO ↗</a></p>':''}
  ${canAct?`<form id="travel-memory-form" data-id="${h.id}"><label class="field-label" for="travel-memory">我记住的一件小事</label><textarea id="travel-memory" name="memory" maxlength="240" rows="3" placeholder="写一句发现，给这张明信片加上你的声音。">${esc(h.memory)}</textarea><p class="field-help">选填，最多 240 字；记在这间小屋的明信片里。</p>${actions('保存小发现')}</form>`:h.memory?'<div class="travel-memory"><strong>伙伴的小发现</strong><p>'+esc(h.memory)+'</p></div>':''}
  ${k?`<div class="travel-practice"><strong>把好奇心带回今天</strong><p>${esc(k.practice)}</p><small>预计 ${k.minutes} 分钟 · 完成后按本屋规则计分</small>${h.practiceTask?'<p class="subtext">已加入计划'+(h.practiceTask.archived?'（已归档）':'')+'，同一趟不重复添加。</p>':canAct?'<button class="btn secondary sm" data-action="trip-practice" data-id="'+h.id+'">安排一个小计划 →</button>':''}</div>`:''}`;
}
