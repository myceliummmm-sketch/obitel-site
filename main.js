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
/* цвета редкости — как в апке (store.RARITY) */
const RAR_C = ['#e9e6df', '#4fd07d', '#4f8dff', '#ef4a4f', '#f6c844'];
const src = (h, i) => `assets/heroes/${h.slug}-${i}.webp`;
const $ = (id) => document.getElementById(id);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ═══════════════ ПЕРВЫЙ ЭКРАН: заголовок тает при прокрутке ═══════════════ */
function heroFade() {
  const title = document.querySelector('.title'), foot = document.querySelector('.scene__foot');
  const tick = () => {
    const k = Math.max(0, 1 - scrollY / (innerHeight * 0.5));
    title.style.opacity = k; foot.style.opacity = k;
    title.style.translate = `0 ${-scrollY * 0.25}px`;
  };
  addEventListener('scroll', tick, { passive: true }); tick();
}

/* дорожка эпизодов как в апке: огонёк идёт по петле, поля по очереди открываются и проходятся */
function episodePath() {
  const box = document.querySelector('.epath');
  if (!box) return;
  const SWAY = [0, -1, 1, 0, -1, 1, 0], STEP_MS = 1500, HOLD_MS = 2600;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let seen = false, t0 = 0, len = 0, pts = [], built = null;
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !t0) t0 = performance.now(); }).observe(box);
  function layout() {
    const eps = [...box.querySelectorAll('.ep')], svg = box.querySelector('.epath__svg');
    if (!eps.length) return;
    const W = box.clientWidth, vert = W < 620, PAD = vert ? 76 : 96;
    let H;
    if (vert) {
      const step = 122, amp = Math.min(96, W * 0.27); H = 50 + step * 6 + PAD + 36;
      pts = eps.map((_, i) => [W / 2 + SWAY[i] * amp, 46 + i * step]);
    } else {
      H = 300; const gap = (W - 150) / 6;
      pts = eps.map((_, i) => [75 + i * gap, 110 + SWAY[i] * 42]);
    }
    box.style.height = H + 'px';
    svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    let d = `M ${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) {
      const [ax, ay] = pts[i - 1], [bx, by] = pts[i];
      d += vert ? ` C ${ax} ${ay + 80}, ${bx} ${by - 80}, ${bx} ${by}` : ` C ${ax + (bx - ax) * 0.55} ${ay}, ${bx - (bx - ax) * 0.55} ${by}, ${bx} ${by}`;
    }
    box.querySelectorAll('path').forEach((p) => p.setAttribute('d', d));
    const lit = box.querySelector('.epath__lit'); len = lit.getTotalLength();
    lit.style.strokeDasharray = len;
    /* длина пути до каждого поля */
    pts.forEach((p, i) => {
      eps[i].style.left = p[0] + 'px'; eps[i].style.top = p[1] + 'px';
      let lo = 0, hi = len; for (let k = 0; k < 24; k++) { const m = (lo + hi) / 2, q = lit.getPointAtLength(m); (vert ? q.y < p[1] : q.x < p[0]) ? (lo = m) : (hi = m); }
      p.at = i === 0 ? 0 : i === pts.length - 1 ? len : lo;
    });
    built = box.firstElementChild;
  }
  addEventListener('resize', layout);
  function frame(t) {
    if (box.firstElementChild !== built) layout();
    const eps = box.querySelectorAll('.ep'), lit = box.querySelector('.epath__lit'), orb = box.querySelector('.epath__orb');
    if (eps.length && len) {
      const n = eps.length, cycle = n * STEP_MS + HOLD_MS;
      /* f — сколько полей пройдено, дробно */
      const f = still ? 2 : !t0 ? 0 : Math.min(n - 1, (((t - t0) % cycle) / STEP_MS));
      const k = Math.floor(f), frac = f - k, move = Math.min(1, frac / 0.55);
      const ease = move < .5 ? 2 * move * move : 1 - Math.pow(-2 * move + 2, 2) / 2;
      const at = k >= n - 1 ? len : pts[k].at + (pts[k + 1].at - pts[k].at) * ease;
      lit.style.strokeDashoffset = len - at;
      const q = lit.getPointAtLength(at);
      orb.style.transform = `translate(${q.x}px, ${q.y}px)`;
      orb.style.setProperty('--g', getComputedStyle(eps[Math.min(n - 1, k + (move >= 1 ? 1 : 0))]).getPropertyValue('--g'));
      eps.forEach((e, i) => {
        const st = i < k ? 'done' : i === k ? (k === n - 1 || move > 0.02 ? 'done' : 'open') : i === k + 1 && move >= 1 ? 'open' : 'lock';
        if (e.dataset.st !== st) e.dataset.st = st;
      });
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* лента карт: сама медленно едет влево-вправо, на наведении/касании стоит, можно тянуть мышью или пальцем */
function deckDrift() {
  const deck = document.querySelector('.deck');
  if (!deck || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const SPEED = 28; // px в секунду
  let row = null, dir = 1, pos = 0, hover = false, drag = null, idleUntil = 0, seen = false, last = 0;
  const hold = (ms) => { idleUntil = performance.now() + ms; };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(deck);
  deck.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hover = true; });
  deck.addEventListener('pointerleave', () => { hover = false; });
  deck.addEventListener('touchstart', () => hold(4000), { passive: true });
  deck.addEventListener('wheel', () => hold(2500), { passive: true });
  /* перетаскивание мышью */
  deck.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || !row) return;
    drag = { x: e.clientX, left: row.scrollLeft }; row.classList.add('is-drag');
  });
  addEventListener('pointermove', (e) => { if (drag && row) row.scrollLeft = drag.left - (e.clientX - drag.x); });
  addEventListener('pointerup', () => { if (drag) { drag = null; if (row) row.classList.remove('is-drag'); hold(1500); } });
  deck.addEventListener('dragstart', (e) => e.preventDefault());
  function tick(t) {
    const dt = Math.min(0.05, (t - last) / 1000 || 0); last = t;
    const r = deck.querySelector('.deck__row');
    if (r !== row) { row = r; pos = 0; dir = 1; }
    if (row) {
      const max = row.scrollWidth - row.clientWidth;
      const busy = hover || drag || t < idleUntil || !seen || max <= 0;
      row.classList.toggle('is-auto', !busy);
      if (busy) pos = row.scrollLeft;
      else {
        pos += dir * SPEED * dt;
        if (pos >= max) { pos = max; dir = -1; } else if (pos <= 0) { pos = 0; dir = 1; }
        row.scrollLeft = pos;
      }
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* мобильная нижняя кнопка: видна после первого экрана, прячется у финала */
/* мобилка: плашка «нажми на огонёк» — сразу под подзаголовком, какой бы длины он ни был */
function hintSpot() {
  const place = () => {
    const hint = document.querySelector('.scene > .island__hint'), sub = hint && hint.parentElement.querySelector('p:not(.island__hint)');
    if (!sub) return;
    const top = sub.getBoundingClientRect().bottom - hint.parentElement.getBoundingClientRect().top + 14;
    hint.parentElement.style.setProperty('--hint-top', top + 'px');
  };
  place(); addEventListener('resize', place); if (document.fonts) document.fonts.ready.then(place);
  document.addEventListener('click', (e) => { if (e.target.closest('[data-lang], .lang')) setTimeout(place, 60); });
}

/* рулетка редкости: лента запечатанных страниц едет под стрелкой, замедляется и останавливается на выпавшей */
function roulette() {
  const P = [40, 30, 20, 7, 3], TILE = 104, WIN = 26, N = 32;
  const roll = () => { let x = Math.random() * 100; for (let i = 0; i < P.length; i++) { x -= P[i]; if (x < 0) return i; } return 0; };
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let seen = false, timer = 0;
  const box = () => document.querySelector('.roul');
  function spin() {
    const el = box(); if (!el) return;
    const track = el.querySelector('.roul__track'), win = el.querySelector('.roul__win'), res = el.querySelector('.roul__res');
    const r = roll(), names = C().mech.insights.rar;
    track.innerHTML = Array.from({ length: N }, (_, i) => { const k = i === WIN ? r : roll();
      return `<img class="roul__tile${i === WIN ? ' roul__tile--win' : ''}" style="--rc:${RAR_C[k]}" src="assets/about/rar-${k}.webp" alt="" draggable="false">`; }).join('');
    el.classList.remove('is-done'); res.textContent = '';
    const T = track.firstElementChild.offsetWidth + 14 || TILE;
    const jit = (Math.random() - 0.5) * (T - 34);
    const to = -(WIN * T + T / 2 - win.clientWidth / 2 + jit);
    track.style.transition = 'none'; track.style.transform = 'translateX(0)';
    track.offsetWidth;
    if (still) { track.style.transform = `translateX(${to + jit}px)`; done(); return; }
    track.style.transition = 'transform 4.2s cubic-bezier(.08,.72,.12,1)';
    track.style.transform = `translateX(${to}px)`;
    timer = setTimeout(done, 4300);
    function done() {
      el.classList.add('is-done'); el.style.setProperty('--res', RAR_C[r]);
      res.textContent = names[r][0];
      if (!still) timer = setTimeout(() => { if (seen) spin(); }, 2600);
    }
  }
  const io = new IntersectionObserver(([e]) => { const was = seen; seen = e.isIntersecting; if (seen && !was) { clearTimeout(timer); spin(); } }, { threshold: 0.3 });
  const watch = () => { const el = box(); if (el) io.observe(el); };
  watch();
  document.addEventListener('click', (e) => { if (e.target.closest('[data-lang], .lang')) setTimeout(() => { io.disconnect(); seen = false; watch(); }, 80); });
}

function mobileBar() {
  const bar = document.querySelector('.mbar'), world = document.getElementById('world');
  if (!bar) return;
  const tick = () => {
    const past = scrollY > innerHeight * 0.85;
    const atEnd = world && world.getBoundingClientRect().top < innerHeight * 0.9;
    bar.classList.toggle('on', past && !atEnd);
  };
  addEventListener('scroll', tick, { passive: true }); tick();
}

/* место героя на карте острова (доли картинки) — фон сцены героя */
const PLACE = { zen: [0.2, 0.42], ever: [0.43, 0.22], prisma: [0.24, 0.68], techpriest: [0.6, 0.57], virgilia: [0.74, 0.46], phoenix: [0.49, 0.8], toxic: [0.8, 0.74] };

/* ═══════════════ ПРОВОДНИКИ ═══════════════ */
function heroes() {
  let cur = 0, view = 1;
  const stage = $('stage'), img = $('h-img'), fig = $('h-figure');

  HEROES.forEach((h, i) => {
    const b = document.createElement('button');
    b.innerHTML = `<img src="${src(h, 1)}" alt="" loading="lazy" decoding="async"><span>${t(h.name)}</span><small></small>`;
    b.onclick = () => show(i);
    $('roster').appendChild(b);
  });

  function setView(v, animate = true) {
    const h = HEROES[cur];
    view = ((v - 1 + h.n) % h.n) + 1;
    if (animate) {
      img.classList.add('swap');
      setTimeout(() => { img.src = src(h, view); img.classList.remove('swap'); }, 160);
    } else img.src = src(h, view);
    img.alt = `${t(h.name)} — ${views(h)[view - 1].toLowerCase()}`;
    [...$('h-views').children].forEach((b, i) => b.setAttribute('aria-selected', i + 1 === view));
  }

  const warm = new Set();
  function show(i, keepView = false) {
    cur = (i + HEROES.length) % HEROES.length;
    const h = HEROES[cur];
    /* остальные ракурсы — только для открытого героя и только когда до него долистали */
    if (!warm.has(cur) && stageSeen) { warm.add(cur); for (let k = 2; k <= h.n; k++) new Image().src = src(h, k); }
    stage.style.setProperty('--c', h.c);
    const pl = PLACE[h.slug] || [0.5, 0.5];
    $('h-place').style.backgroundPosition = `${pl[0] * 100}% ${pl[1] * 100}%`;
    $('h-no').textContent = String(cur + 1).padStart(2, '0');
    $('h-name').textContent = t(h.name);
    $('h-about').textContent = t(h.about);
    $('h-role').textContent = `${C().houses.house}: ${t(h.word)}`;
    $('h-q').textContent = t(h.theme);
    $('h-views').innerHTML = views(h)
      .map((v, k) => `<button role="tab" data-v="${k + 1}">${v}</button>`).join('');
    [...$('h-views').children].forEach((b) => (b.onclick = () => setView(+b.dataset.v)));
    [...$('roster').children].forEach((b, k) => {
      b.classList.toggle('on', k === cur);
      b.querySelector('small').textContent = t(HEROES[k].word);
    });
    setView(keepView ? view : 1, !keepView);
  }
  let stageSeen = false;
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { stageSeen = true; o.disconnect(); warm.delete(cur); show(cur, true); } }, { rootMargin: '400px' }).observe(stage);
  rerenderHero = () => show(cur, true);
  window.obitelShowHero = (slug) => { const i = HEROES.findIndex((h) => h.slug === slug); if (i >= 0) show(i); };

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
    $('h-place').style.translate = `${-px * 24}px ${-py * 12}px`;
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
  const els = document.querySelectorAll('.kicker, .h2, .lead, .stats, .essence, .modes, .steps, .mcard, .deck, .epath, .ins2, .roul, .coins, .stage, .roster, .who__grid, .world__text, .deco-star');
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
  card: '<svg viewBox="0 0 48 48"><rect x="9" y="12" width="20" height="28" rx="3" transform="rotate(-12 19 26)" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="19" y="8" width="20" height="28" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M29 16l2.2 4.6 5 .6-3.7 3.4 1 5L29 27l-4.5 2.6 1-5-3.7-3.4 5-.6Z" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>',
  plus: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="17" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M24 16v16M16 24h16" stroke="currentColor" stroke-width="1.6"/></svg>',
};
const RENDER = {
  stats: (c) => c.about.stats.map(([n, l]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join(''),
  modes: (c) => {
    const m = c.about.modes, li = (a) => a.map((x) => `<li>${x}</li>`).join('');
    const cards = [['.32', '.5', '-13deg', '#e8a84a'], ['.47', '.465', '0deg', '#9a7be0'], ['.62', '.5', '13deg', '#4fc4c0']]
      .map(([x, y, r, g], i) => `<i class="oracle3__card" style="--x:${x};--y:${y};--r:${r};--g:${g};--d:${i * .45}s"></i>`).join('');
    return `<article class="mode mode--cards"><div class="mode__art oracle3"><i class="oracle3__glow"></i><img class="oracle3__fig" src="assets/about/oracle-art.webp" alt="">${cards}</div>
      <p class="mode__tag">${m.cards.tag}</p><h3 class="mode__title">${m.cards.title}</h3><p class="mode__text">${m.cards.text}</p><ul class="mode__list">${li(m.cards.list)}</ul></article>
      <article class="mode mode--story"><div class="mode__art eps"><img class="eps__ep eps__ep--2" src="assets/about/ep2.webp" alt=""><img class="eps__ep eps__ep--1" src="assets/about/ep1.webp" alt=""></div>
      <p class="mode__tag">${m.story.tag}</p><h3 class="mode__title">${m.story.title}</h3><p class="mode__text">${m.story.text}</p><ul class="mode__list">${li(m.story.list)}</ul></article>`;
  },
  essence: (c) => c.about.essence.map((p) => `<p>${p}</p>`).join(''),
  steps: (c) => c.start.steps.map(([h, p], i) => `<li><span class="steps__n">${i + 1}</span><h3>${h}</h3><p>${p}</p></li>`).join(''),
  cardsText: (c) => c.mech.cards.text.map((p) => `<p>${p}</p>`).join(''),
  deck: (c) => {
    const col = Object.fromEntries(HEROES.map((h) => [h.slug, h.c]));
    return `<p class="deck__title">${c.mech.cards.deckTitle} <i>→</i></p><div class="deck__row">` + c.mech.cards.deck.map(([n, slug, hero, title, obj, q]) => `
      <figure class="dcard" style="--c:${col[slug]}"><img src="assets/cards/card-${n}.webp" alt="" loading="lazy">
        <figcaption><span class="dcard__hero">${hero} · ${title}</span><q>${q}</q><small>${obj}</small></figcaption></figure>`).join('') + '</div>';
  },
  parts: (c) => c.mech.cards.parts.map(([h, p], i) => `<div class="part"><span>0${i + 1}</span><h4>${h}</h4><p>${p}</p></div>`).join(''),
  insights: (c) => c.mech.insights.list.map((li) => `<li>${li}</li>`).join(''),
  inserts: (c) => {
    const I = c.mech.insights;
    return `<div class="ibook"><i class="ibook__glow"></i><img class="ibook__art" src="assets/about/insight-book.webp" alt=""><b class="ibook__title">${I.book}</b><b class="ibook__ready">${I.ready}</b></div>` +
      I.inserts.map(([n, , head, cap, r], i) => `<figure class="insert insert--${i}" style="--rc:${RAR_C[r]}"><i class="insert__tape"></i>
        <div class="insert__photo"><img src="assets/cards/card-${n}.webp" alt=""></div><p>${head}</p><figcaption>${cap}</figcaption></figure>`).join('');
  },
  roul: (c) => {
    const I = c.mech.insights;
    return `<div class="roul__head"><span>${I.roulTitle}</span><b class="roul__res"></b></div>
      <div class="roul__win"><i class="roul__arrow"></i><div class="roul__track"></div></div>
      <ul class="roul__legend">${I.rar.map(([nm, p], i) => `<li style="--rc:${RAR_C[i]}"><i></i>${nm} <small>${p}%</small></li>`).join('')}</ul>`;
  },
  epath: (c) => {
    const P = c.mech.story.path, GLOW = ['#f4b48a', '#8a6ad8', '#3fa04e', '#9cc4f0', '#eeb0bc', '#d8402e', '#1f9a9a'];
    const icon = (i) => (i === 0 ? '<img class="ep__icon ep__icon--key" src="assets/path/ktoya-key.webp" alt="">' : i === 1 ? '<img class="ep__icon" src="assets/path/act2-flacon.webp" alt="">' : '');
    return `<svg class="epath__svg"><path class="epath__all"/><path class="epath__lit"/></svg><i class="epath__orb"></i>` +
      P.titles.map((t, i) => `<div class="ep" style="--g:${GLOW[i]}"><div class="ep__pad"><i class="ep__breath"></i>
        <img class="ep__img ep__img--lock" src="assets/path/act-lock.webp" alt=""><img class="ep__img ep__img--open" src="assets/path/act-open.webp" alt="">
        <img class="ep__img ep__img--done" src="assets/path/act-done.webp" alt="">${icon(i)}</div>
        <p class="ep__n">${P.ep} ${i + 1}</p><p class="ep__t">${t}</p></div>`).join('') +
      `<p class="epath__next">${P.next} →</p>`;
  },
  storyList: (c) => c.mech.story.list.map((li) => `<li>${li}</li>`).join(''),
  economy: (c) => c.economy.items.map(([icon, name, what, rule, soon]) => `
    <div class="coin${soon ? ' coin--soon' : ''}">
      <i class="coin__icon">${ICONS[icon]}</i>
      <h3>${name}${soon ? ` <em class="soon">${c.mech.soon}</em>` : ''}</h3>
      <p class="coin__what">${what}</p>
      <p>${rule}</p>
    </div>`).join(''),
  who: (c) => c.who.items.map((p, i) => `<div class="who__item"><img class="who__obj" src="assets/who/${['self', 'story', 'craft'][i]}.webp" alt=""><span>0${i + 1}</span><p>${p}</p></div>`).join(''),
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
    el.innerHTML = RENDER[el.dataset.render](C()).replace(/<img (?!loading)/g, '<img loading="lazy" decoding="async" ');
  });
  document.querySelectorAll('.lang button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  rerenderHero();
  splitTitle();
}
document.querySelectorAll('.lang button').forEach((b) => (b.onclick = () => applyLang(b.dataset.lang)));
document.querySelectorAll('.js-play').forEach((a) => (a.href = PLAY_URL));

applyLang(lang);
heroFade();
mobileBar();
roulette();
hintSpot();
deckDrift();
episodePath();
heroes();
rerenderHero();
reveal();
fireflies();
skyStars();
tilt();
