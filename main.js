/* ═══════════════ ЯЗЫК ═══════════════ */
// Тексты — в content.js. Английский — по умолчанию, русский — по кнопке RU, выбор запоминается.
const LANGS = ['en', 'ru'];
const fromUrl = new URLSearchParams(location.search).get('lang');
let lang = LANGS.includes(fromUrl) ? fromUrl : (localStorage.getItem('obitel-lang') || 'en');
if (!LANGS.includes(lang)) lang = 'en';
const C = () => CONTENT[lang];
const get = (path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), C()) ?? '';
const t = (o) => (o && typeof o === 'object' && !Array.isArray(o) ? o[lang] ?? o.en : o);
const views = (h) => (h.n === 3 ? C().houses.views3 : C().houses.views4);
const src = (h, i) => `assets/heroes/${h.slug}-${i}.webp`;
const $ = (id) => document.getElementById(id);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ═══════════════ ГЕНЕРАТОР LOW-POLY ГОР ═══════════════ */
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const mix = (a, b, t) => {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [p(a), p(b)];
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('');
};
const poly = (pts, fill, extra = '') => `<polygon points="${pts.map((p) => p.join(',')).join(' ')}" fill="${fill}" ${extra}/>`;
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

function mountain({ x, y, w, base, light, shade, snow }) {
  const P = [x, y], L = [x - w * (0.9 + rnd() * 0.2), base], R = [x + w * (0.9 + rnd() * 0.2), base];
  const F = [x + w * (rnd() * 0.4 - 0.15), base];
  const Q = [x - w * 0.45, y + (base - y) * (0.5 + rnd() * 0.15)];
  const S = [x + w * 0.42, y + (base - y) * (0.45 + rnd() * 0.15)];
  let s = '';
  s += poly([L, P, Q], light);
  s += poly([Q, P, F], mix(light, '#ffffff', 0.12));
  s += poly([L, Q, F], mix(light, shade, 0.35));
  s += poly([P, R, S], shade);
  s += poly([P, S, F], mix(shade, light, 0.22));
  s += poly([S, R, F], mix(shade, '#000000', 0.12));
  if (snow) {
    const t = 0.2, a = lerp(P, L, t), b = lerp(P, R, t * 0.9), m = lerp(P, F, t * 1.3);
    s += poly([P, a, lerp(a, m, 0.5), m], snow);
    s += poly([P, m, lerp(m, b, 0.5), b], mix(snow, shade, 0.4));
  }
  return s;
}
const range = (peaks, base, light, shade, snow) =>
  peaks.map(([x, y, w]) => mountain({ x, y, w, base, light, shade, snow })).join('');

const defs = `
  <defs>
    <filter id="blur8"><feGaussianBlur stdDeviation="8"/></filter>
    <filter id="blur20"><feGaussianBlur stdDeviation="20"/></filter>
    <filter id="glow"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f3b39a" stop-opacity="0"/><stop offset="1" stop-color="#f3b39a" stop-opacity=".55"/>
    </linearGradient>
    <linearGradient id="fall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#b9c6ff" stop-opacity=".9"/>
    </linearGradient>
    <linearGradient id="beam" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0" stop-color="#ffe2b0" stop-opacity=".55"/><stop offset="1" stop-color="#ffe2b0" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="cliff" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#3d2a5e"/><stop offset="1" stop-color="#1f1733"/>
    </linearGradient>
    <linearGradient id="toNight" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1f1733" stop-opacity="0"/><stop offset="1" stop-color="#1f1733"/>
    </linearGradient>
    <radialGradient id="lamp"><stop offset="0" stop-color="#ffe0a8"/><stop offset=".25" stop-color="#ffc77a" stop-opacity=".7"/><stop offset="1" stop-color="#ffb070" stop-opacity="0"/></radialGradient>
  </defs>`;

/* сама Обитель — монастырь на вершине: скала, стена, колокольня и храмы с луковками */
function monastery(x, y, k = 1) {
  const C = { lit: '#7d5ca8', mid: '#5f4389', shade: '#432c63', roof: '#2f1d4a', rim: '#f5b08a', glass: '#ffd89a' };
  const arch = (wx, wy, w, h, fill = C.glass, glow = true) =>
    `<path d="M${wx} ${wy + h}V${wy + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${wy + h}Z" fill="${fill}"${glow ? ` filter="url(#glow)" class="win" style="animation-delay:-${(Math.random() * 6).toFixed(2)}s"` : ''}/>`;
  // объём: светлая грань слева, тень справа
  const block = (x1, x2, y1, y2, split = 0.58) => {
    const m = x1 + (x2 - x1) * split;
    return `<rect x="${x1}" y="${y1}" width="${m - x1}" height="${y2 - y1}" fill="${C.lit}"/>` +
      `<rect x="${m}" y="${y1}" width="${x2 - m}" height="${y2 - y1}" fill="${C.shade}"/>` +
      `<line x1="${x1 + 0.6}" y1="${y1}" x2="${x1 + 0.6}" y2="${y2}" stroke="${C.rim}" stroke-width="1.2" opacity=".55"/>`;
  };
  // луковичный купол на барабане
  const dome = (cx, base, w, h, spire = 10) => {
    const r = w / 2;
    return `<path d="M${cx - r} ${base}C${cx - r * 1.45} ${base - h * 0.35} ${cx - r * 0.55} ${base - h * 0.7} ${cx} ${base - h}` +
      `C${cx + r * 0.55} ${base - h * 0.7} ${cx + r * 1.45} ${base - h * 0.35} ${cx + r} ${base}Z" fill="${C.roof}"/>` +
      `<path d="M${cx - r} ${base}C${cx - r * 1.45} ${base - h * 0.35} ${cx - r * 0.55} ${base - h * 0.7} ${cx} ${base - h}` +
      `C${cx - r * 0.2} ${base - h * 0.62} ${cx - r * 0.55} ${base - h * 0.3} ${cx - r * 0.35} ${base}Z" fill="#6c4d96"/>` +
      `<path d="M${cx - r} ${base}C${cx - r * 1.45} ${base - h * 0.35} ${cx - r * 0.55} ${base - h * 0.7} ${cx} ${base - h}" fill="none" stroke="${C.rim}" stroke-width="1.2" opacity=".7"/>` +
      `<line x1="${cx}" y1="${base - h}" x2="${cx}" y2="${base - h - spire}" stroke="${C.roof}" stroke-width="1.6"/>` +
      `<line x1="${cx - 3}" y1="${base - h - spire * 0.6}" x2="${cx + 3}" y2="${base - h - spire * 0.6}" stroke="${C.roof}" stroke-width="1.4"/>`;
  };

  return `<g transform="translate(${x} ${y}) scale(${k})">
    <polygon class="beam" points="-14,-150 14,-150 80,-470 -80,-470" fill="url(#beam)" opacity=".45"/>
    <ellipse cx="0" cy="-58" rx="130" ry="80" fill="url(#lamp)" opacity=".28"/>

    <!-- скала -->
    <polygon points="-104,26 -74,2 -40,-6 0,-10 46,-6 78,4 106,28 62,44 0,50 -64,42" fill="#3a2656"/>
    <polygon points="-74,2 -40,-6 0,-10 -8,14 -62,20 -104,26" fill="#6a4b8c"/>
    <polygon points="0,-10 46,-6 78,4 106,28 44,24 -8,14" fill="#4a3168"/>
    <polygon points="-62,20 -8,14 44,24 0,50 -64,42 -104,26" fill="#2c1d45"/>
    <polyline points="-104,26 -74,2 -40,-6 0,-10" fill="none" stroke="${C.rim}" stroke-width="1.4" opacity=".6"/>


    <!-- стена с арками -->
    <rect x="-80" y="-24" width="164" height="20" fill="${C.mid}"/>
    <rect x="-80" y="-27" width="164" height="4" fill="${C.roof}"/>
    ${[-70, -52, 24, 42, 60].map((ax) => arch(ax, -19, 8, 13, '#2a1b40', false)).join('')}
    ${[-70, -52, 24, 42, 60].map((ax) => arch(ax + 2, -16, 4, 9, C.glass, true)).join('')}

    <!-- левая часовня со скатной крышей -->
    ${block(-72, -38, -60, -27)}
    <polygon points="-77,-60 -55,-84 -33,-60" fill="${C.roof}"/>
    <polyline points="-77,-60 -55,-84" fill="none" stroke="${C.rim}" stroke-width="1.2" opacity=".6"/>
    <line x1="-55" y1="-84" x2="-55" y2="-94" stroke="${C.roof}" stroke-width="1.6"/><line x1="-58" y1="-90" x2="-52" y2="-90" stroke="${C.roof}" stroke-width="1.4"/>
    ${arch(-59, -52, 8, 16)}

    <!-- правый храм с куполом -->
    ${block(18, 60, -64, -27)}
    <polygon points="14,-64 39,-72 64,-64" fill="${C.roof}"/>
    ${block(30, 48, -84, -70, 0.55)}
    ${dome(39, -84, 22, 28, 12)}
    ${arch(24, -56, 7, 16)}${arch(40, -56, 7, 16)}${arch(36, -81, 6, 9)}

    <!-- колокольня -->
    ${block(-14, 14, -76, -27)}
    ${block(-10, 10, -108, -76)}
    <rect x="-16" y="-79" width="32" height="4" fill="${C.roof}"/>
    <rect x="-12" y="-111" width="24" height="4" fill="${C.roof}"/>
    ${block(-6, 6, -122, -110, 0.5)}
    ${dome(0, -122, 15, 24, 14)}
    <circle cx="0" cy="-163" r="3" fill="${C.glass}" filter="url(#glow)"/>
    ${arch(-5, -103, 10, 20)}
    <line x1="0" y1="-98" x2="0" y2="-83" stroke="${C.roof}" stroke-width="1.2"/>
    ${arch(-4, -66, 8, 13)}
    <path d="M-7 -4V-20a7 7 0 0 1 14 0V-4Z" fill="${C.glass}" filter="url(#glow)"/>
    <path d="M-7 -4V-20a7 7 0 0 1 14 0V-4Z" fill="none" stroke="${C.roof}" stroke-width="1.6"/>
  </g>`;
}

function lantern(x, y, h = 46) {
  return `<g><circle class="lamp-glow" style="animation-delay:-${(Math.random() * 4).toFixed(2)}s" cx="${x}" cy="${y - h}" r="38" fill="url(#lamp)"/><line x1="${x}" y1="${y}" x2="${x}" y2="${y - h}" stroke="#1d132e" stroke-width="3"/>
    <rect x="${x - 4}" y="${y - h - 6}" width="8" height="10" fill="#ffe2a8"/></g>`;
}

function cliff(points, rim) {
  const pts = points.map((p) => p.join(',')).join(' ');
  let facets = '';
  for (let i = 1; i < points.length - 2; i += 2) {
    const a = points[i], b = points[i + 1], c = [Math.min(a[0], b[0]) - 60 - rnd() * 60, (a[1] + b[1]) / 2 + 60];
    facets += poly([a, b, c], 'rgba(255,255,255,.05)');
  }
  return `<polygon points="${pts}" fill="url(#cliff)"/>${facets}
    <polyline points="${rim.map((p) => p.join(',')).join(' ')}" fill="none" stroke="#f5ad84" stroke-width="3" opacity=".75"/>`;
}

/* ── слои сцены ── */
function buildScene() {
  seed = 11;
  $('l-far').innerHTML = defs +
    range([[180, 300, 330], [560, 360, 300], [930, 230, 380], [1300, 320, 330], [1580, 280, 300]], 700, '#dcc3e6', '#9f86c2', '#fbefff') +
    `<rect x="0" y="380" width="1600" height="340" fill="url(#haze)"/>`;

  let clouds = defs;
  [[200, 560, 260, 40, .55], [520, 610, 320, 44, .6], [900, 590, 360, 46, .55], [1280, 600, 300, 40, .6],
   [1500, 540, 220, 30, .45], [700, 520, 220, 26, .4], [80, 620, 240, 34, .5]].forEach(([cx, cy, rx, ry, o], i) => {
    clouds += `<g class="cloud" style="animation-delay:-${i * 7}s"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${i % 2 ? '#fff1f0' : '#f6cfd6'}" opacity="${o}" filter="url(#blur20)"/></g>`;
  });
  const bird = (dx, dy, sc, d) => `<g transform="translate(${dx} ${dy}) scale(${sc})"><path class="wing" style="animation-delay:${d}s" d="M0 0Q6-7 12 0Q18-7 24 0" fill="none" stroke="#3b2758" stroke-width="2.2" stroke-linecap="round"/></g>`;
  clouds += `<g class="birds">${bird(0, 0, 1, 0)}${bird(34, -14, .8, .2)}${bird(26, 18, .7, .35)}${bird(62, 4, .6, .1)}</g>`;
  clouds += `<g class="birds birds--late">${bird(0, 0, .7, .15)}${bird(26, -10, .55, .3)}</g>`;
  $('l-clouds').innerHTML = clouds;

  seed = 5;
  $('l-mid').innerHTML = defs +
    range([[140, 520, 300], [470, 560, 250], [1130, 560, 260], [1470, 500, 300]], 840, '#b58cc2', '#6c4d92') +
    mountain({ x: 800, y: 500, w: 320, base: 840, light: '#c497c8', shade: '#73519a' }) +
    `<rect x="796" y="540" width="9" height="310" fill="url(#fall)" opacity=".55"/>
     <rect x="799.5" y="540" width="2" height="310" fill="#fff" opacity=".6"/>
     <line class="flow" x1="798.5" y1="548" x2="798.5" y2="850" stroke="#fff" stroke-width="1.6" stroke-dasharray="16 22"/>
     <line class="flow flow--b" x1="802.5" y1="548" x2="802.5" y2="850" stroke="#e6ecff" stroke-width="1.2" stroke-dasharray="10 30"/>
     <ellipse class="mist" cx="801" cy="840" rx="70" ry="16" fill="#fff" opacity=".55" filter="url(#blur8)"/>` +
    monastery(800, 504, 0.85) +
    `<rect x="0" y="700" width="1600" height="200" fill="url(#haze)" opacity=".6"/>`;

  seed = 3;
  const leftPts = [[-60, 900], [-60, 250], [80, 290], [170, 380], [250, 470], [300, 560], [360, 640], [420, 760], [480, 900]];
  const rim = leftPts.slice(2, 8);
  const left = cliff(leftPts, rim) + lantern(250, 470) + lantern(300, 560) + lantern(362, 642) + lantern(420, 760);
  $('l-near').innerHTML = defs + left + `<g transform="translate(1600 0) scale(-1 1)">${left}</g>`;

  seed = 9;
  let rocks = '';
  [[420, 880, 110, 60], [600, 900, 90, 44], [760, 905, 60, 30], [860, 902, 70, 34], [1010, 896, 100, 50], [1180, 885, 120, 62],
   [250, 900, 140, 70], [1360, 900, 150, 74]].forEach(([x, y, w, h]) => {
    const top = [x + (rnd() - 0.5) * w * 0.4, y - h];
    rocks += poly([[x - w, y], top, [x + w, y]], '#3a2756') + poly([[x - w, y], top, [x - w * 0.1, y]], '#7c5a9e') +
      poly([top, [x + w * 0.2, y - h * 0.3], [x + w, y]], '#2a1c42');
  });
  $('l-front').innerHTML = defs +
    `<path d="M760 900 Q790 860 801 850 Q812 860 850 900Z" fill="#c9d2ff" opacity=".7"/>` + rocks +
    `<rect x="0" y="780" width="1600" height="120" fill="url(#toNight)"/>`;

  const stars = document.querySelector('.stars');
  for (let i = 0; i < 70; i++) {
    const s = document.createElement('i');
    s.style.cssText = `left:${rnd() * 100}%;top:${rnd() * 100}%;opacity:${0.3 + rnd() * 0.7};animation-delay:-${rnd() * 4}s`;
    stars.appendChild(s);
  }
}

function buildHills() {
  seed = 21;
  $('stage-hills').innerHTML = defs +
    range([[150, 250, 320], [560, 300, 280], [980, 220, 340], [1420, 270, 320]], 520, '#6d4f93', '#3c2a5c') +
    `<rect x="0" y="400" width="1600" height="100" fill="url(#toNight)" opacity=".6"/>`;
  seed = 33;
  $('world-hills').innerHTML = defs +
    range([[120, 240, 300], [480, 280, 260], [1120, 270, 280], [1480, 230, 300]], 520, '#8b5f95', '#4a3266') +
    mountain({ x: 800, y: 170, w: 320, base: 520, light: '#9c6ba3', shade: '#553a75' }) +
    monastery(800, 174, 0.7) +
    `<rect x="0" y="380" width="1600" height="120" fill="url(#toNight)"/>`;
}

/* ═══════════════ ПАРАЛЛАКС ═══════════════ */
function parallax() {
  const layers = [...document.querySelectorAll('.scene [data-depth]')];
  const title = document.querySelector('.title');
  let mx = 0, my = 0, tx = 0, ty = 0;
  addEventListener('pointermove', (e) => {
    mx = (e.clientX / innerWidth) * 2 - 1;
    my = (e.clientY / innerHeight) * 2 - 1;
  });
  const tick = () => {
    tx += (mx - tx) * 0.06; ty += (my - ty) * 0.06;
    const sy = scrollY;
    if (sy < innerHeight * 1.2) {
      layers.forEach((l) => {
        const d = +l.dataset.depth, s = +(l.dataset.scroll || 0);
        l.style.transform = `translate3d(${-tx * d * 60}px, ${-ty * d * 26 + sy * s}px, 0)`;
      });
      title.style.opacity = Math.max(0, 1 - sy / (innerHeight * 0.55));
    }
    requestAnimationFrame(tick);
  };
  if (!reduced) tick();
}

/* ═══════════════ ПРОВОДНИКИ ═══════════════ */
function heroes() {
  let cur = 0, view = 1;
  const stage = $('stage'), img = $('h-img'), fig = $('h-figure');

  HEROES.forEach((h, i) => {
    const b = document.createElement('button');
    b.innerHTML = `<img src="${src(h, 1)}" alt=""><span>${h.name}</span><small></small>`;
    b.onclick = () => show(i);
    $('roster').appendChild(b);
    for (let k = 2; k <= h.n; k++) new Image().src = src(h, k);
  });

  function setView(v, animate = true) {
    const h = HEROES[cur];
    view = ((v - 1 + h.n) % h.n) + 1;
    if (animate) {
      img.classList.add('swap');
      setTimeout(() => { img.src = src(h, view); img.classList.remove('swap'); }, 160);
    } else img.src = src(h, view);
    img.alt = `${h.name} — ${views(h)[view - 1].toLowerCase()}`;
    [...$('h-views').children].forEach((b, i) => b.setAttribute('aria-selected', i + 1 === view));
  }

  function show(i, keepView = false) {
    cur = (i + HEROES.length) % HEROES.length;
    const h = HEROES[cur];
    stage.style.setProperty('--c', h.c);
    $('h-no').textContent = String(cur + 1).padStart(2, '0');
    $('h-name').textContent = h.name;
    $('h-role').textContent = `${C().houses.house} · ${t(h.word)}`;
    $('h-q').textContent = t(h.q);
    $('h-views').innerHTML = views(h)
      .map((v, k) => `<button role="tab" data-v="${k + 1}">${v}</button>`).join('');
    [...$('h-views').children].forEach((b) => (b.onclick = () => setView(+b.dataset.v)));
    [...$('roster').children].forEach((b, k) => {
      b.classList.toggle('on', k === cur);
      b.querySelector('small').textContent = t(HEROES[k].word);
    });
    setView(keepView ? view : 1, !keepView);
  }
  rerenderHero = () => show(cur, true);

  $('prev').onclick = () => show(cur - 1);
  $('next').onclick = () => show(cur + 1);
  addEventListener('keydown', (e) => {
    const r = stage.getBoundingClientRect();
    if (r.top > innerHeight || r.bottom < 0) return;
    if (e.key === 'ArrowRight') show(cur + 1);
    if (e.key === 'ArrowLeft') show(cur - 1);
  });

  // потяни фигуру — она поворачивается
  let x0 = null;
  fig.addEventListener('pointerdown', (e) => { x0 = e.clientX; fig.setPointerCapture(e.pointerId); });
  fig.addEventListener('pointermove', (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    if (Math.abs(dx) > 45) { setView(view + (dx > 0 ? -1 : 1), false); x0 = e.clientX; }
  });
  fig.addEventListener('pointerup', () => (x0 = null));

  // лёгкий параллакс фигуры внутри сцены
  if (!reduced) stage.addEventListener('pointermove', (e) => {
    const r = stage.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
    fig.style.transform = `translate(${px * 18}px, ${py * 8}px)`;
    stage.querySelector('.stage__hills').style.transform = `translateX(${-px * 30}px)`;
  });

  show(0);
}

/* ═══════════════ АНИМАЦИИ ═══════════════ */
// заголовок появляется по буквам
function splitTitle() {
  const h1 = document.querySelector('.title h1');
  h1.innerHTML = [...h1.textContent].map((ch, i) => `<span style="--i:${i}">${ch}</span>`).join('');
}

// цифры в «Об игре» набегают от нуля
function countUp(root) {
  if (reduced) return;
  root.querySelectorAll('.stat b').forEach((b) => {
    const m = b.textContent.match(/^(\D*)(\d+)(.*)$/);
    if (!m) return;
    const [, pre, num, post] = m, end = +num, t0 = performance.now(), dur = 1400;
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      b.textContent = pre + Math.round(end * e) + post;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

// светлячки и золотая пыль на первом экране
function fireflies() {
  const cv = $('fireflies');
  if (!cv || reduced) return;
  const ctx = cv.getContext('2d');
  let w, h, dpr;
  const size = () => { dpr = Math.min(devicePixelRatio, 2); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  size(); addEventListener('resize', size);
  const N = innerWidth < 700 ? 16 : 30;
  const P = Array.from({ length: N }, () => ({
    x: Math.random(), y: 0.45 + Math.random() * 0.55, r: 0.6 + Math.random() * 1.2,
    vy: 0.00025 + Math.random() * 0.0006, ph: Math.random() * 6.28, sw: 0.4 + Math.random(),
    c: Math.random() < 0.7 ? '255,214,150' : '255,240,220',
  }));
  const tick = (t) => {
    if (scrollY < innerHeight) {
      ctx.clearRect(0, 0, w, h);
      P.forEach((p) => {
        p.y -= p.vy; if (p.y < 0.25) { p.y = 1.02; p.x = Math.random(); }
        const x = (p.x + Math.sin(t / 1600 * p.sw + p.ph) * 0.012) * w, y = p.y * h;
        const a = (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t / 500 * p.sw + p.ph))) * Math.min(1, (p.y - 0.25) * 4);
        const g = ctx.createRadialGradient(x, y, 0, x, y, p.r * 4.5);
        g.addColorStop(0, `rgba(${p.c},${a * 0.85})`); g.addColorStop(1, `rgba(${p.c},0)`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, p.r * 4.5, 0, 6.28); ctx.fill();
      });
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// мерцающие звёзды на тёмном фоне всей страницы
function skyStars() {
  const cv = $('sky-bg');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  let w, h;
  const size = () => { const d = Math.min(devicePixelRatio, 2); w = innerWidth; h = innerHeight; cv.width = w * d; cv.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
  size(); addEventListener('resize', size);
  const S = Array.from({ length: innerWidth < 700 ? 70 : 140 }, () => ({
    x: Math.random(), y: Math.random() * 3, r: Math.random() < 0.1 ? 1.4 : 0.4 + Math.random() * 0.7,
    ph: Math.random() * 6.28, sp: 0.4 + Math.random() * 1.2, d: 0.1 + Math.random() * 0.3,
  }));
  const draw = (t) => {
    ctx.clearRect(0, 0, w, h);
    S.forEach((s) => {
      const y = ((s.y * h - scrollY * s.d) % (h * 3) + h * 3) % (h * 3);
      if (y > h) return;
      const a = reduced ? 0.6 : 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t / 900 * s.sp + s.ph));
      ctx.fillStyle = `rgba(244,236,230,${a * 0.8})`;
      ctx.beginPath(); ctx.arc(s.x * w, y, s.r, 0, 6.28); ctx.fill();
    });
    if (!reduced) requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
  if (reduced) addEventListener('scroll', () => requestAnimationFrame(draw), { passive: true });
}

// карточки слегка наклоняются за курсором
function tilt() {
  if (reduced || matchMedia('(hover: none)').matches) return;
  document.addEventListener('pointermove', (e) => {
    const el = e.target.closest('.part, .coin, .who__item, .polaroid');
    document.querySelectorAll('.tilting').forEach((x) => { if (x !== el) { x.classList.remove('tilting'); x.style.transform = ''; } });
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
    el.classList.add('tilting');
    el.style.transform = `perspective(700px) rotateY(${px * 10}deg) rotateX(${-py * 10}deg) translateY(-4px)`;
    el.style.setProperty('--mx', `${(px + 0.5) * 100}%`); el.style.setProperty('--my', `${(py + 0.5) * 100}%`);
  });
}

/* ═══════════════ ПОЯВЛЕНИЕ ═══════════════ */
function reveal() {
  const els = document.querySelectorAll('.kicker, .h2, .lead, .stats, .essence, .steps, .mcard, .coins, .stage, .roster, .who__grid, .world__text, .deco-star');
  els.forEach((el) => el.classList.add('reveal'));
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('in'); io.unobserve(e.target);
      if (e.target.classList.contains('stats')) countUp(e.target);
    }
  }), { threshold: 0.12 });
  els.forEach((el) => io.observe(el));
}

/* ═══════════════ СПИСКИ ИЗ content.js ═══════════════ */
const ICONS = {
  crystal: '<svg viewBox="0 0 48 48"><path d="M24 4 40 18 24 44 8 18Z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 18h32M24 4l-7 14 7 26 7-26Z" fill="none" stroke="currentColor" stroke-width="1"/></svg>',
  key: '<svg viewBox="0 0 48 48"><circle cx="16" cy="24" r="8" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M24 24h18M36 24v6M41 24v4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  plus: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="17" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M24 16v16M16 24h16" stroke="currentColor" stroke-width="1.6"/></svg>',
};
const RENDER = {
  stats: (c) => c.about.stats.map(([n, l]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join(''),
  essence: (c) => c.about.essence.map((p) => `<p>${p}</p>`).join(''),
  steps: (c) => c.start.steps.map(([h, p], i) => `<li><span class="steps__n">${i + 1}</span><h3>${h}</h3><p>${p}</p></li>`).join(''),
  cardsText: (c) => c.mech.cards.text.map((p) => `<p>${p}</p>`).join(''),
  parts: (c) => c.mech.cards.parts.map(([h, p], i) => `<div class="part"><span>0${i + 1}</span><h4>${h}</h4><p>${p}</p></div>`).join(''),
  insights: (c) => c.mech.insights.list.map((li) => `<li>${li}</li>`).join(''),
  storyList: (c) => c.mech.story.list.map((li) => `<li>${li}</li>`).join(''),
  economy: (c) => c.economy.items.map(([icon, name, what, rule, soon]) => `
    <div class="coin${soon ? ' coin--soon' : ''}">
      <i class="coin__icon">${ICONS[icon]}</i>
      <h3>${name}${soon ? ` <em class="soon">${c.mech.soon}</em>` : ''}</h3>
      <p class="coin__what">${what}</p>
      <p>${rule}</p>
    </div>`).join(''),
  who: (c) => c.who.items.map((p, i) => `<div class="who__item"><span>0${i + 1}</span><p>${p}</p></div>`).join(''),
};

/* ═══════════════ ПЕРЕКЛЮЧЕНИЕ ЯЗЫКА ═══════════════ */
let rerenderHero = () => {};
function applyLang(next) {
  lang = next;
  localStorage.setItem('obitel-lang', lang);
  document.documentElement.lang = lang;
  document.title = C().meta.title;
  document.querySelector('meta[name="description"]').content = C().meta.desc;
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.innerHTML = get(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    el.dataset.i18nAttr.split(';').forEach((pair) => {
      const [attr, key] = pair.split(':');
      el.setAttribute(attr, get(key));
    });
  });
  document.querySelectorAll('[data-render]').forEach((el) => {
    el.innerHTML = RENDER[el.dataset.render](C());
  });
  document.querySelectorAll('.lang button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  rerenderHero();
  splitTitle();
}
document.querySelectorAll('.lang button').forEach((b) => (b.onclick = () => applyLang(b.dataset.lang)));
document.querySelectorAll('.js-play').forEach((a) => (a.href = PLAY_URL));

applyLang(lang);
buildScene();
buildHills();
parallax();
heroes();
rerenderHero();
reveal();
fireflies();
skyStars();
tilt();
