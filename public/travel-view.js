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
  return `<div class="midway-choice-card chosen"><strong>📮 已寄出旅途奇遇便签</strong><p>你建议它：「${esc(chosen?.label||'好好看风景')}」。归来明信片将切换专属机位构图、升星并附赠默契经验！</p></div>`;
 }
 if(!canAct)return '';
 if(ratio<0.3){
  return `<div class="midway-choice-card waiting"><strong>🕊️ 半程奇遇信鸽正在赶路</strong><p>小伙伴正沿着林间小站与渡口慢慢往前走，等走过约三分之一路程后，就会从分岔路口给你寄来专属奇遇抉择！</p></div>`;
 }
 return `<div class="midway-choice-card"><strong>📮 半程分岔路口奇遇抉择（可选 · 额外 +12 经验 & 明信片升星）</strong><p>它在前方发来传讯，不同选择将直接改变归来明信片的取景构图与时辰光影，甚至暴击解锁 ★★★ 星夜闪耀异画：</p><div class="travel-quiz-options">${trip.choices.map(c=>`<button type="button" class="btn secondary sm" data-action="trip-choice" data-choice="${esc(c.id)}">${esc(c.label)}</button>`).join('')}</div><small>不选也没关系，它会顺着自己的小性格慢慢逛回来。</small></div>`;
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
   <strong>✨ 专注顺风应援（已点亮 ${used} / ${max} 次）</strong>
   <p>${used>=max?'本次旅途顺风已满格，小伙伴正满载风物好礼轻快往回赶！':avail>0?`今日已完成计划、专注计时或番茄钟，现在可点亮顺风祝福：归程缩短 1.5 小时、+10 经验、明信片升星，且必定带回远方风物好礼！`:`今天每完成 1 项计划、任务计时满 10 分钟或收获 1 轮番茄钟，就能给它送 1 次顺风应援（彻底告别空手而归）。`}</p>
  </div>
  <button type="button" class="btn sm" data-action="trip-tailwind" ${avail>0&&used<max?'':'disabled'}>${used>=max?'顺风满格 ✓':avail>0?'✨ 送出顺风应援':'去打卡蓄力'}</button>
 </div>`;
}

function partnerBlessingBanner(s,t,canAct,esc){
 const activeBless=t.trip?.blessing||t.pendingBlessing;
 const isPartnerView=!canAct&&s.space&&!s.space.personal&&s.space.status==='active'&&!s.space.isSelf;
 if(activeBless){
  return `<div class="blessing-banner">${esc(activeBless.charmBadge)} <span><strong>来自 ${esc(activeBless.senderName)} 的旅途护身符：</strong>「${esc(activeBless.note)}」</span></div>`;
 }
 if(isPartnerView){
  return `<div class="blessing-banner partner-offer"><span>💌 作为小屋支持伙伴，你可以悄悄给小伙伴塞一枚「旅途护身符」（+15 经验 & 明信片升星）</span><button type="button" class="btn secondary sm" data-action="trip-blessing-open">塞一枚护身符</button></div>`;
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
 return `<div class="field-logs-box"><strong>🐾 旅途实时脚印手账</strong><ol class="field-logs-list">${logs.map(l=>`<li><span>${esc(l.tag)}</span><p>${esc(l.text)}</p></li>`).join('')}</ol></div>`;
}

export function travelPanel(s,canAct,esc){
 const t=s.travel||{},r=s.growthRules||{enabled:false};
 if(!s.pet?.owned)return '<section class="panel travel-home"><h2>第一封旅行手账</h2><p>在奖池遇见小伙伴，带它回家孵化，就能一起准备第一次旅行。</p><button class="btn secondary" data-action="pet-section" data-section="home">回宠物小屋</button></section>';
 if(s.pet.growth?.isEgg)return '<section class="panel travel-home"><h2>破壳以后，再一起看世界</h2><p class="subtext">小伙伴正在蛋里慢慢长大。现在可以喂口粮积攒经验，孵化后再打包出发。</p></section>';
 const trip=t.trip,last=t.history?.[0];
 const serverNow=s.serverNow??Date.now();
 const ratio=trip?Math.max(0,Math.min(1,(serverNow-trip.departure)/Math.max(1,trip.returnAt-trip.departure))):0;
 const completedThemes=(t.themedRoutes||[]).filter(x=>x.completed).length;
 const mysteryActive=t.away&&ratio<0.65&&!trip?.choiceId;
 const mapArt=t.away&&mysteryActive
  ?mysteryJourneyScroll({climate:trip?.climate||'garden',mood:trip?.mood||'day',ratio})
  :travelScene(trip?.placeId||last?.placeId,{mood:trip?.mood||last?.mood||'day',cameo:trip?.cameo||last?.cameo||''});
 const mapTitle=t.away?(mysteryActive?'迷雾远行中 · 目的地待拆信揭晓':esc(trip.destination)):'下一站，会遇见什么呢';
 const mapSub=t.away
  ?(mysteryActive?esc(trip.climateHint||'顺着微风与路标慢慢探索中…'):'带着 '+(trip.supplies?.length||1)+' 件行囊'+(trip.combos?.length?' · '+esc(trip.combos.join(' ')):'')+'，正在写明信片')
  :'口粮决定耐候脚力，装备决定明信片取景镜头与时辰奇遇';

 return `<section class="panel travel-home"><header class="travel-heading"><div><span class="pet-eyebrow">把世界，装进一封绘本小信${completedThemes?' · 已集齐 '+completedThemes+' 枚主题印章':''}</span><h2>${t.away?'小伙伴的远行中':'出门走一小段路'}</h2></div><button class="travel-stamp" data-action="travel-passport" aria-label="打开旅行护照和纪念柜">旅行护照 ${t.album?.filter(a=>a.visits).length||0} / ${t.album?.length??'…'} ↗</button></header><div class="travel-map">${mapArt}${t.away?'<div class="travel-pet-marker">'+petPortrait({...trip.pet||s.pet,owned:true},{small:true,staticPose:true})+'<small>'+('★'.repeat(trip.starRank||1))+' 在路上</small></div>':''}<div class="travel-map-label"><strong>${mapTitle}</strong><small>${mapSub}</small></div></div>${partnerBlessingBanner(s,t,canAct(),esc)}${journalIntro(t,esc)}${t.away?`<div class="journey-state"><div><span class="journey-dot"></span><strong>${ratio<.2?'刚刚出发':ratio<.8?'沿途探访':'准备回家'}</strong><small data-travel-countdown></small></div><progress data-travel-progress max="1" value="${ratio}" aria-label="本次旅行时间进度"></progress><div class="journey-facts"><span>归来 +${trip.xp} 经验 · 预计 ${'★'.repeat(trip.starRank||1)} 明信片</span><span>预计 ${new Date(trip.returnAt).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false})}</span></div><div class="packed-supplies">${(trip.supplies||[]).map(c=>'<span>'+artwork(PET_ITEMS[c.effect]?.art)+'<small>'+esc(c.title)+'</small></span>').join('')}</div>${tailwindCard(t,canAct(),esc)}${footstepsLog(trip,ratio,esc)}${midwayChoiceBox(trip,ratio,canAct(),esc)}<p class="subtext">途中完成日常打卡可点亮顺风应援；归来后自动采集当地植物染料、经验入账，3D 可翻转明信片寄进信箱。</p></div>`:`<div class="travel-callout"><div><strong>先给小伙伴策略打包行囊</strong><p>口粮决定脚力与耐候共鸣，装备决定速写/胶片/露营/夜巡镜头。约半天到三天后，带着三层景深合照与当地染料归来。</p></div><button class="btn" data-action="travel-pack" ${canAct()?'':'disabled'}>准备行囊 →</button></div>`}<details class="travel-rules"><summary>行囊策略、奇遇升星、专注顺风与满章传世礼规则</summary><p>时长与掉落：半天 50% · 一天 30% · 两天 15% · 三天 5%。除风物点心与抽奖机会外，每站首次归来还会免费采集当地天然植物/矿物染料。</p><p>策略出片：热汤/暖可可契合极地高山，便当/小馕契合跨洋丝路；速写本加盖手绘框，露营包解锁篝火前景，提灯解锁星夜秘境。</p><p>三大闭环：① 你在小屋打卡或计时满 10 分钟可点亮「顺风应援」缩短归程并升星；② 双人/家庭伙伴可塞护身符并触发「双宠偶遇同框明信片」；③ 集齐任一主题印章路线，直接解锁传世礼装与木屋真景窗棂！</p></details>${t.history?.length?`<div class="postcard-header"><h3>收集的远方</h3><span>最近 ${t.history.length} 封</span></div><div class="postcard-strip">${t.history.map((h,i)=>`<button class="postcard" data-action="trip-letter" data-id="${h.id}"><span class="postcard-number">POSTCARD · ${String(i+1).padStart(2,'0')} · ${'★'.repeat(h.starRank||1)}</span>${postcardPicture(h)}<strong>${esc(h.destination)}</strong><small>${new Date(h.returnAt).toLocaleDateString('zh-CN')} · +${h.xp} 经验</small><span class="postcard-footer">${h.hasGift&&!h.claimed?'有一份礼物待收下':'翻阅双面明信片'} ↗</span></button>`).join('')}</div>`:''}${r.enabled&&!s.space?.personal?`<p class="growth-mail-note">每跨过 ${r.step} 经验，小信箱会寄来礼物。<small>一次长大很多时，来信会分批送达，不会漏掉。</small></p>`:''}</section>`;
}

export function packingForm(t,esc,actions){
 const supplies=t.supplies||[];
 return `<form id="travel-pack-form" data-week="${esc(t.weekly?.week||'')}"><p class="subtext">口粮决定耐候脚力，旅行用品决定明信片镜头画风（最多各带 1 件）。想省心可点「帮我装一份行囊」。</p><div class="backpack-slots"><div data-bag-slot="food"><span>①</span><strong>口粮袋 · 脚力耐候</strong><small>选一份爱吃的</small></div><div data-bag-slot="gear"><span>②</span><strong>旅行装备 · 取景镜头</strong><small>带一件顺手的</small></div></div>${supplies.length?'<button type="button" class="text-btn" data-action="pack-quick">帮我装一份行囊</button>':''}<div id="travel-strategy-preview" class="strategy-preview-card" aria-live="polite">挑好口粮与装备，即可预览脚力圈、气候共鸣与明信片镜头风格。</div>${routePicker(t.weekly,esc)}<div class="packing-catalog">${[['food','挑一份口粮（决定脚力与气候适应）'],['gear','带一件旅行装备（决定明信片画风镜头）']].map(([kind,title])=>'<section><h3>'+title+'</h3><div class="packing-options">'+supplies.filter(c=>c.kind===kind).map(c=>{const tr=SUPPLY_TRAITS[c.effect];return `<label class="packing-item"><input type="checkbox" name="supplies" data-kind="${kind}" value="${c.id}">${artwork(PET_ITEMS[c.effect]?.art)}<span><strong>${esc(c.title)}</strong><small>归来 +${c.xp} 经验${tr?' · '+esc(tr.range||tr.lensName||''):''}</small></span></label>`;}).join('')+(supplies.some(c=>c.kind===kind)?'':'<p class="subtext">这里还空着，去小铺准备一件吧。</p>')+'</div></section>').join('')}</div><p id="travel-xp-preview" class="score-preview" aria-live="polite">选好行囊，就知道这趟能成长多少。</p><p class="field-help">确认出发才消耗所选卡片。旅途中完成今日打卡可点亮顺风应援，归来自动采集地域染料并寄回双面明信片。</p>${t.canDepart?actions('带好行囊，出发'):'<p class="subtext">'+esc(t.blocked||'')+'</p><button type="button" class="btn" data-action="pet-shop">去小铺准备</button>'}</form>`;
}
