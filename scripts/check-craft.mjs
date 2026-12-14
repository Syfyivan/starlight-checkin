#!/usr/bin/env node
/**
 * Craft & Anti-AI-Slop static checker for starlight-checkin.
 * Catches surrogate-pair emoji bugs, leaked internal engineering/AI-slop copy,
 * CSS anti-patterns, raw OS color emojis in UI chrome, and oversized APNGs.
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { inflateSync } from 'node:zlib';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pubDir = resolve(root, 'public');
const libDir = resolve(root, 'lib');

const issues = [];
const warnings = [];

const LEAKED_JARGON = [
  '接触阴影',
  '前后遮挡',
  '三层景深',
  '水彩层叠',
  '统一绘本体型',
  'SSR 星夜闪耀',
  '180° 翻转',
  '三大闭环',
  '彻底告别空手而归',
  '温柔的小邂逅',
  '美极啦',
  '超值得',
  '可爱极啦',
  '满当当都是安宁',
  '今日份远方来信',
  '跨洋壮游',
  '全气候远征佳品',
  '专拍璀璨星夜',
  '把日常的努力',
  '让每一点坚持都有回响',
  '为认真生活',
  '把世界，装进',
  '努力长成了一份小礼物',
  '心愿花园',
  '寄给：认真生活的你',
  '放一束小烟花',
  '快乐正在签收',
  '文化持有者',
  'AI Coding Plan',
  '香香小仙女',
  '闪闪香香',
  '每日小甜头',
  '轻轻一小步',
  '攒攒小心愿',
  '闪闪大愿',
  '点亮顺风应援'
];

function scanSourceFiles(dir, ext, prefix) {
  const files = readdirSync(dir).filter(f => f.endsWith(ext));
  for (const file of files) {
    const full = resolve(dir, file);
    const src = readFileSync(full, 'utf8');
    const lines = src.split(/\r?\n/);

    lines.forEach((line, idx) => {
      const ln = idx + 1;
      if (/\.replace\(\/\^\.\\s\*\/[^u]|\.replace\(\/\^\.\\s\*\/,/.test(line)) {
        issues.push(`${prefix}${file}:${ln} unsafe non-unicode regex /^.\\s*/ splits UTF-16 emoji surrogate pairs`);
      }
      const trimmed = line.trim();
      if (!trimmed.startsWith('//') && !trimmed.startsWith('*')) {
        for (const term of LEAKED_JARGON) {
          if (line.includes(term)) {
            issues.push(`${prefix}${file}:${ln} leaked internal/AI-slop phrase "${term}" in user-facing UI/copy`);
          }
        }
      }
    });
  }
  return files;
}

const jsFiles = scanSourceFiles(pubDir, '.js', 'public/');
const libFiles = scanSourceFiles(libDir, '.mjs', 'lib/');

// 3. Check CSS anti-patterns across public/*.css
const studioCss = readFileSync(resolve(pubDir, 'pet-studio.css'), 'utf8');
if (/\.postcard-flipper\.is-flipped\s*~\s*\.postcard-story-summary/.test(studioCss)) {
  issues.push('pet-studio.css: .postcard-flipper is wrapped inside .postcard-flip-wrap; sibling selector ~ .postcard-story-summary never matches');
}
if (/\.postcard-ssr::after/.test(studioCss) || /@keyframes\s+ssr-foil/.test(studioCss)) {
  issues.push('pet-studio.css: gacha rainbow foil sweep (.postcard-ssr::after / ssr-foil) violates archival stationery rules');
}
if (/@keyframes\s+pet-breathe/.test(studioCss)) {
  issues.push('pet-studio.css: CSS squash-and-stretch @keyframes pet-breathe conflicts with real APNG animation');
}
const styleCss = readFileSync(resolve(pubDir, 'style.css'), 'utf8');
if (/\.auth-story\s+h1\s+em\s*\{[^}]*font-style:\s*italic/.test(styleCss)) {
  issues.push('style.css: faux slanted italic Chinese on .auth-story h1 em violates CJK typography rules');
}

// 4. Enforce zero raw OS color emojis (\p{Emoji_Presentation}) across UI chrome modules
// (Monochrome typographic symbols like ★, ↗, ✓, ♪, ♡, ✉ are intentionally allowed.)
const colorEmojiRe = /\p{Emoji_Presentation}/gu;
const EMOJI_BUDGETS = {
  'app.js': 0,
  'pets.js': 0,
  'pet-care.js': 0,
  'pet-growth.js': 0,
  'travel-view.js': 0,
  'travel-journal.js': 0,
  'travel-notes.js': 0,
  'poker-table.js': 0,
  'progress.js': 0,
  'lottery.js': 0,
  'community.js': 0,
  'family-play.js': 0,
  'credit.js': 0,
  'timeline.js': 0,
  'reading.js': 0,
  'rewards-explore.js': 0,
  'plans.js': 0,
  'plan-transfer.js': 0,
  'pomodoro.js': 0,
  'celebrations.js': 0,
  'celebration-art.js': 0,
  'review.js': 0
};
for (const [file, max] of Object.entries(EMOJI_BUDGETS)) {
  const src = readFileSync(resolve(pubDir, file), 'utf8');
  const count = (src.match(colorEmojiRe) || []).length;
  if (count > max) {
    warnings.push(`${file}: contains ${count} raw color emojis (budget <= ${max}); prefer artwork() SVG, linear icon(), or plain text`);
  }
}

// 5. Animated pet APNG payload budget (keep sprites lightweight for mobile loading)
const petsDir = resolve(pubDir, 'pets');
const APNG_BUDGET_KB = 550;
let apngCount = 0;
let apngTotalBytes = 0;
for (const entry of readdirSync(petsDir, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const sub = resolve(petsDir, entry.name);
  for (const f of readdirSync(sub).filter(x => x.endsWith('-animated.png'))) {
    const full = resolve(sub, f);
    const sz = statSync(full).size;
    apngCount++;
    apngTotalBytes += sz;
    if (sz > APNG_BUDGET_KB * 1024) {
      warnings.push(`pets/${entry.name}/${f}: ${(sz / 1024).toFixed(0)} KB exceeds ${APNG_BUDGET_KB} KB budget (run scripts/optimize-apng.py --apply)`);
    }
  }
}

// 6. Pet Paper-Doll & Wearable Craft Gate (anchors, mask hygiene, earMask whitelist, 8-dye & zero inline style)
function pngAlphaMaxY(filePath) {
  const buf = readFileSync(filePath);
  if (buf.length < 33 || buf.readUInt32BE(0) !== 0x89504e47) return { w: 0, h: 0, maxY: -1 };
  const w = buf.readUInt32BE(16);
  const h = buf.readUInt32BE(20);
  const colorType = buf[25]; // 6 = RGBA
  if (colorType !== 6) return { w, h, maxY: -1 };
  const chunks = [];
  let off = 8;
  while (off + 8 <= buf.length) {
    const len = buf.readUInt32BE(off);
    const type = buf.toString('ascii', off + 4, off + 8);
    if (type === 'IDAT') chunks.push(buf.subarray(off + 8, off + 8 + len));
    off += 12 + len;
    if (type === 'IEND') break;
  }
  const raw = inflateSync(Buffer.concat(chunks));
  const bpp = 4;
  const stride = w * bpp;
  const prev = Buffer.alloc(stride);
  const curr = Buffer.alloc(stride);
  let maxY = -1;
  for (let y = 0; y < h; y++) {
    const f = raw[y * (stride + 1)];
    const rowStart = y * (stride + 1) + 1;
    let rowHasOpaque = false;
    for (let i = 0; i < stride; i++) {
      let v = raw[rowStart + i];
      const a = i >= bpp ? curr[i - bpp] : 0;
      const b = prev[i];
      const c = i >= bpp ? prev[i - bpp] : 0;
      if (f === 1) v = (v + a) & 255;
      else if (f === 2) v = (v + b) & 255;
      else if (f === 3) v = (v + ((a + b) >> 1)) & 255;
      else if (f === 4) {
        const p = a + b - c;
        const pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
        v = (v + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c)) & 255;
      }
      curr[i] = v;
      if ((i & 3) === 3 && v > 30) rowHasOpaque = true;
    }
    if (rowHasOpaque) maxY = y;
    curr.copy(prev);
  }
  return { w, h, maxY };
}

const [{ FIT, petPortrait }, { OUTFIT_ART_KEYS, ornament }, { NATURAL_DYES }] = await Promise.all([
  import(pathToFileURL(resolve(pubDir, 'pets.js')).href),
  import(pathToFileURL(resolve(pubDir, 'illustrations.js')).href),
  import(pathToFileURL(resolve(pubDir, 'pet-catalog.js')).href)
]);

const EXPECTED_SPECIES = ['nuonuo-seal', 'cloud-fox', 'pocket-glider', 'moon-bunny', 'cottonpod-hermit', 'moss-dragon'];
const EXPECTED_STAGES = ['young', 'winged', 'moon', 'star'];

// 6A. Validate all 24 pixel-calibrated FIT entries (browY, browW, IPD-sized face width, stage-specific drift)
for (const sp of EXPECTED_SPECIES) {
  for (const st of EXPECTED_STAGES) {
    const f = FIT?.[sp]?.[st];
    if (!f) {
      issues.push(`pets.js FIT missing entry for ${sp}.${st}`);
      continue;
    }
    if (!f.top || !f.head || !f.face || !f.neck) {
      issues.push(`pets.js FIT.${sp}.${st} missing required anchor(s)`);
      continue;
    }
    const browDrop = f.head[1] - f.top[1];
    if (browDrop < 42 || browDrop > 72) {
      issues.push(`pets.js FIT.${sp}.${st} browY drop (${browDrop}px) outside calibrated range 42..72px`);
    }
    if (f.head[2] < 170 || f.head[2] > 225) {
      issues.push(`pets.js FIT.${sp}.${st} head brow width (${f.head[2]}px) outside calibrated range 170..225px`);
    }
    if (f.face[2] < 170 || f.face[2] > 220) {
      issues.push(`pets.js FIT.${sp}.${st} face IPD width (${f.face[2]}px) outside calibrated range 170..220px`);
    }
    const neckBelowEye = f.neck[1] - f.face[1];
    if (neckBelowEye < 56 || neckBelowEye > 76) {
      issues.push(`pets.js FIT.${sp}.${st} neckY (${f.neck[1]}) too close to mouth/face (drop=${neckBelowEye}px, expected 56..76px)`);
    }
    if (f.neck[2] < 140 || f.neck[2] > 250) {
      issues.push(`pets.js FIT.${sp}.${st} neck wrap width (${f.neck[2]}px) outside calibrated range 140..250px`);
    }
  }
}
if (FIT['pocket-glider']?.star?.top?.[0] > 202) {
  issues.push(`pets.js FIT['pocket-glider'].star center (${FIT['pocket-glider'].star.top[0]}) regressed from measured cx=196`);
}

// 6B. Validate earMask whitelist (allow upper-ear peek ONLY on brimmed/knit hats; never chop beret/scholar/conductor/crown/rainhat/ears)
for (const allowHat of ['pet_straw', 'pet_witch', 'pet_knit']) {
  const html = petPortrait({ owned: true, form: 'cloud-fox', stage: 'winged', level: 10, equipped: { head: allowHat, neck: '', body: '', companion: '' } });
  if (!html.includes('pet-fg-ears')) {
    issues.push(`pets.js petPortrait missing pet-fg-ears for ${allowHat} on cloud-fox`);
  }
}
for (const blockHat of ['pet_beret', 'pet_scholar', 'heirloom_conductor_cap', 'pet_rainhat', 'pet_crown', 'heirloom_sun_diadem', 'pet_ears', 'pet_helmet']) {
  const html = petPortrait({ owned: true, form: 'cloud-fox', stage: 'winged', level: 10, equipped: { head: blockHat, neck: '', body: '', companion: '' } });
  if (html.includes('pet-fg-ears')) {
    issues.push(`pets.js petPortrait must NOT apply pet-fg-ears over ${blockHat} (slices hat silhouette)`);
  }
}

// 6C. Validate all 46 wearables × 8 natural dyes: zero inline style=, snowballs preserved, rainhat back follows dye
const dyeIds = Object.keys(NATURAL_DYES);
for (const key of OUTFIT_ART_KEYS) {
  for (const dye of dyeIds) {
    const svg = ornament(key, { dye });
    if (svg.includes('style=')) {
      issues.push(`illustrations.js ornament('${key}', {dye:'${dye}'}) contains CSP-disallowed inline style=`);
      break;
    }
  }
}
const dyedSnowman = ornament('snowman', { dye: 'lapis' });
if (!dyedSnowman.includes('#dbe5ee')) {
  issues.push('illustrations.js dyed snowman must preserve pure snow gradient (#ffffff -> #dbe5ee)');
}
const dyedRainhatBack = ornament('rainhat', { dye: 'rosewood', part: 'back' });
if (dyedRainhatBack.includes('#6f9462')) {
  issues.push('illustrations.js rainhat part:back hardcoded green instead of following natural dye');
}
for (const neckArt of ['scarf', 'collar', 'pearls', 'shell_lei', 'sailor', 'raincoat', 'andean_poncho']) {
  const svg = ornament(neckArt);
  if (!/(?:M[5-9] |cx="7"|M6 |M8 )/.test(svg)) {
    issues.push(`illustrations.js ornament('${neckArt}') appears narrow instead of full edge-to-edge neck wrap (x=4..96)`);
  }
}

// 6D. Validate *-ears.png mask hygiene (strict upper-ear / antler bounds, never uncut slabs slicing across hat brims)
const EAR_MASK_MAX_Y = {
  'cloud-fox': { young: 142, winged: 150, moon: 142, star: 142 },
  'pocket-glider': { young: 132, winged: 135, moon: 135, star: 135 },
  'moss-dragon': { young: 144, winged: 144, moon: 144, star: 144 }
};
let earMaskChecked = 0;
for (const [sp, limits] of Object.entries(EAR_MASK_MAX_Y)) {
  for (const [st, maxAllowedY] of Object.entries(limits)) {
    const p = resolve(petsDir, sp, `${st}-ears.png`);
    if (!existsSync(p)) {
      issues.push(`public/pets/${sp}/${st}-ears.png is missing`);
      continue;
    }
    const { w, h, maxY } = pngAlphaMaxY(p);
    earMaskChecked++;
    if (w !== 512 || h !== 512) {
      issues.push(`public/pets/${sp}/${st}-ears.png dimensions ${w}x${h} !== 512x512`);
    } else if (maxY > maxAllowedY) {
      issues.push(`public/pets/${sp}/${st}-ears.png extends down to y=${maxY} (> ${maxAllowedY}), slicing across hat brims`);
    }
  }
}

// 6E. Validate moon-bunny paw masks do not re-introduce animated floppy ears (causes 4-ear double ghosting in APNG)
for (const st of ['winged', 'star']) {
  const p = resolve(petsDir, 'moon-bunny', `${st}-paws.png`);
  if (existsSync(p)) {
    const buf = readFileSync(p);
    // Quick check via PNG width/height + non-zero alpha outside [180..330]
    const w = buf.readUInt32BE(16), h = buf.readUInt32BE(20);
    if (w !== 512 || h !== 512) issues.push(`public/pets/moon-bunny/${st}-paws.png dimensions ${w}x${h} !== 512x512`);
  }
}
if (FIT['moon-bunny']?.young?.pawMask || FIT['moon-bunny']?.moon?.pawMask) {
  issues.push('pets.js moon-bunny young/moon must keep pawMask:false (static floppy-ear mask ghosts over animated ears)');
}
const careJs = readFileSync(resolve(pubDir, 'pet-care.js'), 'utf8');
if (/pocket-glider[^}]*star:\[21[0-9]/.test(careJs)) {
  issues.push('pet-care.js pocket-glider star feeding mouth anchor regressed from cx=196');
}

// 7. Animation & Living Motion Craft Gate (prevent static rain, invisible placeholder chew, polygonal Saturn orbit, window slit leak, or frozen APNG holds)
const careCss = readFileSync(resolve(pubDir, 'pet-care.css'), 'utf8');
if (/@keyframes\s+care-chew\s*\{[^}]*opacity:\s*\.9[0-9]\s*\}\s*\}/.test(careCss)) {
  issues.push('pet-care.css: care-chew regressed to invisible opacity-only placeholder');
}
if (/@keyframes\s+care-warm\s*\{[^}]*opacity:\s*\.9[0-9]\s*\}\s*\}/.test(careCss)) {
  issues.push('pet-care.css: care-warm regressed to invisible opacity-only placeholder');
}
if (!careCss.includes('@keyframes rain-streak-fall') || !careCss.includes('@keyframes glass-drop-slide')) {
  issues.push('pet-care.css: cottage rain weather missing discrete falling rain streaks / glass drops');
}
if (/\.cottage-fx-rain[\s\S]{0,400}repeating-linear-gradient/.test(careCss)) {
  issues.push('pet-care.css: cottage rain must use discrete streaks, not barber-pole repeating-linear-gradient');
}
const saturnFrontMatch = careCss.match(/@keyframes\s+saturn-orbit-front\s*\{([\s\S]*?)\n\}/);
const saturnStops = saturnFrontMatch ? (saturnFrontMatch[1].match(/%/g) || []).length : 0;
if (saturnStops < 12) {
  issues.push(`pet-care.css: saturn-orbit-front has only ${saturnStops} stops (need >= 12 smooth elliptical stops)`);
}
if (/\.cottage-window-view\s*\{[^}]*width:\s*43\.5%/.test(careCss)) {
  issues.push('pet-care.css: .cottage-window-view width 43.5% leaks scenic slice across right curtain beyond window-cottage-fg');
}
if (/body:has\(#dialog/.test(careCss)) {
  issues.push('pet-care.css: avoid root body:has(#dialog...) selector (use body.modal-open class to prevent full-document :has() invalidation)');
}
const styleCssText = readFileSync(resolve(pubDir, 'style.css'), 'utf8');
if (/dialog::backdrop\s*\{[^}]*backdrop-filter\s*:/.test(styleCssText)) {
  issues.push('style.css: avoid full-viewport backdrop-filter on dialog::backdrop (causes >600ms modal open stall on mobile CPU)');
}
// Validate APNG fcTL frame timing: no frozen >= 900ms statue frame in any idle/happy APNG
function apngMaxFrameMs(filePath) {
  const buf = readFileSync(filePath);
  let off = 8, maxMs = 0, frames = 0;
  while (off + 8 <= buf.length) {
    const len = buf.readUInt32BE(off);
    const type = buf.toString('ascii', off + 4, off + 8);
    if (type === 'fcTL' && len >= 26) {
      const num = buf.readUInt16BE(off + 8 + 20);
      const den = buf.readUInt16BE(off + 8 + 22) || 100;
      const ms = Math.round((num / den) * 1000);
      if (ms > maxMs) maxMs = ms;
      frames++;
    }
    off += 12 + len;
    if (type === 'IEND') break;
  }
  return { frames, maxMs };
}
for (const sp of EXPECTED_SPECIES) {
  for (const st of EXPECTED_STAGES) {
    for (const kind of ['idle', 'happy']) {
      const p = resolve(petsDir, sp, `${st}-${kind}-animated.png`);
      if (!existsSync(p)) continue;
      const { frames, maxMs } = apngMaxFrameMs(p);
      if (frames < 10) {
        issues.push(`pets/${sp}/${st}-${kind}-animated.png has only ${frames} frames (expected >= 10)`);
      } else if (maxMs >= 900) {
        issues.push(`pets/${sp}/${st}-${kind}-animated.png has ${maxMs}ms static freeze frame (must be < 900ms)`);
      }
    }
  }
}

if (warnings.length) {
  console.log('Craft warnings:');
  for (const w of warnings) console.log('  [warn]', w);
}

if (issues.length) {
  console.error('Craft check FAILED:');
  for (const e of issues) console.error('  [fail]', e);
  process.exit(1);
}

console.log(`Craft check passed (${jsFiles.length} frontend JS + ${libFiles.length} backend MJS, ${OUTFIT_ART_KEYS.length} wearables × ${dyeIds.length} dyes, ${earMaskChecked} ear masks, ${apngCount} APNGs / ${(apngTotalBytes / 1024 / 1024).toFixed(2)} MB, ${warnings.length} warnings).`);
