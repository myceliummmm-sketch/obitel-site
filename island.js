/* ═══════════════ ОСТРОВ В 3D ═══════════════
 * Картинка острова + карта глубины (assets/island, tools/island-depth.py) → WebGL-шейдер с параллаксом.
 * Остров «дышит» и наклоняется за мышью, по клику на героя камера подлетает к его месту.
 * Без WebGL — та же картинка с точками, без объёма.
 */
(function () {
  const IMG_W = 2000, IMG_H = 1125;
  /* место каждого героя на картинке (px) и тексты */
  const SPOTS = [
    { id: 'oracle', x: 1650, y: 268, c: '#f6d38c', name: { en: 'Oracle', ru: 'Оракул' }, place: { en: 'The Lighthouse', ru: 'Маяк' },
      t: { en: 'There you are. I’m the Oracle — I brought you to this island. Every day I’ll draw you three cards and guide you through the story. Shall we begin?', ru: 'Вот и ты. Я Оракул — это я привёз тебя на остров. Каждый день буду вытягивать тебе три карты и вести по сюжету. Начнём?' } },
    { id: 'virgilia', x: 1490, y: 520, c: '#8a6ad8', name: { en: 'Virgilia', ru: 'Вергилия' }, place: { en: 'The Archive', ru: 'Архив у маяка' },
      t: { en: 'Keeps the memory of the island. Writes down everything that happens here — in a hundred years someone will read it.', ru: 'Хранит память острова. Записывает всё, что здесь происходит, — через сто лет это прочтут.' } },
    { id: 'zen', x: 400, y: 470, c: '#eeb0bc', name: { en: 'Zen', ru: 'Зен' }, place: { en: 'The Garden', ru: 'Сад' },
      t: { en: 'Here nobody is ever late. She used to fire people — here she brings them back together.', ru: 'Здесь никто никуда не опаздывает. Раньше увольняла людей, а здесь сводит их обратно.' } },
    { id: 'ever', x: 690, y: 470, c: '#1f6a3a', name: { en: 'Ever Green', ru: 'Эвер' }, place: { en: 'The Rooftop', ru: 'Крыша' },
      t: { en: 'Dreams up what the island will become. A wall of sixty-four ideas — and counting.', ru: 'Придумывает, каким станет остров. Стена из шестидесяти четырёх идей — и это не предел.' } },
    { id: 'prisma', x: 480, y: 770, c: '#9cc4f0', name: { en: 'Prisma', ru: 'Призма' }, place: { en: 'The Shipyard', ru: 'Верфь' },
      t: { en: 'Plans and gathers people so ideas do not die in notes. The island is building its first ship.', ru: 'Планирует и собирает людей, чтобы идеи не умирали в заметках. Остров строит первый корабль.' } },
    { id: 'techpriest', x: 1210, y: 640, c: '#a9b4c2', name: { en: 'Tech Priest', ru: 'Техножрец' }, place: { en: 'The Workshop', ru: 'Мастерская' },
      t: { en: 'Builds machines — and right away shows them where the off switch is.', ru: 'Собирает машины — и сразу показывает им, где кнопка «выкл».' } },
    { id: 'phoenix', x: 985, y: 895, c: '#d8402e', name: { en: 'Phoenix', ru: 'Феникс' }, place: { en: 'The Square', ru: 'Площадь' },
      t: { en: 'The island’s marketer. Tomorrow is a festival — a hundred invitations already sent.', ru: 'Маркетолог острова. Завтра праздник — сто приглашений уже разосланы.' } },
    { id: 'toxic', x: 1610, y: 835, c: '#1f9a9a', name: { en: 'Toxic', ru: 'Токсик' }, place: { en: 'The Council', ru: 'Совет' },
      t: { en: 'Speaks the truth when everyone else stays silent.', ru: 'Говорит правду, когда все молчат.' } },
  ];
  const UI = {
    back: { en: '← Back to the island', ru: '← Ко всему острову' },
    hint: { en: 'These are the seven heroes and the Oracle. Tap a light to meet one', ru: 'Здесь живут семь героев и Оракул. Нажми на огонёк, чтобы познакомиться' },
    hintMobile: { en: 'Tap a light to meet a hero', ru: 'Нажми на огонёк — познакомься с героем' },
    meet: { en: 'More about the hero →', ru: 'Подробнее о герое →' },
    play: { en: 'Start playing →', ru: 'Начать игру →' },
    house: { en: 'theme', ru: 'тема' },
    oracleQ: { en: 'Who are you?', ru: 'Кто ты?' },
  };
  /* фигура героя: вырезанные ростовые картинки из assets/heroes, у Оракула — портрет в арке */
  const heroOf = (id) => (typeof HEROES !== 'undefined' ? HEROES.find((h) => h.slug === id) : null);
  const FIG = { oracle: 'oracle-full', phoenix: 'phoenix-front' };
  const figSrc = (id) => `assets/heroes/${FIG[id] || id + '-full'}.webp`;
  /* где у героя рот на картинке (доли ширины и высоты) — к нему тянется хвостик облачка */
  const MOUTH = { oracle: [0.45, 0.22], zen: [0.5, 0.16], ever: [0.5, 0.155], prisma: [0.24, 0.15], techpriest: [0.53, 0.19],
    virgilia: [0.4, 0.17], phoenix: [0.54, 0.235, 92], toxic: [0.68, 0.14] };
  /* фигуры героев догружаем, когда страница уже открылась */
  const warmFigs = () => SPOTS.forEach((s) => { new Image().src = figSrc(s.id); });
  addEventListener('load', () => setTimeout(() => (window.requestIdleCallback || setTimeout)(warmFigs), 2500), { once: true });
  const L = () => (document.documentElement.lang === 'ru' ? 'ru' : 'en');
  const tr = (o) => o[L()] || o.en;

  const root = document.querySelector('[data-island]');
  if (!root) return;
  const wrap = root.querySelector('.island__stage');
  const canvas = root.querySelector('canvas');
  const card = root.querySelector('.island__card');
  const hint = root.querySelector('.island__hint');
  const fig = document.createElement('div'); fig.className = 'island__hero'; 
  const figImg = document.createElement('img'); figImg.alt = ''; fig.appendChild(figImg);
  card.parentNode.insertBefore(fig, card);
  fig.appendChild(card);                       // реплика-облачко живёт рядом с головой героя
  card.classList.add('island__bubble');
  const back = document.createElement('button'); back.className = 'island__close';
  wrap.appendChild(back);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- состояние камеры: центр (в долях картинки), приближение, наклон ---- */
  const cam = { cx: 0.5, cy: 0.5, z: 1, k: 1 };          // k — сила объёма
  let from = null, to = null, t0 = 0, dur = 1;
  const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
  let active = -1, depthData = null;

  /* «cover»: картинка заполняет сцену; scale — какая доля картинки видна по x и y при z = 1 */
  function cover() {
    const ar = wrap.clientWidth / wrap.clientHeight, ir = IMG_W / IMG_H;
    return ar > ir ? [1, ir / ar] : [ar / ir, 1];
  }
  /* центр не даёт уехать за край картинки */
  function clampC(cx, cy, z) {
    const [sx, sy] = cover();
    const hx = sx / z / 2, hy = sy / z / 2;
    return [Math.min(1 - hx, Math.max(hx, cx)), Math.min(1 - hy, Math.max(hy, cy))];
  }
  const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  function fly(target, ms) {
    from = { ...cam }; to = target; t0 = performance.now(); dur = ms;
  }

  /* ---- огоньки героев ---- */
  const dots = SPOTS.map((s, i) => {
    const b = document.createElement('button');
    b.className = 'island__dot';
    b.style.setProperty('--c', s.c);
    b.innerHTML = `<i></i><img class="island__obj" src="assets/island/objects/${s.id}.webp" alt="" draggable="false"><span></span>`;
    b.style.setProperty('--d', (i * 0.37).toFixed(2) + 's');
    b.onclick = (e) => { e.stopPropagation(); open(i); };
    wrap.appendChild(b);
    return b;
  });
  function labels() {
    dots.forEach((b, i) => { b.querySelector('span').textContent = tr(SPOTS[i].name); b.setAttribute('aria-label', tr(SPOTS[i].name) + ' — ' + tr(SPOTS[i].place)); });
    hint.textContent = tr(wrap.clientWidth < 700 ? UI.hintMobile : UI.hint);
    if (active >= 0) fillCard(active);
  }
  function fillCard(i) {
    const s = SPOTS[i];
    card.style.setProperty('--c', s.c);
    const h = heroOf(s.id);
    const word = h ? `${tr(UI.house)}: ${tr(h.word).toLowerCase()}` : tr({ en: 'guide', ru: 'проводник' });
    const about = h ? tr(h.say) : tr(s.t);
    const q = '';
    card.innerHTML = `<p class="island__place">${tr(s.place)} <i>·</i> ${word}</p><h3>${tr(s.name)}</h3>
      <p>${about}</p>${q ? `<p class="island__q">${q}</p>` : ''}
      <div class="island__acts">${h ? `<button class="island__meet">${tr(UI.meet)}</button>` : `<a class="island__meet" target="_blank" rel="noopener" href="${(document.querySelector('.js-play') || {}).href || '#'}">${tr(UI.play)}</a>`}</div>`;
    back.innerHTML = `<span>←</span> ${tr(UI.back).replace(/^←\s*/, '')}`;
    back.onclick = close;
    const meet = card.querySelector('button.island__meet');
    if (meet) meet.onclick = () => { if (window.obitelShowHero) window.obitelShowHero(s.id); const st = document.getElementById('stage'); if (st) st.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
    fig.className = 'island__hero';
    fig.style.setProperty('--c', s.c);
    card.style.setProperty('--on', s.id === 'ever' ? '#f6ead6' : s.id === 'phoenix' ? '#000' : '#0d0d0d');
    figImg.onload = placeBubble;
    figImg.src = figSrc(s.id); figImg.alt = tr(s.name);
    if (figImg.complete) placeBubble();
  }
  /* облачко слева от героя, хвостик — ко рту (на телефоне облачко над героем, его ставит CSS) */
  function placeBubble() {
    if (active < 0) return;
    if (wrap.clientWidth <= 700) { card.style.left = card.style.top = ''; return; }
    const [mx, my, gap = 52] = MOUTH[SPOTS[active].id] || [0.5, 0.15];
    const x = figImg.offsetLeft + figImg.offsetWidth * mx, y = figImg.offsetTop + figImg.offsetHeight * my;
    card.style.left = Math.round(x - gap - card.offsetWidth) + 'px';
    card.style.top = Math.round(y - 82) + 'px';
  }
  addEventListener('resize', placeBubble);
  function open(i) {
    active = i; const s = SPOTS[i];
    const z = wrap.clientWidth < 700 ? 2.4 : 2.8;
    const [cx, cy] = clampC(s.x / IMG_W, s.y / IMG_H, z);
    fly({ cx, cy, z, k: 1.8 }, reduced ? 1 : 1400);
    fillCard(i);
    root.classList.add('is-open');
    dots.forEach((d, k) => d.classList.toggle('is-on', k === i));
  }
  function close() {
    active = -1;
    fly({ cx: 0.5, cy: 0.5, z: 1, k: 1 }, reduced ? 1 : 1200);
    root.classList.remove('is-open');
    dots.forEach((d) => d.classList.remove('is-on'));
  }
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && active >= 0) close(); });

  /* глубина в точке (для огоньков, чтобы они «стояли» на объёме) */
  function depthAt(u, v) {
    if (!depthData) return 0.5;
    const x = Math.min(depthData.w - 1, Math.max(0, Math.round(u * depthData.w)));
    const y = Math.min(depthData.h - 1, Math.max(0, Math.round(v * depthData.h)));
    return depthData.d[(y * depthData.w + x) * 4] / 255;
  }
  const STRENGTH = 0.022;
  /* мобилка: огонёк не садится на кнопку «Играть» — поднимаем его над ней */
  let cta = null;
  const measureCta = () => {
    const a = wrap.closest('section, header, .scene')?.querySelector('a.btn, .btn');
    if (!a || wrap.clientWidth >= 700) { cta = null; return; }
    const r = a.getBoundingClientRect(), w = wrap.getBoundingClientRect();
    cta = { top: r.top - w.top, l: r.left - w.left - 40, r: r.right - w.left + 40 };
  };
  addEventListener('resize', measureCta); setTimeout(measureCta, 300); if (document.fonts) document.fonts.ready.then(measureCta);
  function placeDots() {
    const W = wrap.clientWidth, H = wrap.clientHeight, [sx, sy] = cover();
    SPOTS.forEach((s, i) => {
      const u = s.x / IMG_W, v = s.y / IMG_H;
      const d = depthAt(u, v);
      /* тот же сдвиг, что в шейдере, но с обратным знаком: точка едет вместе со своим слоем */
      const ox = tilt.x * (d - 0.45) * STRENGTH * cam.k, oy = tilt.y * (d - 0.45) * STRENGTH * cam.k;
      const px = ((u + ox - cam.cx) / (sx / cam.z) + 0.5) * W;
      let py = ((v + oy - cam.cy) / (sy / cam.z) + 0.5) * H;
      if (cta && active < 0 && px > cta.l && px < cta.r && py > cta.top - 70) py = cta.top - 70;
      const b = dots[i];
      b.style.transform = `translate(${px}px, ${py}px)`;
      b.style.opacity = px < -20 || px > W + 20 || py < -20 || py > H + 20 ? 0 : 1;
    });
  }

  /* ---- наклон: мышь, палец, и тихое «дыхание» ---- */
  wrap.addEventListener('pointermove', (e) => {
    const r = wrap.getBoundingClientRect();
    tilt.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    tilt.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
  });
  wrap.addEventListener('pointerleave', () => { tilt.tx = 0; tilt.ty = 0; });
  /* перетаскивание: на узком экране остров шире сцены — его можно водить пальцем или мышью */
  let drag = null;
  wrap.addEventListener('pointerdown', (e) => { if (e.target.closest('button')) return; drag = { x: e.clientX, y: e.clientY, cx: cam.cx, cy: cam.cy, moved: false }; });
  addEventListener('pointermove', (e) => {
    if (!drag || to) return;
    const [sx, sy] = cover(), dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.abs(dx) > 6) drag.moved = true;
    const [cx, cy] = clampC(drag.cx - (dx / wrap.clientWidth) * sx / cam.z, active >= 0 ? drag.cy - (dy / wrap.clientHeight) * sy / cam.z : drag.cy, cam.z);
    cam.cx = cx; cam.cy = cy;
  });
  addEventListener('pointerup', () => { drag = null; });

  /* ---- WebGL ---- */
  const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false });
  const img = new Image(), dep = new Image();
  img.src = 'assets/island/island.webp';
  dep.src = 'assets/island/depth.png';
  let ready = 0;
  const onload = () => { if (++ready === 2) start(); };
  img.onload = onload; dep.onload = onload;

  function start() {
    /* глубину читаем и на CPU — для огоньков */
    const c = document.createElement('canvas'); c.width = dep.width; c.height = dep.height;
    const x = c.getContext('2d'); x.drawImage(dep, 0, 0);
    depthData = { w: c.width, h: c.height, d: x.getImageData(0, 0, c.width, c.height).data };
    labels();
    if (!gl) { root.classList.add('no-gl'); wrap.style.backgroundImage = `url(${img.src})`; loopNoGL(); return; }
    initGL();
  }
  function loopNoGL() { placeDots(); requestAnimationFrame(loopNoGL); }

  let prog, uni = {};
  function sh(type, src) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; }
  function tex(unit, im) {
    const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }
  function initGL() {
    const vs = `attribute vec2 p; varying vec2 q; void main(){ q = p * 0.5 + 0.5; q.y = 1.0 - q.y; gl_Position = vec4(p, 0.0, 1.0); }`;
    /* рельефный параллакс: несколько шагов уточнения, чтобы ближние дома закрывали дальние */
    const fs = `precision highp float;
      varying vec2 q; uniform sampler2D img, dep; uniform vec2 c, s, tilt; uniform float z, k, time;
      void main(){
        vec2 uv = c + (q - 0.5) * s / z;
        vec2 dir = tilt * ${STRENGTH.toFixed(4)} * k;
        vec2 off = vec2(0.0);
        for (int i = 0; i < 6; i++) { float d = texture2D(dep, uv - off).r; off = dir * (d - 0.45); }
        vec2 u = clamp(uv - off, 0.001, 0.999);
        vec3 col = texture2D(img, u).rgb;
        float d = texture2D(dep, u).r;
        /* лёгкая воздушная дымка вдали и тёплый свет у маяка */
        col = mix(col, vec3(0.42, 0.33, 0.52), (1.0 - smoothstep(0.1, 0.55, d)) * 0.12);
        float glow = exp(-distance(u * vec2(1.78, 1.0), vec2(0.8275 * 1.78, 0.135)) * 9.0) * (0.10 + 0.05 * sin(time * 1.7));
        col += vec3(1.0, 0.85, 0.6) * glow;
        vec2 vg = q - 0.5; col *= 1.0 - dot(vg, vg) * 0.55;
        gl_FragColor = vec4(col, 1.0);
      }`;
    prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { root.classList.add('no-gl'); wrap.style.backgroundImage = `url(${img.src})`; loopNoGL(); return; }
    gl.useProgram(prog);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    tex(0, img); tex(1, dep);
    ['img', 'dep', 'c', 's', 'tilt', 'z', 'k', 'time'].forEach((n) => (uni[n] = gl.getUniformLocation(prog, n)));
    gl.uniform1i(uni.img, 0); gl.uniform1i(uni.dep, 1);
    root.classList.add('is-ready');
    requestAnimationFrame(frame);
  }

  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) requestAnimationFrame(frame); }, { rootMargin: '100px' }).observe(wrap);

  function resize() {
    const dpr = Math.min(2, devicePixelRatio || 1);
    const w = Math.round(wrap.clientWidth * dpr), h = Math.round(wrap.clientHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
  }
  let running = false;
  function frame(now) {
    if (!visible) { running = false; return; }
    if (running && frame.last === now) return;
    frame.last = now; running = true;
    if (to) {
      const p = Math.min(1, (now - t0) / dur), e = ease(p);
      cam.cx = from.cx + (to.cx - from.cx) * e; cam.cy = from.cy + (to.cy - from.cy) * e;
      cam.z = from.z + (to.z - from.z) * e; cam.k = from.k + (to.k - from.k) * e;
      if (p >= 1) to = null;
    }
    /* дыхание: медленная восьмёрка, когда мышь не трогает остров */
    const sway = reduced ? 0 : 1, T = now / 1000;
    const bx = tilt.tx + Math.sin(T * 0.35) * 0.55 * sway, by = tilt.ty * 0.8 + Math.sin(T * 0.7) * 0.3 * sway;
    tilt.x += (bx - tilt.x) * 0.06; tilt.y += (by - tilt.y) * 0.06;
    resize();
    const [sx, sy] = cover();
    gl.uniform2f(uni.c, cam.cx, cam.cy); gl.uniform2f(uni.s, sx, sy);
    gl.uniform2f(uni.tilt, tilt.x, tilt.y); gl.uniform1f(uni.z, cam.z); gl.uniform1f(uni.k, cam.k); gl.uniform1f(uni.time, T);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    placeDots();
    requestAnimationFrame(frame);
  }
  addEventListener('resize', () => { if (active >= 0) open(active); else { const [cx, cy] = clampC(cam.cx, cam.cy, cam.z); cam.cx = cx; cam.cy = cy; } });

  /* язык меняется кнопками EN/RU в шапке */
  new MutationObserver(labels).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
