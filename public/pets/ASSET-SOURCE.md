# Pet & Cottage Art Assets

## 1. Unified Storybook Watercolor Pet Roster (6 Species × 4 Stages)

All 6 companion species in `public/pets/<species>/` share a single unified children's picture-book watercolor illustration style: warm-brown ink lines (`#553828`), soft pastel watercolor washes, subtle cold-pressed paper grain, and an upright front-facing chibi sitting proportion matching `window-cottage.webp`:

- `nuonuo-seal` — **糯糯海豹**（观星慢行家）
- `cloud-fox` — **晴空云狐**（追云气象员）
- `pocket-glider` — **兜兜鼯鼠**（森果采集家）
- `moon-bunny` — **月桂垂耳兔**（草木调香师）
- `cottonpod-hermit` — **棉桃寄居蟹**（海岛拾贝客 · 棉桃壳背在肩后，头颈清爽可完整穿搭）
- `moss-dragon` — **墨墨小书龙**（博物藏书家）

Each species directory includes 6 PNG/APNG assets (512 × 512 RGBA transparent canvas):
- `young.png` — 幼年态正坐立绘
- `winged.png` — 成长态正坐立绘
- `moon.png` — 灵阶初绽正坐立绘（第二次孵化后）
- `star.png` — 满阶星海正坐立绘（最终成长形态）
- `young-idle-animated.png` — 幼年态轻呼吸多帧 APNG
- `winged-idle-animated.png` — 成长态轻呼吸多帧 APNG

## 2. 5-Layer Watercolor Paper-Doll Atelier & Regional Dyes

- **46 Wearable Pieces** (`public/illustrations.js`, `public/pet-catalog.js`): 36 shop outfits + 10 route-master prestige heirlooms rendered with multi-stop watercolor gradients, soft contact cast shadows, ear/antler clearance crowns, rear hat brims, unbroken contoured scarves/collars, and secondary motion (`outfit-fx-float`, `outfit-fx-orbit`, `outfit-fx-flutter`, `outfit-fx-cozy`).
- **8 Natural Dye Palettes (`NATURAL_DYES`)**: Collected organically from regional travel stops (`matcha`, `ochre`, `lapis`, `aurora`, `rosewood`, `amber`, `starlight`) and applied per slot in the Forest Tailor Atelier.

## 3. Cottage Scene & Route-Master Scenic Windows

窗边小屋背景 `window-cottage.webp` 为原创绘本木屋场景，支持 4 档等级光影氛围（暖阳午后 / 春樱微风 / 听雨屋檐 / 星夜灯火）、4 款主题集章满章解锁真景木窗（红叶庭院 / 大漠月牙 / 雪山红火车 / 极光冰湾），以及最多 3 件可点按互动发声的立体旅行珍玩陈列。
