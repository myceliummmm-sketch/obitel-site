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

/* сама Обитель — монастырь на вершине */
function monastery(x, y, k = 1) {
  const win = (wx, wy, ww = 5, wh = 8) => `<rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="#ffd89a" filter="url(#glow)"/>`;
  return `<g transform="translate(${x} ${y}) scale(${k})">
    <polygon points="-10,-128 10,-128 70,-420 -70,-420" fill="url(#beam)" opacity=".5"/>
    <polygon points="-78,14 78,14 62,-6 -62,-6" fill="#3b2658"/>
    <rect x="-56" y="-40" width="36" height="36" fill="#5b3c7d"/><polygon points="-60,-40 -38,-60 -16,-40" fill="#35214f"/>
    <rect x="18" y="-46" width="40" height="42" fill="#5b3c7d"/><path d="M16 -46 Q38 -80 60 -46Z" fill="#35214f"/>
    <rect x="-16" y="-86" width="32" height="82" fill="#6a4890"/><polygon points="-20,-86 0,-120 20,-86" fill="#35214f"/>
    <line x1="0" y1="-120" x2="0" y2="-136" stroke="#35214f" stroke-width="3"/><circle cx="0" cy="-138" r="3" fill="#ffd89a" filter="url(#glow)"/>
    ${win(-3, -72, 6, 12)}${win(-3, -46, 6, 10)}${win(-46, -28)}${win(-32, -28)}${win(28, -30)}${win(44, -30)}
  </g>`;
}

function lantern(x, y, h = 46) {
  return `<g><circle cx="${x}" cy="${y - h}" r="38" fill="url(#lamp)"/><line x1="${x}" y1="${y}" x2="${x}" y2="${y - h}" stroke="#1d132e" stroke-width="3"/>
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
  $('l-clouds').innerHTML = clouds;

  seed = 5;
  $('l-mid').innerHTML = defs +
    range([[140, 520, 300], [470, 560, 250], [1130, 560, 260], [1470, 500, 300]], 840, '#b58cc2', '#6c4d92') +
    mountain({ x: 800, y: 500, w: 320, base: 840, light: '#c497c8', shade: '#73519a' }) +
    `<rect x="796" y="540" width="9" height="310" fill="url(#fall)" opacity=".55"/>
     <rect x="799.5" y="540" width="2" height="310" fill="#fff" opacity=".6"/>
     <ellipse cx="801" cy="840" rx="70" ry="16" fill="#fff" opacity=".55" filter="url(#blur8)"/>` +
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

/* ═══════════════ ПОЯВЛЕНИЕ ═══════════════ */
function reveal() {
  const els = document.querySelectorAll('.kicker, .h2, .lead, .stats, .essence, .steps, .mcard, .coins, .stage, .roster, .who__grid, .world__text');
  els.forEach((el) => el.classList.add('reveal'));
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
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
