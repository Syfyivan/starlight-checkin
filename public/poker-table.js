const SUITS={c:'♣',d:'♦',h:'♥',s:'♠'};
const SUIT_NAMES={c:'梅花',d:'方块',h:'红桃',s:'黑桃'};
const RANK_LABELS={A:'A',K:'K',Q:'Q',J:'J',T:'10','9':'9','8':'8','7':'7','6':'6','5':'5','4':'4','3':'3','2':'2'};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const HAND_GUIDE=[
  {type:8,name:'同花顺',sample:['9h','8h','7h','6h','5h']},
  {type:7,name:'四条',sample:['As','Ah','Ad','Ac','Ks']},
  {type:6,name:'葫芦',sample:['Ks','Kh','Kd','8c','8s']},
  {type:5,name:'同花',sample:['Ad','Jd','9d','6d','3d']},
  {type:4,name:'顺子',sample:['9s','8h','7d','6c','5s']},
  {type:3,name:'三条',sample:['Qs','Qh','Qd','9c','4s']},
  {type:2,name:'两对',sample:['Js','Jh','7d','7c','As']},
  {type:1,name:'一对',sample:['Ts','Th','Ad','8c','5s']},
  {type:0,name:'高牌',sample:['As','Kd','9h','6c','2s']}
];

function suitVector(suit,cx,cy,size,color){
  const s=size/24;
  const paths={
    h:`<path d="M0 ${7*s} C${-11*s} ${-2*s} ${-13*s} ${-10*s} ${-6*s} ${-10*s} C${-2*s} ${-10*s} 0 ${-6*s} 0 ${-4*s} C0 ${-6*s} ${2*s} ${-10*s} ${6*s} ${-10*s} C${13*s} ${-10*s} ${11*s} ${-2*s} 0 ${7*s}Z" fill="${color}"/>`,
    d:`<path d="M0 ${-11*s} L${9*s} 0 L0 ${11*s} L${-9*s} 0Z" fill="${color}"/>`,
    s:`<path d="M0 ${-11*s} C${9*s} ${-2*s} ${12*s} ${4*s} ${5*s} ${6*s} C${2*s} ${7*s} ${1*s} ${5*s} 0 ${4*s} L${2*s} ${10*s} H${-2*s} L0 ${4*s} C${-1*s} ${5*s} ${-2*s} ${7*s} ${-5*s} ${6*s} C${-12*s} ${4*s} ${-9*s} ${-2*s} 0 ${-11*s}Z" fill="${color}"/>`,
    c:`<g fill="${color}"><circle cx="0" cy="${-5*s}" r="${4.6*s}"/><circle cx="${-5*s}" cy="${1.5*s}" r="${4.6*s}"/><circle cx="${5*s}" cy="${1.5*s}" r="${4.6*s}"/><path d="M0 ${2*s} L${2.4*s} ${10*s} H${-2.4*s}Z"/></g>`
  };
  return `<g transform="translate(${cx} ${cy})">${paths[suit]||paths.s}</g>`;
}

export function renderSvgCard(card,{highlight=false,fresh=false,mini=false}={}){
  const rCode=card[0],sCode=card[1];
  const rank=RANK_LABELS[rCode]||rCode;
  const isRed=sCode==='h'||sCode==='d';
  const ink=isRed?'#bf3934':'#25332f';
  const trim=highlight?'#e8b43b':'#d8ccb4';
  const cls=['svg-playing-card',mini?'mini-card':'',highlight?'best-card':'',fresh?'card-flip':''].filter(Boolean).join(' ');

  let centerArt='';
  if(rCode==='A'){
    centerArt=`<circle cx="50" cy="70" r="23" fill="${isRed?'#f9eee9':'#edf2ee'}" stroke="${isRed?'#e0bfb6':'#c4d0c7'}" stroke-width="1.2"/>${suitVector(sCode,50,70,32,ink)}`;
  }else if(rCode==='K'||rCode==='Q'||rCode==='J'){
    const crown=rCode==='K'
      ?'<path d="M35 66l3-15 6 7 6-11 6 11 6-7 3 15Z" fill="#e5c878" stroke="#7c5f2c" stroke-width="1.5" stroke-linejoin="round"/><path d="M36 69h28" stroke="#7c5f2c" stroke-width="1.6"/>'
      :rCode==='Q'
      ?'<path d="M37 66c3-14 23-14 26 0Z" fill="#ead188" stroke="#7c5f2c" stroke-width="1.5"/><circle cx="50" cy="50" r="3.2" fill="#c97d72" stroke="#7c5f2c" stroke-width="1.1"/><path d="M37 69h26" stroke="#7c5f2c" stroke-width="1.5"/>'
      :'<path d="M40 66c3-14 17-14 20 0Z" fill="#b4cac2" stroke="#48635a" stroke-width="1.5"/><path d="M50 47l5 7-5 3-5-3Z" fill="#e5c878" stroke="#48635a" stroke-width="1.2"/>';
    centerArt=`<rect x="29" y="40" width="42" height="60" rx="5" fill="${isRed?'#faf0ec':'#eef2ef'}" stroke="#d4c5a3" stroke-width="1.2"/>${crown}${suitVector(sCode,50,83,18,ink)}`;
  }else{
    centerArt=`<rect x="30" y="42" width="40" height="56" rx="6" fill="${isRed?'#faf3f0':'#f1f4f2'}" opacity=".72"/>${suitVector(sCode,50,70,28,ink)}`;
  }

  return `<span class="${cls}" aria-label="${SUIT_NAMES[sCode]||''}${rank}">
    <svg viewBox="0 0 100 140" aria-hidden="true">
      <rect x="2" y="2" width="96" height="136" rx="9" fill="#fcfaf2" stroke="${trim}" stroke-width="${highlight?3.5:1.8}"/>
      <rect x="7" y="7" width="86" height="126" rx="5" fill="none" stroke="#ebe3d0" stroke-width="1"/>
      <text x="16" y="27" font-family="Georgia,serif" font-size="19" font-weight="700" text-anchor="middle" fill="${ink}">${rank}</text>
      ${suitVector(sCode,16,40,12.5,ink)}
      ${centerArt}
      <g transform="rotate(180 50 70)">
        <text x="16" y="27" font-family="Georgia,serif" font-size="19" font-weight="700" text-anchor="middle" fill="${ink}">${rank}</text>
        ${suitVector(sCode,16,40,12.5,ink)}
      </g>
    </svg>
  </span>`;
}

function dealerGlyph(id){
  const m={
    seal:'<circle cx="0" cy="1" r="8" fill="none" stroke="#ebd294" stroke-width="1.5"/><circle cx="-3" cy="-1" r="1.2" fill="#ebd294"/><circle cx="3" cy="-1" r="1.2" fill="#ebd294"/><path d="M-2 3q2 2 4 0" fill="none" stroke="#ebd294" stroke-width="1.3"/>',
    owl:'<path d="M-8-5l3 3h10l3-3v10a8 8 0 0 1-16 0Z" fill="none" stroke="#ebd294" stroke-width="1.4" stroke-linejoin="round"/><circle cx="-3.2" cy="1" r="2.2" fill="none" stroke="#ebd294" stroke-width="1.2"/><circle cx="3.2" cy="1" r="2.2" fill="none" stroke="#ebd294" stroke-width="1.2"/><path d="m0 3 1.4 2.2L0 6.5l-1.4-1.3Z" fill="#ebd294"/>',
    fox:'<path d="m-8-7 5 5h6l5-5-1 11-7 5-7-5Z" fill="none" stroke="#ebd294" stroke-width="1.4" stroke-linejoin="round"/><circle cx="-3" cy="2" r="1.2" fill="#ebd294"/><circle cx="3" cy="2" r="1.2" fill="#ebd294"/>'
  };
  return m[id]||'<path d="M0-8 6 0 0 8-6 0Z" fill="none" stroke="#ebd294" stroke-width="1.5"/><circle r="2" fill="#ebd294"/>';
}

export function renderSvgBack(kind='crest'){
  const center=kind==='?'||kind==='弃'||kind==='牌'
    ?`<text x="50" y="76" font-family="Georgia,serif" font-size="16" text-anchor="middle" fill="#f0d99c">${esc(kind)}</text>`
    :`<g transform="translate(50 70)">${dealerGlyph(kind)}</g>`;
  return `<span class="svg-playing-card poker-back-wrap" aria-hidden="true">
    <svg viewBox="0 0 100 140">
      <rect x="2" y="2" width="96" height="136" rx="9" fill="#fcfaf2" stroke="#c9d3cb" stroke-width="1.8"/>
      <rect x="8" y="8" width="84" height="124" rx="5" fill="#294c41" stroke="#85a697" stroke-width="1.2"/>
      <rect x="16" y="16" width="68" height="108" rx="3" fill="none" stroke="#ebd29466" stroke-width="1"/>
      <circle cx="50" cy="70" r="16" fill="#203e35" stroke="#ebd294" stroke-width="1.3"/>
      ${center}
    </svg>
  </span>`;
}

function legacyPokerTable(t){
  const h=t.hand,open=h&&!h.result;
  const button=(move,title,disabled=false,bet=0)=>`<button class="btn secondary sm" data-action="poker-move" data-move="${move}" data-bet="${bet}" ${disabled?'disabled':''}>${title}</button>`;
  const hand=h?`<section class="poker-felt clubhouse-felt"><small>公共牌</small><div class="card-row board-cards">${(h.board||[]).map(c=>renderSvgCard(c)).join('')}${open?renderSvgBack('?')+renderSvgBack('?'):''}</div><p>你的底牌</p><div class="card-row">${(h.player||[]).map(c=>renderSvgCard(c)).join('')}</div><p>系统底牌　${open?'盖牌中':(h.dealer||[]).map(c=>renderSvgCard(c,{mini:true})).join('')}</p>${h.result?`<h3>${esc(h.result)} · ${h.profit>0?'+':''}${h.profit} 筹码</h3>`:`<p>双方各押 ${h.stake} 筹码，轮到你选择。</p>`}</section>`:'';
  return `<p>你有 <strong>${t.chips}</strong> 筹码。</p>${hand}
    <div class="reward-tools">${open?button('show','摊牌')+button('raise','加倍',t.chips<h.stake)+button('fold','弃牌'):
      [2,5,10].map(n=>button('deal','押 '+n+' 发牌',t.chips<n,n)).join('')}</div>
    <div class="reward-tools mt">${button('claim','领 +'+t.dailyChips,!t.canClaim)}${button('exchange','换抽奖',t.chips<t.ticketCost)}</div>`;
}

export function showdownReason(best){
  if(!best?.player||!best?.dealer)return '';
  const {player,dealer}=best;
  if(player.score===dealer.score)return '双方最强五张牌一样大，平分底池；花色不分大小。';
  const winner=player.score>dealer.score?'你':'对手';
  if(player.type!==dealer.type)return `你是${player.name}，对手是${dealer.name}；${winner}的牌型更大。`;
  // rankFive encodes the category followed by five tie-break values in base 15.
  const labels={1:['对子','第1张单牌','第2张单牌','第3张单牌'],2:['较大对子','较小对子','剩余单牌'],3:['三条','第1张单牌','第2张单牌'],4:['顺子最高牌'],6:['三条','对子'],7:['四条','剩余单牌'],8:['同花顺最高牌']};
  const rank=n=>n===14?'A':n===13?'K':n===12?'Q':n===11?'J':String(n);
  for(let i=0;i<5;i++){
    const divisor=15**(4-i),p=Math.floor(player.score/divisor)%15,d=Math.floor(dealer.score/divisor)%15;
    if(p!==d)return `同为${player.name}，比${labels[player.type]?.[i]||`第${i+1}张高牌`}：你是 ${rank(p)}，对手是 ${rank(d)}；${winner}更大。`;
  }
  return '';
}

function microHint(h){
  if(!h)return '';
  if(h.result)return h.best?`对手：${h.best.dealer.name}`:'本局结束';
  const type=h.analysis?.made?.type??0;
  const draws=h.analysis?.draws||[];
  if(type>=4)return '强牌，可加注';
  if(type>=2)return '好牌，可考虑加注';
  if(draws.length)return draws[0].hint;
  if(type===1)return '稳健过牌';
  return '建议先过牌';
}

export function pokerHouseEntry(p,canAct=true){
  if(!p||p.enabled===false)return '';
  const open=p.hand&&!p.hand.result;
  const minWin=p.minWinRequired||5;
  const readyTicket=p.chips>=p.ticketCost&&p.earnedChips>=minWin&&p.exchangedToday<p.dailyTicketCap;
  const tag=readyTicket?'可换抽奖':p.canClaimTask?`打卡 +${p.taskBonusChips}`:'';
  return `<section class="panel poker-entry-card">
    <div class="poker-entry-compact">
      <div class="poker-entry-main">
        <strong>星光牌屋 ${tag?`<span class="set-pill">${esc(tag)}</span>`:''}</strong>
        <span class="subtext">筹码 <b>${p.chips}</b> · 满 <b>${p.ticketCost}</b> 码（净赢 ≥${minWin}）换免费抽奖</span>
      </div>
      <button type="button" class="btn sm" data-action="poker-house" ${canAct?'':'disabled'}>${open?'继续牌局':'上桌玩两把'}</button>
    </div>
  </section>`;
}

export function pokerTable(t){
  if(t.earnedChips===undefined)return legacyPokerTable(t);
  const h=t.hand,open=!!(h&&!h.result);
  const cname=t.coinName||'学习币';
  const minWin=t.minWinRequired||5;
  const activeDealer=(t.dealers||[]).find(d=>d.id===(h?.dealerId||t.dealerId))||t.dealer||{id:'owl',name:'馆长',tag:'稳健'};

  const liveBestCards=open?(h?.analysis?.made?.cards||[]):(h?.best?.player?.cards||[]);
  const bestSet=new Set(liveBestCards);
  const dealerBestSet=new Set(h?.best?.dealer?.cards||[]);

  const actBtn=(move,label,{disabled=false,bet=undefined,primary=false,danger=false}={})=>
    `<button type="button" class="poker-act-btn ${primary?'primary':''} ${danger?'danger':''}" data-action="poker-act" data-move="${move}" ${bet!==undefined?`data-bet="${bet}"`:''} ${disabled?'disabled':''}>${label}</button>`;

  const supplyBtn=(move,label,{disabled=false,primary=false,coins=0}={})=>
    `<button type="button" class="btn ${primary?'':'secondary '}sm" data-action="poker-act" data-move="${move}" ${coins?`data-coins="${coins}"`:''} ${disabled?'disabled':''}>${label}</button>`;

  const dealerPills=`<div class="poker-dealers" role="group" aria-label="选择对手">${(t.dealers||[]).map(d=>{
    const current=d.id===(h?.dealerId||t.dealerId);
    const label=d.bonusPct?`${d.name} +${d.bonusPct}%`:`${d.name}`;
    return `<button type="button" class="dealer-pill ${current?'active':''}" data-action="poker-act" data-move="dealer" data-dealer="${esc(d.id)}" ${open||current?'disabled':''}>${esc(label)}</button>`;
  }).join('')}</div>`;

  let felt='';
  if(h){
    const freshIdx=open?(h.street==='turn'?3:h.street==='river'?4:-1):-1;
    const boardHtml=h.board.map((c,i)=>renderSvgCard(c,{highlight:bestSet.has(c),fresh:i===freshIdx})).join('')+
      Array.from({length:h.hiddenBoardCount||0},()=>renderSvgBack('crest')).join('');
    const playerCards=h.player.map(c=>renderSvgCard(c,{highlight:bestSet.has(c)})).join('');
    const dealerCards=open?`${renderSvgBack(activeDealer.id)}${renderSvgBack(activeDealer.id)}`:
      (h.dealer?h.dealer.map(c=>renderSvgCard(c,{highlight:dealerBestSet.has(c)})).join(''):`${renderSvgBack('弃')}${renderSvgBack('牌')}`);
    const madeName=open?(h.analysis?.made?.name||'高牌'):(h.best?.player?.name||h.analysis?.made?.name||'');
    const outcomeClass=h.outcome==='win'||h.outcome==='dealer_fold'?'win':h.outcome==='lose'||h.outcome==='fold'?'lose':'tie';
    const profitText=h.practice?'不计筹码':`${h.profit>0?'+'+h.profit:h.profit} 码`;
    const resultBanner=h.result?`<div class="poker-result-banner ${outcomeClass}">
      <strong>${esc(h.result)} · ${profitText}${h.foxBonus?` <em>(星狐+${h.foxBonus})</em>`:''}${h.milestoneBonus?` <em>(首通+${h.milestoneBonus})</em>`:''}</strong>
      ${h.best?`<p>${esc(showdownReason(h.best))}</p>`:''}
    </div>`:'';

    felt=`<section class="poker-felt clubhouse-felt">
      <div class="poker-seat dealer-seat">
        <div class="dealer-mini-tag">
          <svg width="18" height="18" viewBox="-12 -12 24 24" aria-hidden="true">${dealerGlyph(activeDealer.id)}</svg>
          <strong>${esc(activeDealer.name)}</strong>
          <span>${esc(h.speech||'请出牌')}</span>
        </div>
        <div class="card-row">${dealerCards}</div>
      </div>
      <div class="board-zone">
        <span class="pot-pill">${h.practice?'试玩底池':'底池'} <strong>${h.pot}</strong></span>
        <div class="card-row board-cards">${boardHtml}</div>
      </div>
      ${resultBanner}
      <div class="poker-seat player-seat">
        <div class="card-row">${playerCards}</div>
        <div class="player-hand-pill">
          ${madeName?`<strong>${esc(madeName)}</strong>`:''}
          <span class="poker-coach-bar" role="status">${esc(microHint(h))}</span>
        </div>
      </div>
    </section>`;
  }else{
    const canEx=t.chips>=t.ticketCost&&t.earnedChips>=minWin&&t.exchangedToday<t.dailyTicketCap;
    const idleTip=canEx?'已达标，可在下方换 1 次免费抽奖':t.chips<2?'可以先免费试玩，或用'+cname+'换筹码':'7 张牌自动选最强 5 张 · 选底注发牌';
    felt=`<section class="poker-felt clubhouse-felt empty-felt">
      <div class="empty-cards-preview" aria-hidden="true">
        ${renderSvgCard('As')}${renderSvgCard('Kh')}${renderSvgBack('crest')}
      </div>
      <p class="empty-felt-hint poker-coach-bar" role="status">${esc(idleTip)}</p>
    </section>`;
  }

  const unit=h?.stepUnit||h?.baseBet||2;
  const playControls=open?`<div class="poker-action-bar in-hand">
    ${actBtn('check',h.street==='river'?'亮牌比大小':'过牌',{primary:true})}
    ${actBtn('bet',h.practice?'试玩加注':`加注 +${unit}`,{disabled:!h.practice&&t.chips<unit})}
    ${h.street==='river'?actBtn('double',h.practice?'试玩重注':`重注 +${unit*2}`,{disabled:!h.practice&&t.chips<unit*2}):''}
    ${actBtn('fold','弃牌',{danger:true})}
  </div>`:`<div class="poker-action-bar">
    ${actBtn('deal','试玩 0码',{bet:0,primary:t.chips<2})}
    ${[2,5,10].map((n,idx)=>
      actBtn('deal',`押 ${n} 发牌`,{disabled:t.chips<n,bet:n,primary:idx===0&&t.chips>=2&&t.chips<15||idx===1&&t.chips>=15})
    ).join('')}
  </div>`;

  const canExchange=!open&&t.chips>=t.ticketCost&&t.earnedChips>=minWin&&t.exchangedToday<t.dailyTicketCap;
  const compendiumUnlocked=(t.compendium||[]).filter(c=>c.unlocked).length;
  const compMap=new Map((t.compendium||[]).map(c=>[c.type,c]));

  return `<div class="poker-house-modal">
    <div class="poker-top-strip">
      <div class="poker-stat-pills">
        <span class="pstat">筹码 <strong>${t.chips}</strong></span>
        <span class="pstat highlight" title="需满 ${minWin} 净赢码方可兑券">净赢 <strong>${t.earnedChips}/${minWin}</strong></span>
      </div>
      ${dealerPills}
    </div>
    ${felt}
    ${playControls}
    <div class="poker-supply-bar">
      ${supplyBtn('buy_chips',`10${cname}兑10码`,{coins:10,disabled:open||!t.canBuyChips,primary:!open&&t.chips<2&&t.canBuyChips})}
      ${supplyBtn('claim_task',t.canClaimTask?`打卡领 +${t.taskBonusChips} 码`:(t.taskDone?'打卡码已领':`打卡送 +${t.taskBonusChips}`),{disabled:open||!t.canClaimTask,primary:!open&&t.canClaimTask})}
      ${supplyBtn('exchange',`${t.ticketCost}码换抽 (${t.exchangedToday}/${t.dailyTicketCap})`,{disabled:!canExchange,primary:canExchange})}
    </div>
    <details class="poker-compendium">
      <summary>玩法与牌型图（${compendiumUnlocked}/9）</summary>
      <p class="compendium-brief">「试玩 0码」免费练手不计筹码；正式局可用${esc(cname)} 1:1 兑码，满 ${t.ticketCost} 码且对局净赢≥${minWin} 码可换 1 次抽奖。</p>
      <div class="hand-guide-list">
        ${HAND_GUIDE.map(g=>{
          const c=compMap.get(g.type)||{unlocked:false,bonus:0};
          return `<div class="hand-guide-row ${c.unlocked?'unlocked':''}">
            <strong>${c.unlocked?'✓ ':'◌ '}${esc(g.name)} ${c.bonus&&!c.unlocked?`<span class="set-pill">+${c.bonus}</span>`:''}</strong>
            <div class="hand-guide-cards" aria-hidden="true">${g.sample.map(card=>renderSvgCard(card,{mini:true})).join('')}</div>
          </div>`;
        }).join('')}
      </div>
    </details>
  </div>`;
}
