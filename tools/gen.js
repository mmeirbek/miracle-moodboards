const fs = require('fs'), path = require('path');
const OUT = process.argv[2];
const ICON_DIR = path.join(__dirname, 'node_modules/lucide-static/icons');
const ic = (n, s = 18) => fs.readFileSync(path.join(ICON_DIR, n + '.svg'), 'utf8')
  .replace(/<!--[\s\S]*?-->/g, '').replace(/width="24"/, `width="${s}"`).replace(/height="24"/, `height="${s}"`)
  .replace('<svg', '<svg class="ic"').trim();

const THEMES = [
{ id: '01-linear-dark', name: 'Linear / Vercel Dark', num: '01',
  mood: 'Тихий, точный, инженерный. Почти чёрный фон, тонкие линии в 1 px, один холодный акцент. Интерфейс не мешает думать — подходит для сосредоточенной работы.',
  best: 'взрослые и продвинутые ученики, длинные сессии практики, «рабочий инструмент»',
  fonts: [['Inter', 'заголовки и текст интерфейса'], ['JetBrains Mono', 'метки, числа, band-оценки']],
  gf: 'family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500',
  palette: [['Void', '#08090A'], ['Panel', '#0F1011'], ['Hairline', '#23252A'], ['Text', '#F7F8F8'], ['Muted', '#8A8F98'], ['Indigo', '#5E6AD2'], ['Success', '#4CB782']],
  vars: '--bg:#08090a;--surface:#0f1011;--surface2:#141517;--text:#f7f8f8;--muted:#8a8f98;--accent:#5e6ad2;--accent-ink:#fff;--accent2:#4cb782;--line:#23252a;--track:#1c1d20;--r:10px;--rb:7px;--bw:1px;--shadow:none;--hf:Inter;--bf:Inter;--hw:600;--frame:#23252a;--ls:-.02em',
  css: `.lbl,.tag,.num{font-family:'JetBrains Mono',monospace}.lbl{text-transform:uppercase;letter-spacing:.08em;font-size:11px}
.btn.p{box-shadow:inset 0 1px 0 rgba(255,255,255,.2)}.page{background:radial-gradient(900px 300px at 50% -80px,rgba(94,106,210,.18),transparent)}
.card:hover{border-color:#34373d}.bub.ai{background:#141517}.bub.me{background:#1b1d3a;border-color:#2e3270}.day.on{background:#5e6ad2;border-color:#5e6ad2}` },
{ id: '02-paper-warm', name: 'Тёплая бумага', num: '02',
  mood: 'Кремовый фон, засечки, карточки как страницы журнала. Спокойный и «человеческий» тон — обучение как чтение хорошей книги, а не гонка за баллами.',
  best: 'длинные тексты, Reading и Writing, эссе, дневник прогресса, «ментор»',
  fonts: [['Lora', 'заголовки (засечки)'], ['PT Sans', 'текст интерфейса']],
  gf: 'family=Lora:ital,wght@0,500;0,700;1,500&family=PT+Sans:wght@400;700',
  palette: [['Cream', '#F6F0E4'], ['Page', '#FFFBF2'], ['Rule', '#D9CDB4'], ['Ink', '#2B2418'], ['Faded', '#7A6D58'], ['Terracotta', '#B5532F'], ['Highlighter', '#F3D98B']],
  vars: '--bg:#f6f0e4;--surface:#fffbf2;--surface2:#f9f2e3;--text:#2b2418;--muted:#7a6d58;--accent:#b5532f;--accent-ink:#fffbf2;--accent2:#5b7b5a;--line:#d9cdb4;--track:#e9dfc8;--r:6px;--rb:4px;--bw:1px;--shadow:0 1px 0 #d9cdb4,0 8px 18px -12px rgba(80,55,20,.35);--hf:Lora;--bf:"PT Sans";--hw:700;--frame:#d9cdb4;--ls:0',
  css: `h1,h2,h3,.h{font-style:normal}.title em{font-style:italic;background:linear-gradient(transparent 60%,#f3d98b 60%)}
.btn{font-weight:700}.tag{font-style:italic;color:var(--accent)}.card{background-image:linear-gradient(var(--surface),var(--surface))}
.bub.ai{font-family:Lora,serif;font-style:italic;border-left:3px solid #b5532f}.sec-h{border-bottom:1px dotted var(--muted)}.bar{border-radius:2px}.bar i{border-radius:0}.day.on{background:#f3d98b;border-color:#b5532f;color:#2b2418}` },
{ id: '03-neubrutalism', name: 'Необрутализм', num: '03',
  mood: 'Громко и по-честному: толстые чёрные обводки, жёсткие смещённые тени, плашки кислотных цветов. Выглядит как стикеры — запоминается, но требует дисциплины в сетке.',
  best: 'молодая аудитория, лендинг и маркетинг, смелый бренд «против скучной школы»',
  fonts: [['Unbounded', 'заголовки'], ['Rubik', 'текст интерфейса']],
  gf: 'family=Unbounded:wght@500;700;900&family=Rubik:wght@400;500;700',
  palette: [['Paper', '#FFFBEB'], ['Black', '#111111'], ['Pink', '#FF5C8A'], ['Blue', '#5B8CFF'], ['Yellow', '#FFD93D'], ['Mint', '#3DDC97'], ['Lilac', '#B79CFF']],
  vars: '--bg:#fffbeb;--surface:#fff;--surface2:#ffd93d;--text:#111;--muted:#4a4a4a;--accent:#ff5c8a;--accent-ink:#111;--accent2:#5b8cff;--line:#111;--track:#fff;--r:12px;--rb:10px;--bw:3px;--shadow:6px 6px 0 #111;--hf:Unbounded;--bf:Rubik;--hw:900;--frame:#111;--ls:-.01em;--barh:18px',
  css: `.btn{box-shadow:4px 4px 0 #111;font-weight:700}.btn:hover{transform:translate(2px,2px);box-shadow:2px 2px 0 #111}.btn.g{box-shadow:none;border-color:#111;background:#fff}
.tag{background:#3ddc97;border:2px solid #111;padding:2px 8px;border-radius:999px;color:#111;font-weight:700}.card.y{background:#ffd93d}.card.b{background:#b79cff}
.bar{border:3px solid #111;border-radius:999px}.bar i{border-right:3px solid #111}.bub.ai{background:#b79cff;box-shadow:4px 4px 0 #111}.bub.me{background:#ffd93d;box-shadow:4px 4px 0 #111}
.inp{box-shadow:4px 4px 0 #111}.day.on{background:#ff5c8a;color:#111;box-shadow:2px 2px 0 #111}.swatch{border:3px solid #111;box-shadow:4px 4px 0 #111}.tabbar{background:#ffd93d}.side{background:#b79cff}` },
{ id: '04-glass-ios', name: 'Glassmorphism / iOS', num: '04',
  mood: 'Мягкие градиенты, матовое стекло, большие радиусы и воздух. Лёгкость и «премиальность» нативного iOS — интерфейс как будто парит над цветным фоном.',
  best: 'мобильное приложение, PWA на iPhone, дашборд прогресса и аналитика',
  fonts: [['Manrope', 'заголовки'], ['Inter', 'текст интерфейса']],
  gf: 'family=Manrope:wght@500;700;800&family=Inter:wght@400;500;600',
  palette: [['Mist Blue', '#C9D6FF'], ['Orchid', '#E2C7FF'], ['Blush', '#FFD6E8'], ['Ink Violet', '#1D1B3A'], ['Slate', '#5B5878'], ['Iris', '#6C63FF'], ['Sky', '#4FA3FF']],
  vars: '--bg:#dfe0ff;--surface:rgba(255,255,255,.5);--surface2:rgba(255,255,255,.35);--text:#1d1b3a;--muted:#5b5878;--accent:#6c63ff;--accent-ink:#fff;--accent2:#4fa3ff;--line:rgba(255,255,255,.75);--track:rgba(255,255,255,.55);--r:26px;--rb:999px;--bw:1px;--shadow:0 12px 32px -12px rgba(80,70,180,.35);--hf:Manrope;--bf:Inter;--hw:800;--frame:rgba(255,255,255,.7);--ls:-.02em',
  css: `body{background:linear-gradient(135deg,#c9d6ff 0%,#e2c7ff 50%,#ffd6e8 100%) fixed}.page{background:radial-gradient(500px 400px at 85% 10%,rgba(79,163,255,.35),transparent),radial-gradient(500px 400px at 5% 60%,rgba(255,150,200,.35),transparent)}
.card,.inp,.bub,.swatchw,.phone .screen,.desk,.side,.tabbar{-webkit-backdrop-filter:blur(22px) saturate(1.4);backdrop-filter:blur(22px) saturate(1.4)}
.btn.p{background:linear-gradient(135deg,#6c63ff,#4fa3ff);border-color:transparent;box-shadow:0 8px 18px -6px rgba(108,99,255,.6)}.btn{backdrop-filter:blur(12px)}
.bar i{background:linear-gradient(90deg,#6c63ff,#4fa3ff)}.bub.me{background:linear-gradient(135deg,#6c63ff,#4fa3ff);color:#fff;border:0}.day.on{background:linear-gradient(135deg,#ff9ad0,#ffb36b);border:0;color:#fff}
.screen,.desk{background:linear-gradient(160deg,#cbd6ff,#ecd0ff 55%,#ffd9e6)!important}` },
{ id: '05-playful-game', name: 'Игровой (Duolingo-стиль)', num: '05',
  mood: 'Яркие цвета, крупные скруглённые «кнопки-клавиши» с нижней гранью, стрики и очки. Учёба как игра: каждое действие — маленькая награда. Без персонажей — только формы и цвет.',
  best: 'удержание и мотивация, ежедневные серии, подростки и новички в IELTS',
  fonts: [['Nunito', 'заголовки (800–900)'], ['Mulish', 'текст интерфейса']],
  gf: 'family=Nunito:wght@600;800;900&family=Mulish:wght@400;600;800',
  palette: [['Feather Green', '#58CC02'], ['Green Edge', '#58A700'], ['Sky Blue', '#1CB0F6'], ['Sun', '#FFC800'], ['Flame', '#FF9600'], ['Snow', '#FFFFFF'], ['Charcoal', '#3C3C3C']],
  vars: '--bg:#fff;--surface:#fff;--surface2:#f7f7f7;--text:#3c3c3c;--muted:#777;--accent:#58cc02;--accent-b:#58a700;--accent-ink:#fff;--accent2:#1cb0f6;--line:#e5e5e5;--track:#e5e5e5;--r:20px;--rb:16px;--bw:2px;--shadow:0 4px 0 #e5e5e5;--hf:Nunito;--bf:Mulish;--hw:900;--frame:#e5e5e5;--ls:0;--barh:16px',
  css: `.btn{text-transform:uppercase;letter-spacing:.06em;font-weight:800;box-shadow:0 4px 0 #e5e5e5;padding:13px 20px}.btn.p{box-shadow:0 4px 0 #58a700}.btn.b{background:#1cb0f6;border-color:#1cb0f6;color:#fff;box-shadow:0 4px 0 #1899d6}
.btn:active{transform:translateY(3px);box-shadow:none}.bar{border-radius:999px}.bar i{border-radius:999px;background:#58cc02;box-shadow:inset 0 5px 0 rgba(255,255,255,.3)}
.day.on{background:#ff9600;border-color:#e08600;color:#fff;box-shadow:0 3px 0 #e08600}.tag{background:#ddf4ff;color:#1899d6;border-radius:10px;padding:3px 9px;font-weight:800;text-transform:uppercase;font-size:11px;letter-spacing:.05em}
.bub.ai{border:2px solid #e5e5e5;border-radius:18px}.bub.me{background:#1cb0f6;color:#fff;border-color:#1899d6;box-shadow:0 3px 0 #1899d6}.inp{border-radius:16px}.card.hl{border-color:#58cc02;background:#d7ffb8}
.streakbig{color:#ff9600}` },
{ id: '06-swiss-editorial', name: 'Швейцарский / Editorial', num: '06',
  mood: 'Строгая сетка, огромная типографика, чёрное на светлом, один красный акцент. Информация подаётся как в хорошем журнале: иерархия размером, а не декором.',
  best: 'серьёзный бренд, отчёты о прогрессе, аналитика band-оценок, печатные материалы',
  fonts: [['Inter Tight', 'заголовки и текст'], ['IBM Plex Mono', 'метки, числа']],
  gf: 'family=Inter+Tight:wght@400;500;700;900&family=IBM+Plex+Mono:wght@400;500',
  palette: [['Paper', '#F2F2F0'], ['Ink', '#111111'], ['Grey 60', '#6B6B68'], ['Grey 20', '#D4D4D0'], ['Signal Red', '#E30613']],
  vars: '--bg:#f2f2f0;--surface:#f2f2f0;--surface2:#e9e9e6;--text:#111;--muted:#6b6b68;--accent:#e30613;--accent-ink:#fff;--accent2:#111;--line:#111;--track:#d4d4d0;--r:0;--rb:0;--bw:1px;--shadow:none;--hf:"Inter Tight";--bf:"Inter Tight";--hw:900;--frame:#111;--ls:-.03em;--barh:6px',
  css: `h1.title{font-size:clamp(52px,9vw,128px)!important;line-height:.88;letter-spacing:-.035em}.lbl,.tag,.num,.btn{font-family:'IBM Plex Mono',monospace}.lbl{text-transform:uppercase;font-size:11px;letter-spacing:.04em}
.card{border-width:0;border-top:3px solid #111;padding:12px 0 16px;background:transparent}.btn{text-transform:uppercase;font-size:12px;letter-spacing:.04em}.btn.p{background:#111;border-color:#111}.btn.r{background:#e30613;border-color:#e30613;color:#fff}
.bar i{background:#111}.bar{border-radius:0}.day.on{background:#e30613;border-color:#e30613;color:#fff}.bub.ai{background:transparent;border-width:0;border-top:1px solid #111;padding:10px 0}.bub.me{background:#111;color:#f2f2f0}
.inp{border-width:0 0 2px 0}.big{font-size:84px;font-weight:900;letter-spacing:-.06em;line-height:.85}.sec-h{border-top:3px solid #111}.tabbar,.side{border-color:#111}.tag{color:#e30613}
.grid-lines{background-image:repeating-linear-gradient(90deg,rgba(17,17,17,.07) 0 1px,transparent 1px calc(100%/12))}` },
{ id: '07-pixel-retro', name: 'Пиксель-арт / Ретро', num: '07',
  mood: '8-битная палитра, пиксельный шрифт, ступенчатые рамки и сегментные полоски. Ностальгия по консолям: уровни, XP, «квесты» вместо уроков. Лица и фигуры не нужны — работают формы и цвет.',
  best: 'геймифицированный режим, «квесты» и уровни, фирменная фишка для соцсетей и TikTok',
  fonts: [['Press Start 2P', 'заголовки и кнопки'], ['VT323', 'текст интерфейса и чат']],
  gf: 'family=Press+Start+2P&family=VT323',
  palette: [['Night', '#1A1C2C'], ['Deep Blue', '#29366F'], ['Royal', '#3B5DC9'], ['Grass', '#38B764'], ['Gold', '#FFCD75'], ['Crimson', '#B13E53'], ['Bone', '#F4F4F4']],
  vars: '--bg:#1a1c2c;--surface:#29366f;--surface2:#1a1c2c;--text:#f4f4f4;--muted:#94b0c2;--accent:#38b764;--accent-ink:#1a1c2c;--accent2:#ffcd75;--line:#f4f4f4;--track:#1a1c2c;--r:0;--rb:0;--bw:4px;--shadow:none;--hf:"Press Start 2P";--bf:VT323;--hw:400;--frame:#f4f4f4;--ls:0;--barh:20px',
  css: `body{font-size:20px;image-rendering:pixelated}h1,h2,h3,.btn,.tag,.lbl,.num{font-family:'Press Start 2P',monospace!important;line-height:1.5}h1.title{font-size:clamp(22px,4vw,44px)!important;line-height:1.3}.btn,.tag,.lbl{font-size:10px!important;text-transform:uppercase}
.card,.btn,.inp,.bub,.bar,.day{box-shadow:inset -4px -4px 0 rgba(0,0,0,.35),inset 4px 4px 0 rgba(255,255,255,.18);border-color:#f4f4f4}
.btn.p{border-color:#a7f070}.bar i{background:repeating-linear-gradient(90deg,#38b764 0 12px,#1a1c2c 12px 14px)}.day.on{background:#ffcd75;border-color:#f4f4f4;color:#1a1c2c}
.bub.me{background:#3b5dc9}.bub.ai{background:#1a1c2c}.tag{color:#ffcd75}.page{background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);background-size:16px 16px}
.phone .screen,.desk{background-image:linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px);background-size:8px 8px}.ic{stroke-width:2.6;shape-rendering:crispEdges}.bub{font-size:20px}.inp{font-size:20px}.swatch{border:4px solid #f4f4f4}` },
{ id: '08-academic-navy', name: 'Академический: navy и золото', num: '08',
  mood: 'Тёмно-синий и золото, антиква, тонкие золотые линии. Ощущение университета и серьёзного экзамена: престиж, доверие, дисциплина.',
  best: 'родители и школы, премиум-тариф, симулятор настоящего экзамена, B2B',
  fonts: [['EB Garamond', 'заголовки (антиква)'], ['Source Sans 3', 'текст интерфейса']],
  gf: 'family=EB+Garamond:ital,wght@0,500;0,700;1,500&family=Source+Sans+3:wght@400;600;700',
  palette: [['Midnight Navy', '#0B1B33'], ['Oxford', '#112746'], ['Gold Rule', '#6B5A33'], ['Ivory', '#F3EBD8'], ['Mist', '#A9B3C4'], ['Antique Gold', '#C9A24B'], ['Steel Blue', '#8FA7CF']],
  vars: '--bg:#0b1b33;--surface:#112746;--surface2:#0e2140;--text:#f3ebd8;--muted:#a9b3c4;--accent:#c9a24b;--accent-ink:#0b1b33;--accent2:#8fa7cf;--line:rgba(201,162,75,.4);--track:#0b1b33;--r:3px;--rb:2px;--bw:1px;--shadow:0 14px 30px -18px #000;--hf:"EB Garamond";--bf:"Source Sans 3";--hw:700;--frame:rgba(201,162,75,.55);--ls:.01em',
  css: `h1.title,h2,h3{letter-spacing:.02em}.lbl,.tag{text-transform:uppercase;letter-spacing:.18em;font-size:11px;color:#c9a24b}.btn{letter-spacing:.08em;text-transform:uppercase;font-size:12px;font-weight:700}.btn.p{background:linear-gradient(#d8b45e,#b68d36);border-color:#e3c677}
.card{box-shadow:var(--shadow),inset 0 0 0 4px #112746,inset 0 0 0 5px rgba(201,162,75,.25)}.bar i{background:linear-gradient(90deg,#b68d36,#e3c677)}.bub.ai{font-family:'EB Garamond',serif;font-size:17px;border-left:2px solid #c9a24b}
.bub.me{background:#1a3560;border-color:#8fa7cf55}.day.on{background:#c9a24b;color:#0b1b33;border-color:#e3c677}.page{background:radial-gradient(800px 360px at 50% -100px,rgba(201,162,75,.14),transparent)}.sec-h{border-bottom:1px solid rgba(201,162,75,.4)}` },
];

const BASE = `
*{box-sizing:border-box;margin:0}html{-webkit-text-size-adjust:100%}
body{background:var(--bg);color:var(--text);font:400 16px/1.5 var(--bf),system-ui,sans-serif;letter-spacing:0}
h1,h2,h3,.h{font-family:var(--hf),serif;font-weight:var(--hw);letter-spacing:var(--ls);line-height:1.1}
.ic{flex:none;vertical-align:middle}.wrap{max-width:1280px;margin:0 auto;padding:40px 24px 80px}
.title{font-size:clamp(36px,6vw,76px);margin:10px 0 18px}.mood{max-width:62ch;font-size:18px;color:var(--muted)}.lbl{color:var(--muted);font-size:12px}
.sec{margin-top:56px}.sec-h{display:flex;justify-content:space-between;align-items:baseline;padding-bottom:10px;margin-bottom:22px;border-bottom:1px solid var(--line)}.sec-h h2{font-size:22px}
.nav{display:flex;justify-content:space-between;align-items:center;font-size:13px;color:var(--muted)}.nav a{color:var(--text);text-decoration:none;border-bottom:1px solid currentColor}
.sw{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:14px}.swatchw{display:flex;flex-direction:column;gap:8px}
.swatch{height:84px;border:1px solid var(--line);border-radius:var(--r)}.swatchw b{font-size:14px}.swatchw span{font:500 13px ui-monospace,Menlo,monospace;color:var(--muted)}
.fonts{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:18px}.fnt .big2{font-size:34px;line-height:1.15;margin:6px 0}
.samples{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:20px;align-items:start}.samples>div{display:flex;flex-direction:column;gap:12px}
.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.btn{font:600 14px var(--bf);display:inline-flex;gap:8px;align-items:center;justify-content:center;padding:10px 16px;border-radius:var(--rb);border:var(--bw) solid var(--line);background:var(--surface);color:var(--text);cursor:pointer;transition:.15s}
.btn.p{background:var(--accent);color:var(--accent-ink);border-color:var(--accent-b,var(--accent))}.btn.g{background:transparent}
.btn[disabled]{opacity:.45;cursor:not-allowed}
.card{background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--r);box-shadow:var(--shadow);padding:16px;display:flex;flex-direction:column;gap:10px}
.card h3{font-size:18px}.card p{font-size:14px;color:var(--muted)}.tag{font-size:12px;color:var(--muted);display:inline-flex;gap:6px;align-items:center;align-self:flex-start}
.bar{height:var(--barh,8px);background:var(--track);border-radius:var(--rb);overflow:hidden;border:0}.bar i{display:block;height:100%;background:var(--accent)}
.meta{display:flex;justify-content:space-between;font-size:13px;color:var(--muted)}.num{font-variant-numeric:tabular-nums}
.days{display:flex;gap:6px}.day{width:34px;height:34px;display:grid;place-items:center;border:var(--bw) solid var(--line);border-radius:var(--rb);font-size:12px;color:var(--muted)}.day.on{color:var(--accent-ink);background:var(--accent);border-color:var(--accent)}
.bub{max-width:88%;padding:10px 14px;border-radius:var(--r);border:var(--bw) solid var(--line);background:var(--surface);font-size:14px;line-height:1.45}.bub.me{align-self:flex-end;background:var(--accent);color:var(--accent-ink);border-color:var(--accent-b,var(--accent))}
.bub.ai{align-self:flex-start}.chat{display:flex;flex-direction:column;gap:10px}.who{font-size:11px;color:var(--muted);margin-bottom:2px}
.inp{display:flex;align-items:center;gap:10px;padding:10px 12px;background:var(--surface);border:var(--bw) solid var(--line);border-radius:var(--rb);color:var(--muted);font-size:14px}.inp span{flex:1}.inp .ic:last-child{color:var(--accent)}
.stack{display:flex;flex-direction:column;gap:12px}
/* mockups */
.fitw{width:100%;position:relative}.fit{transform-origin:top left;position:absolute;left:0;top:0}
.mocks{display:flex;flex-direction:column;gap:36px;align-items:stretch}.cap{margin-bottom:10px;font-size:13px;color:var(--muted)}
.phone{width:390px;height:844px;border:8px solid var(--frame);border-radius:48px;overflow:hidden;background:var(--bg);position:relative}
.screen{height:100%;display:flex;flex-direction:column;gap:12px;padding:44px 16px 0;background:var(--bg);overflow:hidden}
.screen .top{display:flex;justify-content:space-between;align-items:center}.screen .top h3{font-size:22px}
.notch{position:absolute;top:10px;left:50%;width:110px;height:26px;margin-left:-55px;background:var(--frame);border-radius:20px;opacity:.9;z-index:2}
.tabbar{margin:auto -16px 0;display:flex;justify-content:space-around;padding:12px 0 26px;border-top:var(--bw) solid var(--line);background:var(--surface)}.tabbar .t{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:10px;color:var(--muted)}.tabbar .t.on{color:var(--accent)}
.goal{display:flex;gap:12px;align-items:center;justify-content:space-between}.goal .num{font-size:30px;font-weight:700;font-family:var(--hf)}
.streakrow{display:flex;justify-content:space-between;align-items:center}.streakbig{display:flex;align-items:center;gap:6px;font:var(--hw) 20px var(--hf);color:var(--accent2)}
.desk{width:1200px;height:720px;border:var(--bw) solid var(--frame);border-radius:calc(var(--r) + 4px);overflow:hidden;display:grid;grid-template-columns:210px 1fr 330px;background:var(--bg)}
.side{padding:20px 14px;border-right:var(--bw) solid var(--line);background:var(--surface);display:flex;flex-direction:column;gap:6px}
.side .logo{display:flex;gap:8px;align-items:center;font:var(--hw) 18px var(--hf);margin-bottom:16px}.side .n{display:flex;gap:10px;align-items:center;padding:9px 10px;border-radius:var(--rb);color:var(--muted);font-size:14px}.side .n.on{background:var(--accent);color:var(--accent-ink)}
.dmain{padding:24px 26px;display:flex;flex-direction:column;gap:16px;overflow:hidden}.dmain h3{font-size:28px}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.stats .card{gap:6px}.stats .num{font:var(--hw) 30px var(--hf)}
.two{display:grid;grid-template-columns:1fr 1fr;gap:14px}.dchat{border-left:var(--bw) solid var(--line);padding:22px 18px;display:flex;flex-direction:column;gap:12px;background:var(--surface2)}.dchat .chat{flex:1}
.foot{margin-top:60px;font-size:12px;color:var(--muted)}
`;

const FIT = `<script>
function fit(){document.querySelectorAll('.fitw').forEach(w=>{const f=w.firstElementChild;const s=Math.min(1,w.clientWidth/+w.dataset.w);f.style.transform='scale('+s+')';w.style.height=(+w.dataset.h*s)+'px'})}
addEventListener('resize',fit);addEventListener('load',fit);(document.fonts&&document.fonts.ready||Promise.resolve()).then(fit);fit();
</script>`;

const lessonCard = (hl) => `<div class="card ${hl || ''}"><span class="tag">${ic('book-open', 14)} Reading · 25 мин</span><h3>Matching Headings: стратегия</h3><p>Находим главную мысль абзаца за 20 секунд.</p><div class="bar"><i style="width:60%"></i></div><div class="meta"><span>3 из 5 шагов</span><span class="num">60%</span></div><div class="row"><button class="btn p">${ic('play', 16)} Продолжить</button></div></div>`;
const streak = () => `<div class="stack"><div class="streakrow"><div class="streakbig">${ic('flame', 22)} <span class="num">12</span> дней подряд</div><span class="lbl">цель: 30</span></div><div class="days">${['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map((d, i) => `<div class="day ${i < 5 ? 'on' : ''}">${i < 5 ? ic('check', 16) : d}</div>`).join('')}</div></div>`;
const chat = () => `<div class="chat"><div><div class="who lbl">Коуч</div><div class="bub ai">Связки в эссе слабые. Замени «also» на «Moreover» и добавь пример к аргументу.</div></div><div class="bub me">Покажи пример с Moreover</div></div>`;
const input = (ph = 'Спросить коуча…') => `<div class="inp">${ic('mic', 18)}<span>${ph}</span>${ic('send', 18)}</div>`;
const goal = () => `<div class="card goal"><div class="stack" style="gap:4px"><span class="lbl">IELTS Academic · цель</span><span class="num">Band 7.5</span><span class="meta">сейчас 6.5 · 42 дня до экзамена</span></div>${ic('target', 40)}</div>`;

function phone() {
  return `<div class="phone"><div class="notch"></div><div class="screen">
<div class="top"><div><span class="lbl">Доброе утро</span><h3>Сегодня 3 задачи</h3></div><button class="btn g" style="padding:8px">${ic('bell', 20)}</button></div>
${goal()}${streak()}${lessonCard('hl')}
<div class="chat"><div class="bub ai">Готов разобрать твоё эссе?</div></div>${input()}
<div class="tabbar"><div class="t on">${ic('house', 22)}Главная</div><div class="t">${ic('library', 22)}Курсы</div><div class="t">${ic('message-circle', 22)}Коуч</div><div class="t">${ic('chart-line', 22)}Прогресс</div></div></div></div>`;
}
function desk() {
  const nav = [['house', 'Главная', 1], ['library', 'Курсы'], ['message-circle', 'Чат с коучем'], ['pen-line', 'Практика'], ['chart-line', 'Прогресс'], ['user', 'Профиль']];
  return `<div class="desk"><div class="side"><div class="logo">${ic('graduation-cap', 22)} Coach</div>${nav.map(n => `<div class="n ${n[2] ? 'on' : ''}">${ic(n[0], 18)}${n[1]}</div>`).join('')}</div>
<div class="dmain"><div><span class="lbl">Вторник · IELTS Academic</span><h3>Доброе утро, Алия</h3></div>
<div class="stats"><div class="card"><span class="lbl">Цель</span><span class="num">7.5</span><div class="bar"><i style="width:72%"></i></div></div><div class="card"><span class="lbl">Серия</span><span class="num" style="color:var(--accent2)">12 дн.</span><div class="days">${[1, 1, 1, 1, 1, 0, 0].map(o => `<div class="day ${o ? 'on' : ''}" style="width:20px;height:20px;font-size:0">${o ? ic('check', 11) : ''}</div>`).join('')}</div></div><div class="card"><span class="lbl">Осталось</span><span class="num">42 дня</span><span class="meta">до экзамена</span></div></div>
<div class="sec-h" style="margin:4px 0 0;padding-bottom:6px"><h2 style="font-size:18px">Продолжить</h2><span class="lbl">все курсы</span></div>
<div class="two">${lessonCard('hl')}<div class="card"><span class="tag">${ic('headphones', 14)} Listening · Section 3</span><h3>Конспект лекции за 30 минут</h3><p>Ловим числа и названия.</p><div class="bar"><i style="width:25%"></i></div><div class="meta"><span>1 из 4 шагов</span><span class="num">25%</span></div><div class="row"><button class="btn">${ic('play', 16)} Начать</button></div></div></div></div>
<div class="dchat"><div class="row" style="justify-content:space-between"><h3 style="font-size:18px">Коуч</h3>${ic('sparkles', 18)}</div>${chat()}${input()}</div></div>`;
}

function page(t, i) {
  const prev = THEMES[(i + 7) % 8], next = THEMES[(i + 1) % 8];
  return `<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${t.num} · ${t.name} — мудборд</title>

<link href="fonts/${t.id}.css" rel="stylesheet">
<style>:root{${t.vars}}${BASE}${t.css}</style></head><body><div class="page"><div class="wrap">
<div class="nav"><a href="index.html">← Все мудборды</a><span class="lbl">${t.num} / 08</span></div>
<span class="lbl" style="display:block;margin-top:36px">Мудборд ${t.num} · учебный ИИ-коуч</span>
<h1 class="title">${t.name}</h1><p class="mood">${t.mood}</p>
<div class="sec"><div class="sec-h"><h2>Палитра</h2><span class="lbl">${t.palette.length} цветов</span></div><div class="sw">${t.palette.map(p => `<div class="swatchw"><div class="swatch" style="background:${p[1]}"></div><b>${p[0]}</b><span>${p[1]}</span></div>`).join('')}</div></div>
<div class="sec"><div class="sec-h"><h2>Шрифты</h2><span class="lbl">Google Fonts, OFL</span></div><div class="fonts">
<div class="fnt"><span class="lbl">${t.fonts[0][1]}</span><div class="big2 h">${t.fonts[0][0]}: Учись умнее</div><span class="lbl">Aa Бб Вв 0123 — ${t.fonts[0][0]}</span></div>
<div class="fnt"><span class="lbl">${t.fonts[1][1]}</span><div class="big2" style="font-size:24px;font-family:var(--bf)">${t.fonts[1][0]}: Подготовка к IELTS за 6 недель с ИИ-коучем</div><span class="lbl">Aa Бб Вв 0123 — ${t.fonts[1][0]}</span></div></div></div>
<div class="sec"><div class="sec-h"><h2>Образцы UI</h2><span class="lbl">кнопки · урок · прогресс · чат · поле</span></div><div class="samples">
<div><span class="lbl">Кнопки</span><div class="row"><button class="btn p">${ic('play', 16)} Начать урок</button><button class="btn">Позже</button><button class="btn g">Пропустить</button><button class="btn" disabled>${ic('lock', 16)} Закрыто</button></div>
<span class="lbl">Прогресс</span><div class="stack"><div class="meta"><span>Band 6.5 → 7.5</span><span class="num">68%</span></div><div class="bar"><i style="width:68%"></i></div></div>${streak()}</div>
<div><span class="lbl">Карточка урока</span>${lessonCard()}</div>
<div><span class="lbl">Чат с ИИ</span>${chat()}<span class="lbl">Поле ввода</span>${input()}</div></div></div>
<div class="sec"><div class="sec-h"><h2>Мини-макет главного экрана</h2><span class="lbl">телефон 390 px · десктоп</span></div><div class="mocks">
<div><div class="cap">Десктоп</div><div class="fitw" data-w="1200" data-h="720"><div class="fit">${desk()}</div></div></div>
<div><div class="cap">Телефон · iPhone 14 · 390 × 844</div><div class="fitw" data-w="390" data-h="844" style="max-width:390px"><div class="fit">${phone()}</div></div></div></div></div>
<div class="foot">Иконки: Lucide (ISC). Шрифты: Google Fonts (SIL OFL / Apache 2.0). Без лиц, персонажей и животных. <a href="${prev.id}.html" style="color:inherit">‹ ${prev.num}</a> · <a href="${next.id}.html" style="color:inherit">${next.num} ›</a></div>
</div></div>${FIT}</body></html>`;
}

THEMES.forEach((t, i) => fs.writeFileSync(path.join(OUT, t.id + '.html'), page(t, i)));

const bestMap = THEMES.map(t => `<a class="c" href="${t.id}.html"><img loading="lazy" src="png/${t.id}-desktop.png" alt="${t.name}"><div><b>${t.num} · ${t.name}</b><span>${t.best}</span><span class="sw2">${t.palette.map(p => `<i style="background:${p[1]}"></i>`).join('')}</span></div></a>`).join('');
fs.writeFileSync(path.join(OUT, 'index.html'), `<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Мудборды 2026-12-08 — учебный ИИ-коуч</title>
<style>*{box-sizing:border-box;margin:0}body{background:#f4f4f2;color:#141414;font:16px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}.w{max-width:1280px;margin:0 auto;padding:40px 24px 80px}h1{font-size:clamp(28px,4vw,44px);letter-spacing:-.02em}p{color:#555;margin:8px 0 28px;max-width:70ch}
.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:20px}.c{display:block;background:#fff;border:1px solid #deded9;border-radius:14px;overflow:hidden;text-decoration:none;color:inherit;transition:.15s}.c:hover{transform:translateY(-3px);box-shadow:0 12px 28px -14px rgba(0,0,0,.35)}
.c img{width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top;display:block;border-bottom:1px solid #deded9}.c div{padding:14px 16px;display:flex;flex-direction:column;gap:6px}.c span{font-size:13px;color:#666}.sw2{display:flex;gap:4px;margin-top:4px}.sw2 i{width:20px;height:20px;border-radius:50%;border:1px solid rgba(0,0,0,.15)}</style></head><body><div class="w">
<h1>8 мудбордов для учебного ИИ-коуча</h1><p>Подготовка к IELTS, курсы, прогресс, чат с ИИ. Для moloko learn и Miracle. Каждый мудборд: палитра, шрифты, образцы UI и макеты (телефон 390 px и десктоп). 2026-12-08.</p>
<div class="g">${bestMap}</div><p style="margin-top:36px;font-size:13px">Иконки и лицензии: см. <a href="CREDITS.md">CREDITS.md</a>.</p></div></body></html>`);
console.log('ok');
