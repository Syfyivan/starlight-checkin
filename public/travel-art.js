// Original miniature storybook landscapes, 3-layer depth foregrounds, mystery journey scroll, postal stamps and interactive curios.
let artSeq=0;
const KNOWN_PLACES=new Set([
  'mogao','terracotta-army','jiuzhaigou','grand-canyon','great-wall','fujian-tulou','lijiang','kyoto',
  'taj-mahal','quirigua','niokolo-koba','los-glaciares','rome','athens','alhambra','venice',
  'stonehenge','bruges','krakow','dubrovnik','angkor','borobudur','himeji','petra',
  'persepolis','samarkand','gyeongju','ayutthaya','giza','lalibela','kilwa','timbuktu',
  'zimbabwe','ngorongoro','machupicchu','chichenitza','mesaverde','cartagena','rapanui','iguazu',
  'galapagos','banff','reef','kakadu','nanmadol','tongariro','dujiangyan','liangzhu',
  'huanglong','wuyishan','shirakawago','yakushima','halong','cappadocia','geirangerfjord','vatnajokull',
  'hallstatt','kinderdijk','bernina','krumlov','socotra','turkana','madagascar','fiordland'
]);

function cameoSvg(kind){
 if(!kind)return '';
 const map={
  fox:'<g transform="translate(88 238)" stroke-linejoin="round" stroke-linecap="round"><path d="M4 25c5-18 19-20 26-16l6-11 4 12 9-8 2 14c7 11-5 19-16 20H10Z" fill="#de9f6b" stroke="#6b4a33" stroke-width="1.6"/><circle cx="25" cy="16" r="1.8" fill="#473224"/><path d="M0 24c-14-6-11-18-1-20 8 1 11 10 9 18" fill="#f3dfc2" stroke="#6b4a33" stroke-width="1.5"/></g>',
  deer:'<g transform="translate(86 226)" stroke-linejoin="round" stroke-linecap="round"><path d="M8 31c-2-10 10-16 22-14 8 1 12 7 11 14-1 6-8 10-17 10s-15-4-16-10Z" fill="#cfa072" stroke="#6b4b34" stroke-width="1.6"/><path d="M31 20c1-8 5-13 10-12 4 1 6 5 5 10-1 4-5 7-9 7" fill="#cfa072" stroke="#6b4b34" stroke-width="1.6"/><path d="M36 9V1m4 8 4-7" stroke="#6b4b34" stroke-width="1.5"/><circle cx="40" cy="14" r="1.5" fill="#463123"/><circle cx="19" cy="26" r="1.6" fill="#f8eedc"/><circle cx="26" cy="29" r="1.6" fill="#f8eedc"/></g>',
  dove:'<g transform="translate(96 236)" stroke-linejoin="round" stroke-linecap="round"><path d="M2 18c9-15 22-12 28-6l11-7-4 12c5 8-9 11-18 11H6Z" fill="#f9f5eb" stroke="#756d5f" stroke-width="1.6"/><circle cx="26" cy="12" r="1.6" fill="#46423a"/></g>',
  alpaca:'<g transform="translate(84 220)" stroke-linejoin="round" stroke-linecap="round"><path d="M12 36c-3-10 4-17 15-16 6 1 9 4 10 9 2 7-3 12-12 12-7 0-11-2-13-5Z" fill="#f4ebda" stroke="#745f4b" stroke-width="1.6"/><path d="M28 24V11c0-4 3-7 6-6 3 1 5 4 5 8v12" fill="#f4ebda" stroke="#745f4b" stroke-width="1.6"/><path d="M30 6l1-5m4 5 2-4" stroke="#745f4b" stroke-width="1.5"/><circle cx="35" cy="11" r="1.6" fill="#46372a"/></g>',
  turtle:'<g transform="translate(86 242)" stroke-linejoin="round" stroke-linecap="round"><path d="M8 20c2-11 14-14 24-12 9 2 14 7 14 13-1 3-6 4-19 4-12 0-18-1-19-5Z" fill="#7fa178" stroke="#4d6448" stroke-width="1.6"/><path d="M44 18c4-5 10-5 11-1 1 3-3 6-9 5" fill="#9ab88c" stroke="#4d6448" stroke-width="1.5"/><circle cx="51" cy="16" r="1.3" fill="#354633"/></g>'
 };
 return map[kind]||'';
}

function sceneAtmosphereFx(fx=''){
  if(fx==='aurora')return '<g fill="none" stroke-linecap="round"><path d="M46 66q148-44 294 8t296-20" stroke="#9cf5d6" stroke-width="14" opacity=".24"/><path d="M76 86q146-36 278 10t276-16" stroke="#c8b6f8" stroke-width="8" opacity=".22"/><g fill="#fffbe4" opacity=".88"><circle cx="136" cy="44" r="2"/><circle cx="352" cy="36" r="2.2"/><circle cx="518" cy="48" r="1.8"/></g></g>';
  if(fx==='sakura')return '<g fill="#f7c4cf" opacity=".88"><ellipse cx="142" cy="68" rx="7" ry="4" transform="rotate(24 142 68)"/><ellipse cx="286" cy="92" rx="6" ry="3.5" transform="rotate(-18 286 92)"/><ellipse cx="472" cy="74" rx="7" ry="4" transform="rotate(32 472 74)"/><ellipse cx="588" cy="116" rx="6" ry="3.5" transform="rotate(-25 588 116)"/></g>';
  if(fx==='fireflies')return '<g fill="#fae688"><circle cx="148" cy="176" r="4" opacity=".85"/><circle cx="274" cy="152" r="3.2" opacity=".75"/><circle cx="436" cy="188" r="4.2" opacity=".9"/><circle cx="564" cy="146" r="3" opacity=".8"/></g>';
  if(fx==='snow')return '<g fill="#ffffff" opacity=".85"><circle cx="112" cy="58" r="3.2"/><circle cx="234" cy="82" r="2.6"/><circle cx="368" cy="48" r="3.4"/><circle cx="496" cy="76" r="2.8"/><circle cx="612" cy="62" r="3"/></g>';
  if(fx==='sunbeams')return '<g fill="#fff8d6" opacity=".2"><path d="M530 0 320 300h74L578 0ZM602 0 438 300h62L644 0Z"/></g>';
  return '';
}

function lensBorderOverlay(lens='classic'){
  if(lens==='film')return '<g fill="#2b2623" opacity=".82"><rect x="0" y="0" width="680" height="18"/><rect x="0" y="282" width="680" height="18"/></g><g fill="#faf6ec" opacity=".85">'+Array.from({length:11},(_,i)=>`<rect x="${24+i*60}" y="4" width="18" height="10" rx="2"/><rect x="${24+i*60}" y="286" width="18" height="10" rx="2"/>`).join('')+'</g>';
  if(lens==='sketch')return '<g fill="none" stroke="#8c7a62" opacity=".45"><rect x="12" y="12" width="656" height="276" rx="6" stroke-width="2" stroke-dasharray="9 4"/><rect x="19" y="19" width="642" height="262" rx="4" stroke-width="1"/></g>';
  if(lens==='night')return '<rect x="10" y="10" width="660" height="280" rx="8" fill="none" stroke="#f5da8a" stroke-width="2" opacity=".55"/>';
  return '<g fill="none" stroke="#fbfaf2" opacity=".6"><path d="M15 15h650v270H15Z"/><path d="M22 22h636v256H22Z"/></g>';
}

export function postcardScene(placeId,{locked=false,mood='day',cameo='',fx='',lens='classic'}={}){
 if(locked)return '<svg class="travel-landscape postcard-locked" viewBox="0 0 680 300" aria-hidden="true"><rect width="680" height="300" fill="#f4f0e4"/><rect x="16" y="16" width="648" height="268" rx="4" fill="none" stroke="#d8d1be" stroke-width="1.5" stroke-dasharray="6 5"/><rect x="24" y="24" width="632" height="252" rx="2" fill="none" stroke="#e4decb" stroke-width="1"/><path d="M74 226c92-54 178-68 264-24s174 36 268-30" fill="none" stroke="#ddd5c2" stroke-width="1.8" stroke-dasharray="5 5"/><g transform="translate(340 144)" fill="none" stroke="#bfb6a0" stroke-width="1.6"><circle r="38"/><circle r="28" stroke-dasharray="3 4"/><path d="M0-46v92M-46 0h92"/><path d="m0-22 6 22-6 22-6-22Z" fill="#e6dfd0" stroke="#a99f88" stroke-width="1.4"/></g></svg>';
 const safeId=KNOWN_PLACES.has(placeId)?placeId:'great-wall';
 const gid='ps'+(++artSeq);
 const moodWash=mood==='night'
   ?`<linearGradient id="${gid}m" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#192844" stop-opacity=".52"/><stop offset="65%" stop-color="#273c61" stop-opacity=".32"/><stop offset="100%" stop-color="#1d2b42" stop-opacity=".40"/></linearGradient>`
   :mood==='dusk'
   ?`<linearGradient id="${gid}m" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f29b5e" stop-opacity=".22"/><stop offset="100%" stop-color="#8c4e38" stop-opacity=".14"/></linearGradient>`
   :mood==='dawn'
   ?`<linearGradient id="${gid}m" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f8c8be" stop-opacity=".20"/><stop offset="100%" stop-color="#fff4dc" stop-opacity=".10"/></linearGradient>`
   :`<linearGradient id="${gid}m" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fffaf0" stop-opacity=".04"/><stop offset="100%" stop-color="#58432e" stop-opacity=".05"/></linearGradient>`;
 const nightSky=mood==='night'?`<g fill="#fff8d8" opacity=".88"><circle cx="88" cy="36" r="2"/><circle cx="184" cy="24" r="1.6"/><circle cx="242" cy="32" r="2.2"/><circle cx="298" cy="38" r="1.8"/><circle cx="442" cy="26" r="1.8"/><circle cx="596" cy="34" r="1.7"/><path d="M548 26a17 17 0 1 0 14 27 14 14 0 1 1-14-27Z" fill="#faeaa8"/></g>`:'';
 return `<svg class="travel-landscape postcard-landscape mood-${mood} lens-${lens}" data-place="${safeId}" viewBox="0 0 680 300" aria-hidden="true"><defs>${moodWash}</defs><image class="postcard-art-img" href="postcards/${safeId}.webp" x="0" y="0" width="680" height="300" preserveAspectRatio="xMidYMid slice"/><rect class="postcard-mood-wash" width="680" height="300" fill="url(#${gid}m)" pointer-events="none"/>${nightSky}${sceneAtmosphereFx(fx)}${cameoSvg(cameo)}${lensBorderOverlay(lens)}</svg>`;
}

// 3rd depth layer rendered OVER the companion sprite so both solo and dual-pet companions sit INSIDE boats, train windows, verandas and foliage!
export function postcardForeground(placeId='',cameraPose=''){
  const fid='fg'+(++artSeq);
  const wFilter=`<defs><filter id="${fid}w" x="-4%" y="-4%" width="108%" height="108%"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="9" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.2" xChannelSelector="R" yChannelSelector="G"/></filter></defs>`;
  const mode=cameraPose||(placeId==='bernina'?'train_window':['wuyishan','venice','halong','dujiangyan','reef'].includes(placeId)?'raft':['kyoto','himeji','lijiang','fujian-tulou','shirakawago'].includes(placeId)?'veranda':'');
  if(mode==='train_window'){
    return `<svg class="postcard-fg" viewBox="0 0 680 300" aria-hidden="true">${wFilter}<g filter="url(#${fid}w)" stroke-linejoin="round" stroke-linecap="round"><path d="M654 0h26v300h-26Z" fill="#7d322c" opacity=".92"/><path d="M266 291h414v9H266Z" fill="#752924"/><rect x="276" y="269" width="388" height="24" rx="4" fill="#c94e46" stroke="#553828" stroke-width="2"/><path d="M292 276h356" stroke="#f4d482" stroke-width="2.8"/><path d="M286 263h372" stroke="#e4dccb" stroke-width="2.2" opacity=".82"/></g></svg>`;
  }
  if(mode==='raft'){
    return `<svg class="postcard-fg" viewBox="0 0 680 300" aria-hidden="true">${wFilter}<g filter="url(#${fid}w)" stroke-linejoin="round" stroke-linecap="round"><path d="M276 280Q468 293 664 271l-18 22Q466 301 294 292Z" fill="#cca26a" stroke="#553828" stroke-width="2"/><path d="M288 285Q468 296 650 278" fill="none" stroke="#e8c896" stroke-width="2" opacity=".75"/><path d="M332 281v11m64-9v11m66-10v11m66-12v11m64-13v11" stroke="#7d5836" stroke-width="2.2"/><path d="M254 293q72-7 144 0t144-2 126-3" fill="none" stroke="#e8f8f5" stroke-width="3" opacity=".88"/></g></svg>`;
  }
  if(mode==='veranda'){
    return `<svg class="postcard-fg" viewBox="0 0 680 300" aria-hidden="true">${wFilter}<g filter="url(#${fid}w)" stroke-linejoin="round" stroke-linecap="round"><path d="M486 0q58 44 152 36m-90-36q42 58 132 64" fill="none" stroke="#6c4c38" stroke-width="3.2"/><g fill="#e58c7e" stroke="#6c4036" stroke-width="1.1" opacity=".92"><circle cx="550" cy="27" r="8.5"/><circle cx="592" cy="40" r="9.5"/><circle cx="634" cy="33" r="7.8"/><circle cx="618" cy="61" r="8.5"/></g><rect x="274" y="281" width="406" height="19" rx="2" fill="#a47c58" stroke="#553828" stroke-width="1.8" opacity=".94"/><path d="M288 287h378" stroke="#c8a27c" stroke-width="1.6" opacity=".75"/></g></svg>`;
  }
  if(mode==='camp'){
    return `<svg class="postcard-fg" viewBox="0 0 680 300" aria-hidden="true">${wFilter}<g filter="url(#${fid}w)" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="436" cy="285" rx="26" ry="6.5" fill="#4a3525" opacity=".42"/><path d="m420 284 32-12m-32 0 32 12" stroke="#734f34" stroke-width="4"/><path d="M436 278c-10-8-6-22 0-28 6 6 10 20 0 28Z" fill="#f5a25d" stroke="#8c4828" stroke-width="1.3"/><path d="M436 278c-5-5-3-13 0-17 3 4 5 12 0 17Z" fill="#fff2b2"/></g></svg>`;
  }
  if(mode==='archway'){
    return `<svg class="postcard-fg" viewBox="0 0 680 300" aria-hidden="true">${wFilter}<g filter="url(#${fid}w)"><path d="M0 0h84Q34 90 24 300H0ZM680 0h-84q50 90 60 300h24Z" fill="#5e4938" opacity=".26"/><g fill="#88a67a" stroke="#4d6344" stroke-width="1.2" opacity=".88"><path d="M598 300q12-36 38-48-8 28-12 48ZM632 300q14-28 38-34-10 20-14 34Z"/></g></g></svg>`;
  }
  if(mode==='cliff_gaze'){
    return `<svg class="postcard-fg" viewBox="0 0 680 300" aria-hidden="true">${wFilter}<g filter="url(#${fid}w)"><path d="M282 300q84-21 204-19t194 7v12Z" fill="#8c8370" stroke="#554d3f" stroke-width="1.6" opacity=".9"/><g fill="#8fae80" stroke="#4f6646" stroke-width="1.2" opacity=".88"><path d="M332 289q6-16 18-20-4 12-6 20ZM618 289q8-20 22-24-6 14-8 24Z"/></g></g></svg>`;
  }
  return `<svg class="postcard-fg" viewBox="0 0 680 300" aria-hidden="true">${wFilter}<g filter="url(#${fid}w)" fill="#7d9c72" stroke="#4b6344" stroke-width="1.2" opacity=".84"><path d="M618 300q8-34 32-46-6 28-10 46ZM642 300q12-28 34-34-10 20-12 34Z"/></g></svg>`;
}

// Non-spoiler hand-painted watercolor journey scroll with 3 illustrated waystations (林间小站 -> 渡船 -> 盘山小火车)
export function mysteryJourneyScroll({climate='garden',mood='day',ratio=0.2}={}){
  const scrollKey=climate==='polar'?'polar':climate==='silk'?'silk':climate==='island'?'island':'garden';
  const xPos=Math.round(112+Math.max(0.04,Math.min(0.92,ratio))*436);
  const gid='mj'+(++artSeq);
  const tint=mood==='night'?'<rect width="680" height="300" fill="#1b2c48" opacity=".36"/>':mood==='dusk'?'<rect width="680" height="300" fill="#eb9558" opacity=".16"/>':'';
  return `<svg class="travel-landscape journey-scroll-art" viewBox="0 0 680 300" aria-hidden="true"><defs><radialGradient id="${gid}m" cx="90%" cy="46%" r="42%"><stop offset="0%" stop-color="#fffdf6" stop-opacity=".76"/><stop offset="100%" stop-color="#fffdf6" stop-opacity="0"/></radialGradient></defs><image class="journey-scroll-img" href="postcards/scroll-${scrollKey}.webp" x="0" y="0" width="680" height="300" preserveAspectRatio="xMidYMid slice"/>${tint}<path d="M64 260Q196 226 336 250T616 232" fill="none" stroke="#fff9eb" stroke-width="4.5" stroke-dasharray="8 8" stroke-linecap="round" opacity=".9"/><g fill="#6e4e32" opacity=".82">${[104,176,248,322,396,470,544].filter(x=>x<=xPos).map((x,i)=>`<ellipse cx="${x}" cy="${252+(i%2?4:-4)}" rx="4.8" ry="2.8"/>`).join('')}</g><circle cx="${xPos}" cy="246" r="9.5" fill="#fae084" stroke="#5c3f24" stroke-width="2.4"/><rect x="446" y="0" width="234" height="300" fill="url(#${gid}m)" pointer-events="none"/><g transform="translate(626 50)" stroke="#6e563c" stroke-width="1.8" fill="none"><circle r="19" fill="#fffaf0" fill-opacity=".88"/><path d="m0-13 3.8 13-3.8 13-3.8-13Z" fill="#d67866"/><path d="M-13 0h26"/></g></svg>`;
}

// Quiet archival hairline mat rendered on 3-star collector postcards
export function ssrOverlaySvg(){
  return `<svg class="postcard-ssr-svg" viewBox="0 0 680 300" aria-hidden="true"><g fill="none" stroke="#f0d998" opacity=".68"><rect x="14" y="14" width="652" height="272" rx="3" stroke-width="1.2"/><rect x="20" y="20" width="640" height="260" rx="2" stroke-width=".75" opacity=".6"/></g></svg>`;
}

// Perforated local-motif postage stamp + circular wavy cancellation mark for the 180° flip postcard backside
export function postalStampSvg(placeId='great-wall'){
  const motif=KEEPSAKE_SHAPES[placeId]||KEEPSAKE_SHAPES['great-wall'];
  return `<svg class="postal-stamp-svg" viewBox="0 0 150 96" aria-hidden="true"><g transform="translate(68 6)"><rect x="4" y="4" width="68" height="80" rx="2" fill="#fbf5e4" stroke="#b8a88a" stroke-width="2" stroke-dasharray="4 3"/><rect x="10" y="10" width="56" height="68" fill="#efe9d5" stroke="#9b8d72" stroke-width="1.2"/><g transform="translate(12 16) scale(.81)" fill="#aa8052" stroke="#6c523b" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">${motif}</g></g><g transform="translate(8 24)" fill="none" stroke="#9e5a48" opacity=".72"><circle cx="32" cy="30" r="24" stroke-width="2"/><circle cx="32" cy="30" r="19" stroke-width="1" stroke-dasharray="3 2"/><path d="M52 22q14-5 28 0t28 0M52 30q14-5 28 0t28 0M52 38q14-5 28 0t28 0" stroke-width="1.8"/></g></svg>`;
}

// Sculpted paper-clay-and-glass curios for all 64 stops (no raw emoji or <text> tags).
const EXTRA_KEEPSAKES={
 'rome':'<ellipse cx="32" cy="48" rx="18" ry="4" fill="#6b5238" opacity=".2"/><path d="M14 15h18v34H14Zm18 0h18v34H32Z" fill="#f5e6c8"/><path d="M32 15v34" stroke="#b89872" stroke-width="2"/><path d="M19 36v-8a5 5 0 0 1 10 0v8M36 28l5-6 5 6v8H36Z" fill="#c48666"/>',
 'athens':'<ellipse cx="32" cy="49" rx="19" ry="4" fill="#6b5238" opacity=".2"/><path d="m13 22 19-10 19 10Z" fill="#faefd8"/><rect x="17" y="22" width="6" height="23" rx="1" fill="#f2e6cb"/><rect x="29" y="22" width="6" height="23" rx="1" fill="#f2e6cb"/><rect x="41" y="22" width="6" height="23" rx="1" fill="#f2e6cb"/><rect x="12" y="45" width="40" height="5" rx="2" fill="#d8cab0"/>',
 'alhambra':'<rect x="14" y="14" width="36" height="36" rx="8" fill="#f2dcc0"/><circle cx="32" cy="32" r="10" fill="#7fc0bd"/><circle cx="30" cy="30" r="3" fill="#e6faf8" stroke="none"/><path d="M32 14v8m0 20v8M14 32h8m20 0h8" stroke="#6aa4a1" stroke-width="2.5"/>',
 'venice':'<ellipse cx="32" cy="46" rx="18" ry="5" fill="#78b4b8" opacity=".45"/><path d="M12 34q20 12 40-2l4-8-8 3H16Z" fill="#526468"/><path d="M24 32v-8h14v8Z" fill="#f5e4c3"/><path d="M46 18 38 46" stroke="#b88c58" stroke-width="2.2"/>',
 'stonehenge':'<ellipse cx="32" cy="44" rx="20" ry="8" fill="#a8be94"/><rect x="21" y="21" width="7" height="21" rx="2" fill="#bdbab0"/><rect x="36" y="21" width="7" height="21" rx="2" fill="#bdbab0"/><rect x="18" y="17" width="28" height="6" rx="2" fill="#d2cfc4"/>',
 'bruges':'<path d="M16 14h32l-4 34H20Z" fill="#fbf0da"/><circle cx="25" cy="26" r="5" fill="#df8270"/><circle cx="39" cy="25" r="5" fill="#74a2b5"/><circle cx="32" cy="37" r="5" fill="#e6c268"/><path d="M44 12 34 42" stroke="#8c6444" stroke-width="2.5"/>',
 'krakow':'<path d="M18 46V24l14-12 14 12v22Z" fill="#f2dfb8"/><rect x="27" y="32" width="10" height="14" rx="5" fill="#c87d60"/><circle cx="32" cy="23" r="4" fill="#74988e"/>',
 'dubrovnik':'<path d="M22 44h20l5-12H17Z" fill="#d8b084"/><path d="M32 14v18l14-5Z" fill="#74a8ba"/><path d="M32 14v18l-11-3Z" fill="#fbf5e6"/>',
 'angkor':'<ellipse cx="32" cy="46" rx="18" ry="4" fill="#74a8a0" opacity=".45"/><path d="M14 44h36l-5-10H19Z" fill="#cbb99b"/><path d="M19 34q6-18 13 0m0 0q6-18 13 0M26 34q6-24 12 0" fill="#b8a07e"/>',
 'borobudur':'<rect x="15" y="37" width="34" height="9" rx="2" fill="#c6bca6"/><rect x="20" y="28" width="24" height="9" rx="4" fill="#d8cfc0"/><path d="M25 28q7-16 14 0Z" fill="#ece4d2"/><path d="M32 15v-4" stroke="#78705e" stroke-width="2.5"/>',
 'himeji':'<ellipse cx="32" cy="47" rx="16" ry="4" fill="#6b5238" opacity=".2"/><path d="M18 44h28l-4-12H22Z" fill="#b8b3a6"/><rect x="21" y="22" width="22" height="11" fill="#fcf8f0"/><path d="m17 23 15-9 15 9Z" fill="#687a7e"/><circle cx="46" cy="36" r="5" fill="#f5bec8"/>',
 'petra':'<path d="M20 14h24l4 32H16Z" fill="#e2967b"/><path d="m22 26 10-7 10 7v20H22Z" fill="#f6d2c0"/><rect x="29" y="34" width="6" height="12" fill="#7a4236"/>',
 'persepolis':'<rect x="16" y="40" width="32" height="7" rx="2" fill="#cbb084"/><rect x="22" y="20" width="6" height="20" fill="#eedcc0"/><rect x="36" y="20" width="6" height="20" fill="#eedcc0"/><circle cx="25" cy="18" r="4" fill="#dfb97e"/><circle cx="39" cy="18" r="4" fill="#dfb97e"/>',
 'samarkand':'<circle cx="32" cy="31" r="18" fill="#3a5675"/><path d="M20 44q12-16 24 0Z" fill="#58a8aa"/><path d="m32 17 3 6 6 3-6 3-3 6-3-6-6-3 6-3Z" fill="#fae28c" stroke="none"/><circle cx="22" cy="26" r="2" fill="#fff8d6" stroke="none"/>',
 'gyeongju':'<rect x="19" y="38" width="26" height="8" rx="2" fill="#d8d0bc"/><rect x="23" y="28" width="18" height="10" rx="2" fill="#e6dfd0"/><rect x="26" y="19" width="12" height="9" rx="2" fill="#f2ece0"/><path d="M32 19v-6" stroke="#787262" stroke-width="2.5"/>',
 'ayutthaya':'<path d="M24 45l8-30 8 30Z" fill="#d48c6a"/><path d="M15 45l5-18 5 18Zm24 0 5-18 5 18Z" fill="#e2a484"/><rect x="13" y="45" width="38" height="4" rx="2" fill="#b87658"/>',
 'giza':'<ellipse cx="32" cy="45" rx="20" ry="6" fill="#ebd2a0"/><path d="m14 44 16-26 16 26Z" fill="#e2b872"/><path d="m30 18 5 26h11Z" fill="#c69852"/>',
 'lalibela':'<circle cx="32" cy="32" r="18" fill="#c9856c"/><path d="M28 19h8v9h9v8h-9v9h-8v-9h-9v-8h9Z" fill="#fae2d2"/>',
 'kilwa':'<path d="M22 14h20l-3 6 6 24H19l6-24Z" fill="#d9f0f2" fill-opacity=".85"/><path d="M21 36q11-6 22 0l-2 8H23Z" fill="#7ab8be"/><rect x="26" y="10" width="12" height="5" rx="2" fill="#c49a6c"/>',
 'timbuktu':'<path d="M18 14h28v34l-14-6-14 6Z" fill="#f0dcb2"/><circle cx="32" cy="27" r="6" fill="#f5cf72"/><path d="M24 37h16" stroke="#8c6b44" stroke-width="2.2"/>',
 'zimbabwe':'<path d="M15 39a19 19 0 0 1 34 0l-6 6a11 11 0 0 0-22 0Z" fill="#cec6b0"/><path d="M38 35l4-16h6l4 16Z" fill="#b8b098"/>',
 'ngorongoro':'<ellipse cx="32" cy="34" rx="20" ry="13" fill="#b8cc96"/><ellipse cx="32" cy="34" rx="13" ry="8" fill="#e6e4ba"/><ellipse cx="28" cy="35" rx="5" ry="3" fill="#84bcbd"/>',
 'machupicchu':'<path d="M14 45v-8h10v-8h12v-8h14v24Z" fill="#a2c288"/><path d="M38 21v-7l6-5 6 5v7Z" fill="#e2dcd0"/>',
 'chichenitza':'<rect x="16" y="38" width="32" height="8" rx="2" fill="#cfc6b0"/><rect x="21" y="30" width="22" height="8" rx="2" fill="#dcd4c0"/><rect x="26" y="21" width="12" height="9" rx="2" fill="#eae2d0"/>',
 'mesaverde':'<path d="M14 20h46q-6 12-36 10v16H14Z" fill="#cf8c68"/><rect x="22" y="31" width="10" height="13" fill="#f0d4b2"/><circle cx="39" cy="37" r="6" fill="#e6c49e"/>',
 'cartagena':'<circle cx="32" cy="32" r="18" fill="#82bfca"/><path d="M16 34h32l-5 9H21Z" fill="#8c6244"/><path d="M32 16v18l13-4Z" fill="#fae6b4"/>',
 'rapanui':'<ellipse cx="32" cy="46" rx="16" ry="4" fill="#8ab8b2"/><path d="M23 45l4-28q8-6 14 0l3 28Z" fill="#b8b3a4"/><path d="M27 25h10m-8 8h8" stroke="#646055" stroke-width="2"/>',
 'iguazu':'<circle cx="32" cy="31" r="18" fill="#d8f2f4"/><path d="M23 18v22m9-24v24m9-22v22" stroke="#68aeb6" stroke-width="3.2" stroke-linecap="round"/><ellipse cx="32" cy="43" rx="14" ry="5" fill="#ffffff"/>',
 'galapagos':'<ellipse cx="30" cy="34" rx="15" ry="11" fill="#829c6c"/><path d="M43 32q8-7 10-1t-6 7" fill="#9cb486"/><circle cx="49" cy="30" r="1.5" fill="#3a4232" stroke="none"/><path d="M22 43v5m16-5v5" stroke="#6e845a" stroke-width="3"/>',
 'banff':'<circle cx="32" cy="30" r="17" fill="#dceff4"/><path d="m19 39 9-15 7 9 6-8 6 14Z" fill="#7c9ea8"/><rect x="19" y="41" width="26" height="6" rx="3" fill="#a88462"/>',
 'reef':'<circle cx="32" cy="32" r="18" fill="#ccf0f4"/><path d="M26 43v-13m0 5-6-6m6 4 6-6" stroke="#eb8e86" stroke-width="3.2" stroke-linecap="round"/><circle cx="39" cy="27" r="5.5" fill="#88b886"/>',
 'kakadu':'<path d="M18 16q14-6 28 0l4 28q-18 6-36 0Z" fill="#d89068"/><circle cx="32" cy="29" r="7" fill="none" stroke="#fae8cc" stroke-width="2.2"/><path d="M23 40h18" stroke="#fae8cc" stroke-width="2"/>',
 'nanmadol':'<circle cx="32" cy="32" r="18" fill="#7ec2ca"/><rect x="19" y="21" width="11" height="9" rx="2" fill="#a2a8a0"/><rect x="34" y="21" width="11" height="9" rx="2" fill="#a2a8a0"/><rect x="24" y="34" width="16" height="9" rx="2" fill="#a2a8a0"/>',
 'tongariro':'<path d="m14 44 14-24h8l14 24Z" fill="#8f7e74"/><path d="m25 24 3-4h8l3 4q-7 4-14 0Z" fill="#fcfaf2"/><ellipse cx="32" cy="45" rx="16" ry="4" fill="#74bcbd"/>',
 'dujiangyan':'<circle cx="32" cy="32" r="18" fill="#e6f0de"/><path d="M16 32h13m0 0q11-10 18-10M29 32q11 10 18 10" fill="none" stroke="#64a8aa" stroke-width="3.5" stroke-linecap="round"/>',
 'liangzhu':'<circle cx="32" cy="32" r="17" fill="#c8d6a8"/><circle cx="32" cy="32" r="6" fill="#fbf4e2"/><path d="M24 24h16M24 40h16" stroke="#8c9c70" stroke-width="2"/>',
 'huanglong':'<ellipse cx="26" cy="25" rx="12" ry="7" fill="#92ded5" stroke="#fbf5e2" stroke-width="2"/><ellipse cx="38" cy="33" rx="12" ry="7" fill="#7ac6d6" stroke="#fbf5e2" stroke-width="2"/><ellipse cx="28" cy="41" rx="13" ry="7" fill="#aae4c8" stroke="#fbf5e2" stroke-width="2"/>',
 'wuyishan':'<ellipse cx="32" cy="36" rx="16" ry="11" fill="#d89674"/><path d="M46 32q8 0 8 6t-8 6M24 25h16" fill="none" stroke="#8c5840" stroke-width="2.4"/><path d="M28 20q-2-5 2-8m8 8q-2-5 2-8" fill="none" stroke="#9ab892" stroke-width="2"/>',
 'shirakawago':'<ellipse cx="32" cy="46" rx="18" ry="5" fill="#e6eef2"/><path d="m16 38 16-22 16 22Z" fill="#b89670"/><path d="m20 24 12-8 12 8Z" fill="#ffffff"/><rect x="22" y="38" width="20" height="9" fill="#edd6b2"/>',
 'yakushima':'<circle cx="32" cy="34" r="16" fill="#88c276"/><ellipse cx="27" cy="27" rx="6" ry="4" fill="#b6e2a4" stroke="none"/><circle cx="38" cy="26" r="4.2" fill="#e4f8fc"/>',
 'halong':'<circle cx="32" cy="32" r="18" fill="#cdece8"/><path d="M19 41q5-20 12 0m3 0q5-15 10 0" fill="#68927a"/><path d="M26 42h12l-2 4h-8Z" fill="#9c6c4c"/>',
 'cappadocia':'<circle cx="32" cy="27" r="14" fill="#eb9276"/><path d="M26 27q6-14 12 0" fill="none" stroke="#fae6c8" stroke-width="2.5"/><rect x="28" y="43" width="8" height="7" rx="2" fill="#9c7454"/><path d="M26 39l3 4m9-4-3 4" stroke="#7a5a42"/>',
 'geirangerfjord':'<rect x="16" y="14" width="32" height="36" rx="6" fill="#d8ecf2"/><path d="M16 22l12 8v20H16Zm32 0-12 8v20h12Z" fill="#64827c"/><path d="M24 26v18m16-18v18" stroke="#ffffff" stroke-width="2.4"/>',
 'vatnajokull':'<circle cx="32" cy="30" r="17" fill="#2c3e54"/><path d="M19 25q13-9 26 2" fill="none" stroke="#92ecc6" stroke-width="3.8" stroke-linecap="round"/><path d="m19 42 13-13 13 13Z" fill="#d4eef4"/><rect x="19" y="42" width="26" height="6" rx="3" fill="#8c7a68"/>',
 'hallstatt':'<circle cx="32" cy="30" r="17" fill="#dcf0f4"/><path d="m22 31 10-12 10 12Zm0 3 10 10 10-10Z" fill="#eed6b4"/><circle cx="26" cy="22" r="2" fill="#ffffff" stroke="none"/>',
 'kinderdijk':'<path d="m25 46 4-20h6l4 20Z" fill="#c28c68"/><path d="M18 18l28 24m0-24L18 42" stroke="#f7ecd4" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="30" r="3.5" fill="#8c5e42"/>',
 'bernina':'<rect x="13" y="21" width="38" height="21" rx="5" fill="#dc5a52"/><rect x="18" y="25" width="11" height="8" rx="1.5" fill="#fcf8ee"/><rect x="35" y="25" width="11" height="8" rx="1.5" fill="#fcf8ee"/><circle cx="22" cy="44" r="3.5" fill="#524a46"/><circle cx="42" cy="44" r="3.5" fill="#524a46"/>',
 'krumlov':'<circle cx="32" cy="32" r="18" fill="#f5ecd8"/><path d="M19 42C17 19 47 19 45 42" fill="none" stroke="#6aa6b6" stroke-width="4.5"/><rect x="28" y="27" width="8" height="11" rx="1" fill="#da7c60"/>',
 'socotra':'<ellipse cx="32" cy="46" rx="14" ry="4" fill="#dfb888"/><path d="M32 45V30m0 0-8-8m8 8 8-8" stroke="#78563f" stroke-width="3"/><path d="M15 24q17-15 34 0Z" fill="#72a26c"/>',
 'turkana':'<circle cx="32" cy="32" r="18" fill="#daf2f4"/><ellipse cx="31" cy="32" rx="9.5" ry="6" fill="#f59cb0"/><path d="M38 30q5-11 1-14M31 38v9" fill="none" stroke="#bf5a6e" stroke-width="2.4"/>',
 'madagascar':'<circle cx="32" cy="32" r="18" fill="#dff0da"/><path d="M21 42q8-25 22-18" fill="none" stroke="#454440" stroke-width="5.5" stroke-dasharray="4 4" stroke-linecap="round"/>',
 'fiordland':'<circle cx="32" cy="30" r="17" fill="#daedf2"/><path d="m18 41 14-19 14 19Z" fill="#628876"/><path d="M17 32q15-4 30 0" stroke="#ffffff" stroke-width="3.5" fill="none" stroke-linecap="round"/><rect x="19" y="42" width="26" height="6" rx="3" fill="#9c8266"/>'
};

const KEEPSAKE_SHAPES={
  'mogao':'<path d="M12 12h40v40H12z" fill="#e5c89d"/><path d="M18 40q25-3 17-15t12-6q-9-1-7 7t-22 14z" fill="#b6775c"/>',
  'terracotta-army':'<path d="M13 12h34l4 39-34 2z" fill="#d7ba97"/><path d="m18 14 4 36m6-17q0-16 10-13 8 2 4 14l-7 6z" fill="none"/><path d="m29 26 4-1m3 0 4 1" fill="none"/>',
  'jiuzhaigou':'<path d="M11 12h43v41H11z" fill="#b6c79f"/><path d="m20 18 25 1 4 24-32 2z" fill="#cce4df"/><path d="m25 22-3 17m11-18-1 19m8-19 3 18" stroke="#83b8bc"/>',
  'grand-canyon':'<path d="m8 19 19 4 5 10 5-10 18-6-2 29-43 3z" fill="#ce9578"/><path d="m10 26 15 4 8 9 8-10 12-4m-43 9 14 3 7 7 11-9 10-3" fill="none" stroke="#f0c796"/>',
  'great-wall':'<path d="M21 9h24v45l-12-7-12 7z" fill="#d9ab71"/><path d="M24 32l6-5v-5h5v4l6-6M25 38l16-11" fill="none"/><circle cx="33" cy="16" r="2"/>',
  'fujian-tulou':'<ellipse cx="32" cy="30" rx="23" ry="12" fill="#c48260"/><path d="M9 30v11c6 14 40 14 46 0V30c-5 15-40 15-46 0z" fill="#edd4a1"/><ellipse cx="32" cy="29" rx="11" ry="5" fill="#e9d9b8"/><path d="M18 40v5m9-4v6m11-6v6m8-9v6"/>',
  'lijiang':'<path d="M8 19l16-6 15 5 16-5v33l-16 6-15-5-16 5z" fill="#eddebb"/><path d="M24 13v34m15-29v34" fill="none"/><path d="M13 38q12-18 21-7t16-5" fill="none" stroke="#749f9d" stroke-width="3"/><path d="M27 32q4-9 11-2" fill="none"/>',
  'kyoto':'<path d="M32 49L8 26q22-28 48 0z" fill="#eac5a2"/><path d="M32 49L18 19m14 30-4-35m4 35 9-33m-9 33 17-27m-17 27-2 5" fill="none"/><path d="M17 25q8-7 14-5m5 0 8 4" stroke="#859869" fill="none"/>',
  'taj-mahal':'<path d="M14 48V26l9 7V23l9-11 9 11v10l9-7v22z" fill="#f7e8c9"/><path d="M23 33h18M27 48V36q5-6 10 0v12M13 51h38"/>',
  'quirigua':'<path d="M18 49l1-31 8-7 17 4 3 34z" fill="#c8b28e"/><path d="M24 23l7-5 8 5-8 5zm2 11h13m-13 6h10" fill="none"/>',
  'niokolo-koba':'<path d="M13 15l36-3 3 36-36 3z" fill="#e7d7a6"/><path d="M20 21l20-2m-19 7 23-2" stroke="#b9b18e"/><g fill="#917b53"><ellipse cx="34" cy="38" rx="5" ry="4"/><circle cx="28" cy="33" r="2"/><circle cx="33" cy="30" r="2"/><circle cx="39" cy="32" r="2"/></g>',
  'los-glaciares':'<path d="M10 40l8-19 20-9 15 17-8 19-22 4z" fill="#b5d9d7"/><path d="M18 21l12 12 8-21m-8 21 23-4m-23 4-7 19m7-19 15 15" fill="none"/>',
  ...EXTRA_KEEPSAKES
};

const SNOWGLOBE_STOPS=new Set(['los-glaciares','jiuzhaigou','banff','huanglong','shirakawago','geirangerfjord','vatnajokull','hallstatt','bernina','fiordland','iguazu','tongariro']);
const BOTTLE_STOPS=new Set(['venice','kilwa','cartagena','rapanui','galapagos','reef','nanmadol','dujiangyan','wuyishan','halong','dubrovnik','kinderdijk','turkana']);
const MUSICBOX_STOPS=new Set(['fujian-tulou','lijiang','kyoto','taj-mahal','rome','athens','alhambra','bruges','krakow','angkor','borobudur','himeji','samarkand','gyeongju','ayutthaya','krumlov']);

export function curioHousingType(place='great-wall'){
  if(SNOWGLOBE_STOPS.has(place))return 'snowglobe';
  if(BOTTLE_STOPS.has(place))return 'bottle';
  if(MUSICBOX_STOPS.has(place))return 'musicbox';
  return 'cloche';
}

export function keepsakeIcon(place,{bare=false}={}){
  if(!KEEPSAKE_SHAPES[place])return '';
  const housing=curioHousingType(place);
  const shadow=bare?'<ellipse cx="32" cy="58" rx="20" ry="4.5" fill="#3b2b18" opacity=".24"/>':'<circle cx="32" cy="32" r="30" fill="#fbf3dc"/>';
  const inner=`<g transform="translate(8.6 6.8) scale(.73)" fill="#aa8052" stroke="#6c523b" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${KEEPSAKE_SHAPES[place]}</g>`;
  if(housing==='snowglobe'){
    return `<svg class="keepsake-icon curio-snowglobe" viewBox="0 0 64 64" aria-hidden="true">${shadow}<circle cx="32" cy="29" r="22" fill="#e5f4f8" fill-opacity=".68" stroke="#7899a6" stroke-width="1.6"/>${inner}<path d="M13 40q19 6 38 0A21 21 0 0 1 13 40Z" fill="#ffffff" opacity=".86"/><circle cx="22" cy="18" r="1.6" fill="#ffffff"/><circle cx="41" cy="16" r="1.4" fill="#ffffff"/><circle cx="27" cy="24" r="1.2" fill="#ffffff"/><path d="M16 24A16 16 0 0 1 30 12" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity=".88"/><path d="M15 47h34l4 8H11Z" fill="#8b6244" stroke="#573b27" stroke-width="1.6" stroke-linejoin="round"/><rect x="25" y="49.5" width="14" height="3.5" rx="1.2" fill="#f3d486"/></svg>`;
  }
  if(housing==='bottle'){
    return `<svg class="keepsake-icon curio-bottle" viewBox="0 0 64 64" aria-hidden="true">${shadow}<rect x="25" y="4" width="14" height="6" rx="2" fill="#c99b6b" stroke="#6c4d32" stroke-width="1.5"/><path d="M23 10h18l-2 5 12 10v24a7 7 0 0 1-7 7H20a7 7 0 0 1-7-7V25l12-10Z" fill="#dff4f6" fill-opacity=".72" stroke="#6b96a0" stroke-width="1.6" stroke-linejoin="round"/><path d="M14 45q9-4 18 0t18 0v4a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6Z" fill="#7dc2c8" opacity=".62"/>${inner}<path d="M23 14h18" stroke="#a67c52" stroke-width="2.2"/><path d="M18 27v18" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity=".82"/></svg>`;
  }
  if(housing==='musicbox'){
    return `<svg class="keepsake-icon curio-musicbox" viewBox="0 0 64 64" aria-hidden="true">${shadow}<rect x="12" y="14" width="40" height="30" rx="4" fill="#fbf3e0" fill-opacity=".78" stroke="#9e7f5b" stroke-width="1.5"/>${inner}<g stroke="#5c3c28" stroke-width="1.6" stroke-linejoin="round"><rect x="10" y="43" width="44" height="12" rx="3" fill="#9c6648"/><path d="M14 47h36" stroke="#f2cf7e" stroke-width="1.8"/><path d="M54 49h5m0-3.5v7" stroke="#e5bf68" stroke-width="2.2" stroke-linecap="round"/></g><circle cx="20" cy="56" r="2" fill="#5c3c28"/><circle cx="44" cy="56" r="2" fill="#5c3c28"/></svg>`;
  }
  return `<svg class="keepsake-icon curio-cloche" viewBox="0 0 64 64" aria-hidden="true">${shadow}<circle cx="32" cy="7" r="3.2" fill="#e8c675" stroke="#6c5236" stroke-width="1.4"/><path d="M13 47V28a19 19 0 0 1 38 0v19Z" fill="#f7f4e8" fill-opacity=".68" stroke="#8c8572" stroke-width="1.6"/>${inner}<path d="M18 28A14 14 0 0 1 29 14" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity=".85"/><rect x="9" y="47" width="46" height="8" rx="3.5" fill="#8f6848" stroke="#573c28" stroke-width="1.6"/><rect x="26" y="49.5" width="12" height="3" rx="1" fill="#f2d384"/></svg>`;
}
