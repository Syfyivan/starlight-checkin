import {postcardScene,mysteryJourneyScroll} from './travel-art.js';
import {postcardPicture,journalIntro,routePicker} from './travel-journal.js';
import {artwork} from './illustrations.js';
import {PET_ITEMS,SUPPLY_TRAITS} from './pet-catalog.js';
import {buildFieldLogs} from './travel-notes.js';
import {petPortrait} from './pets.js';

export function travelScene(placeId='great-wall',opts={}){return postcardScene(placeId,opts);}

function hasLocalPomodoroCredit(trip){
 if(trip?.pomoTailwindUsed||typeof localStorage==='undefined')return false;
 try{
  const scope=new URL('.',location.href).pathname;
  const raw=JSON.parse(localStorage.getItem('starlight:pomodoro:v2:'+scope)||'null');
  return !!(raw&&(raw.completed>0||raw.harvested));
 }catch{return false;}
}

function midwayChoiceBox(trip,ratio,canAct,esc){
 if(!trip?.choices?.length)return '';
 if(trip.choiceId){
  const chosen=trip.choices.find(c=>c.id===trip.choiceId);
  return `<div class="midway-choice-card chosen"><strong>已回信</strong><p>你建议它：「${esc(chosen?.label||'好好看风景')}」。归来明信片会按这条小路来画。</p></div>`;
 }
 if(!canAct)return '';
 if(ratio<0.3){
  return `<div class="midway-choice-card waiting"><strong>半程奇遇信鸽正在赶路</strong><p>小伙伴刚出发不久，走过约三分之一路程后，会从岔路口寄来一封小信。</p></div>`;
 }
 return `<div class="midway-choice-card"><strong>前面遇到岔路口（选填 · +12 经验）</strong><p>给它回一句建议，归来明信片的取景和光线会跟着变：</p><div class="travel-quiz-options">${trip.choices.map(c=>`<button type="button" class="btn secondary sm" data-action="trip-choice" data-choice="${esc(c.id)}">${esc(c.label)}</button>`).join('')}</div><small>不选也没关系，它会按自己的节奏慢慢逛回来。</small></div>`;
}

function tailwindCard(t,canAct,esc){
 const tw=t.tailwind,trip=t.trip;
 if(!trip||!canAct)return '';
 const used=tw?.used??trip.tailwindCount??0;
 const max=tw?.max??3;
 const pomoReady=!tw?.pomoUsed&&hasLocalPomodoroCredit(trip);
 const avail=(tw?.available??0)+(pomoReady?1:0);
 return `<div class="tailwind-card">
  <div>
   <strong>专注顺风应援（${used} / ${max}）</strong>
   <p>${used>=max?'顺风已经送满，小伙伴正往回赶。':avail>0?'今天有完成计划或专注记录，送一阵顺风可提前 1.5 小时回家、+10 经验，并带回当地风物。':'今天每完成 1 项计划、任务计时满 10 分钟或做完 1 轮番茄钟，就能送 1 次顺风。'}</p>
  </div>
  <button type="button" class="btn sm" data-action="trip-tailwind" ${avail>0&&used<max?'':'disabled'}>${used>=max?'已满格':avail>0?'送一阵顺风':'先去打卡'}</button>
 </div>`;
}

function partnerBlessingBanner(s,t,canAct,esc){
 const activeBless=t.trip?.blessing||t.pendingBlessing;
 const isPartnerView=!canAct&&s.space&&!s.space.personal&&s.space.status==='active'&&!s.space.isSelf;
 if(activeBless){
  return `<div class="blessing-banner"><span><strong>${esc(activeBless.senderName)} 放的护身符：</strong>「${esc(activeBless.note)}」</span></div>`;
 }
 if(isPartnerView){
  return `<div class="blessing-banner partner-offer"><span>可以悄悄给小伙伴塞一枚护身符（归来 +15 经验）</span><button type="button" class="btn secondary sm" data-action="trip-blessing-open">放一枚护身符</button></div>`;
 }
 return '';
}

function footstepsLog(trip,ratio,esc){
 if(!trip)return '';
 const logs=buildFieldLogs({
  placeId:trip.placeId,
  route:trip.route,
  form:trip.pet?.form||'nuonuo-seal',
  equipped:trip.pet?.equipped||{},
  supplies:trip.supplies||[],
  seed:1,
  ratio,
  tailwindCount:trip.tailwindCount||0,
  choiceLabel:trip.choiceLabel||''
 });
 return `<div class="field-logs-box"><strong>旅途实时脚印手账</strong><ol class="field-logs-list">${logs.map(l=>`<li><span>${esc(l.tag)}</span><p>${esc(l.text)}</p></li>`).join('')}</ol></div>`;
}

export function travelPanel(s,canAct,esc){
 const t=s.travel||{},r=s.growthRules||{enabled:false};
 if(!s.pet?.owned)return '<section class="panel travel-home"><h2>出门旅行</h2><p>在奖池领回小伙伴并完成孵化后，就可以打包出发。</p><button class="btn secondary" data-action="pet-section" data-section="home">回宠物小屋</button></section>';
 if(s.pet.growth?.isEgg)return '<section class="panel travel-home"><h2>破壳以后，再一起出发</h2><p class="subtext">小伙伴还在蛋里。先喂口粮积攒经验，孵化后再打包出发。</p></section>';
 const trip=t.trip,last=t.history?.[0];
 const serverNow=s.serverNow??Date.now();
 const ratio=trip?Math.max(0,Math.min(1,(serverNow-trip.departure)/Math.max(1,trip.returnAt-trip.departure))):0;
 const completedThemes=(t.themedRoutes||[]).filter(x=>x.completed).length;
 const mysteryActive=t.away&&ratio<0.65&&!trip?.choiceId;
 const mapArt=t.away&&mysteryActive
  ?mysteryJourneyScroll({climate:trip?.climate||'garden',mood:trip?.mood||'day',ratio})
  :travelScene(trip?.placeId||last?.placeId,{mood:trip?.mood||last?.mood||'day',cameo:trip?.cameo||last?.cameo||''});
 const mapTitle=t.away?(mysteryActive?'正在路上 · 目的地回来再揭晓':esc(trip.destination)):'下一站去哪儿';
 const mapSub=t.away
  ?(mysteryActive?esc(trip.climateHint||'顺着路标慢慢走着…'):'带着 '+(trip.supplies?.length||1)+' 件行囊，正在写明信片')
  :'口粮决定行程方向，随身用品决定明信片画风';

 return `<section class="panel travel-home"><header class="travel-heading"><div><span class="pet-eyebrow">旅行手账${completedThemes?' · 已集齐 '+completedThemes+' 条路线':''}</span><h2>${t.away?'小伙伴在路上':'出门走一段'}</h2></div><button class="travel-stamp" data-action="travel-passport" aria-label="打开旅行护照和纪念柜">旅行护照 ${t.album?.filter(a=>a.visits).length||0} / ${t.album?.length??'…'} ↗</button></header><div class="travel-map">${mapArt}${t.away?'<div class="travel-pet-marker">'+petPortrait({...trip.pet||s.pet,owned:true},{small:true,staticPose:true})+'<small>'+('★'.repeat(trip.starRank||1))+' 在路上</small></div>':''}<div class="travel-map-label"><strong>${mapTitle}</strong><small>${mapSub}</small></div></div>${partnerBlessingBanner(s,t,canAct(),esc)}${journalIntro(t,esc)}${t.away?`<div class="journey-state"><div><span class="journey-dot"></span><strong>${ratio<.2?'刚刚出发':ratio<.8?'沿途探访':'准备回家'}</strong><small data-travel-countdown></small></div><progress data-travel-progress max="1" value="${ratio}" aria-label="本次旅行时间进度"></progress><div class="journey-facts"><span>归来 +${trip.xp} 经验 · ${'★'.repeat(trip.starRank||1)}</span><span>预计 ${new Date(trip.returnAt).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false})}</span></div><div class="packed-supplies">${(trip.supplies||[]).map(c=>'<span>'+artwork(PET_ITEMS[c.effect]?.art)+'<small>'+esc(c.title)+'</small></span>').join('')}</div>${tailwindCard(t,canAct(),esc)}${footstepsLog(trip,ratio,esc)}${midwayChoiceBox(trip,ratio,canAct(),esc)}<p class="subtext">回来后经验自动入账，明信片会寄进信箱。</p></div>`:`<div class="travel-callout"><div><strong>准备一份行囊</strong><p>挑一份口粮和一件随身用品，半天到三天后带回明信片与当地植物染料。</p></div><button class="btn" data-action="travel-pack" ${canAct()?'':'disabled'}>准备行囊 →</button></div>`}<details class="travel-rules"><summary>旅行说明</summary><p>时长：半天 50% · 一天 30% · 两天 15% · 三天 5%。每到一站首次归来会自动采集当地植物染料。</p><p>日常打卡或计时满 10 分钟可送出顺风应援；双人/家庭小屋的伙伴可放护身符；集齐整条主题路线会解锁纪念装扮与窗外风景。</p></details>${t.history?.length?`<div class="postcard-header"><h3>往期明信片</h3><span>最近 ${t.history.length} 封</span></div><div class="postcard-strip">${t.history.map((h,i)=>`<button class="postcard" data-action="trip-letter" data-id="${h.id}"><span class="postcard-number">NO.${String(i+1).padStart(2,'0')} · ${'★'.repeat(h.starRank||1)}</span>${postcardPicture(h)}<strong>${esc(h.destination)}</strong><small>${new Date(h.returnAt).toLocaleDateString('zh-CN')} · +${h.xp} 经验</small><span class="postcard-footer">${h.hasGift&&!h.claimed?'有礼物待收下':'打开明信片'} ↗</span></button>`).join('')}</div>`:''}${r.enabled&&!s.space?.personal?`<p class="growth-mail-note">每累计 ${r.step} 经验，信箱会收到一份阶段礼物。<small>一次跨越多档时，来信会分批送达。</small></p>`:''}</section>`;
}

export function packingForm(t,esc,actions){
 const supplies=t.supplies||[];
 return `<form id="travel-pack-form" data-week="${esc(t.weekly?.week||'')}"><p class="subtext">挑选一份口粮和一件旅行用品（最多各带 1 件），也可一键打包。</p><div class="backpack-slots"><div data-bag-slot="food"><span>①</span><strong>口粮袋</strong><small>选择口粮</small></div><div data-bag-slot="gear"><span>②</span><strong>随身用品</strong><small>选择用品</small></div></div>${supplies.length?'<button type="button" class="text-btn" data-action="pack-quick">一键打包行囊</button>':''}<div id="travel-strategy-preview" class="strategy-preview-card" aria-live="polite">选好口粮和用品后，这里会显示预计去向和画风。</div>${routePicker(t.weekly,esc)}<div class="packing-catalog">${[['food','选择口粮'],['gear','选择随身用品']].map(([kind,title])=>'<section><h3>'+title+'</h3><div class="packing-options">'+supplies.filter(c=>c.kind===kind).map(c=>{const tr=SUPPLY_TRAITS[c.effect];return `<label class="packing-item"><input type="checkbox" name="supplies" data-kind="${kind}" value="${c.id}">${artwork(PET_ITEMS[c.effect]?.art)}<span><strong>${esc(c.title)}</strong><small>归来 +${c.xp} 经验${tr?' · '+esc(tr.range||tr.lensName||''):''}</small></span></label>`;}).join('')+(supplies.some(c=>c.kind===kind)?'':'<p class="subtext">暂无可用，去宠物小铺兑换。</p>')+'</div></section>').join('')}</div><p id="travel-xp-preview" class="score-preview" aria-live="polite">选好行囊后显示预计经验。</p><p class="field-help">确认出发后才消耗所选卡片。</p>${t.canDepart?actions('确认出发'):'<p class="subtext">'+esc(t.blocked||'')+'</p><button type="button" class="btn" data-action="pet-shop">去宠物小铺</button>'}</form>`;
}
