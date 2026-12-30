(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* header */
  const head = $('header'), menu = $('.menu'), root = document.documentElement;
  let last = scrollY;
  const onHead = () => {
    const y = scrollY, hero = $('.hero');
    const free = hero ? hero.offsetHeight - innerHeight * .5 : 60;
    head.classList.toggle('solid', y > free);
    head.classList.toggle('away', y > last && y > 200 && !root.classList.contains('open'));
    last = y;
  };
  addEventListener('scroll', onHead, { passive: true }); onHead();
  const setMenu = o => { root.classList.toggle('open', o); menu.setAttribute('aria-expanded', o); menu.textContent = o ? 'Close' : 'Menu'; };
  menu.onclick = () => setMenu(!root.classList.contains('open'));
  addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('open')) { setMenu(false); menu.focus(); } });

  /* hero: the lower circle of the logo's "g" opens into the full photograph */
  const stage = $('.stage');
  if (stage) {
    const [big, small] = $$('.pic', stage), text = $('.hero-text'), cap = $('.hero-cap'), hero = $('.hero');
    // geometry measured from the logo, relative to the lower circle (radius = 1)
    const shapes = [
      ['circle', 0, 0, 1, 1.6], ['circle', -.121, .128, .784, 1], ['circle', -.233, .239, .662, 1],
      ['circle', -.043, -2.056, .705, 1.6], ['circle', .013, -2.18, .521, 1], ['circle', .049, -2.236, .436, 1],
      ['line', -.059, -2.751, .82, -2.751, 1.6], ['line', -.41, -1.439, .367, -.934, 1.6]];
    const svg = $('svg', stage), NS = 'http://www.w3.org/2000/svg';
    const els = shapes.map((s, i) => {
      const e = document.createElementNS(NS, s[0]);
      e.setAttribute('pathLength', 1); e.setAttribute('stroke-width', s.at(-1));
      if (!still) { e.setAttribute('class', 'draw'); e.style.animationDelay = i * .09 + 's'; }
      return svg.appendChild(e);
    });
    let intro = still ? 1 : 0, W, H, cx, cy, r0, r1, queued = false;
    const size = () => {
      W = stage.clientWidth; H = stage.clientHeight;
      if (W > 860) { r0 = Math.min((H * .965 - 122) / 3.761, W * .19); cx = W * .75; cy = H * .965 - r0; }
      else { const free = H - text.offsetTop - text.offsetHeight - 40; r0 = Math.min(free / 3.8, W * .4); cx = W * .56; cy = H - r0 - 20; }
      r1 = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) * 1.03;
    };
    // cover-fit the photo into the part of the circle that is on screen
    const fit = (box, x, y, r, fx, fy) => {
      const img = box.firstElementChild, a = (img.naturalWidth || 3) / (img.naturalHeight || 2);
      const L = Math.max(0, x - r), R = Math.min(W, x + r), T = Math.max(0, y - r), B = Math.min(H, y + r);
      if (R <= L || B <= T) { box.style.visibility = 'hidden'; return; }
      box.style.visibility = 'visible';
      const w = Math.max(R - L, (B - T) * a), h = w / a;
      img.style.width = W + 'px';
      img.style.transform = `translate(${L - (w - (R - L)) * fx}px,${T - (h - (B - T)) * fy}px) scale(${w / W})`;
      box.style.clipPath = `circle(${r * intro}px at ${x}px ${y}px)`;
    };
    const paint = () => {
      queued = false;
      const p = still ? 0 : clamp(-hero.getBoundingClientRect().top / (hero.offsetHeight - H));
      const q = clamp(p / .72), e = q * q * (3 - 2 * q), r = r0 * (r1 / r0) ** e;
      fit(big, cx, cy, r, .5, .5);
      fit(small, cx - .043 * r, cy - 2.056 * r, r * .705, .5, .5);
      shapes.forEach((s, i) => {
        const el = els[i], set = (k, v) => el.setAttribute(k, v);
        if (s[0] === 'circle') { set('cx', cx + s[1] * r); set('cy', cy + s[2] * r); set('r', s[3] * r); }
        else { set('x1', cx + s[1] * r); set('y1', cy + s[2] * r); set('x2', cx + s[3] * r); set('y2', cy + s[4] * r); }
      });
      const out = clamp(1 - p / .2);
      text.style.opacity = out; text.style.visibility = out ? 'visible' : 'hidden'; text.style.transform = `translateY(${-(1 - out) * 50}px)`;
      const inn = clamp((p - .66) / .2);
      cap.style.opacity = inn; cap.style.visibility = inn ? 'visible' : 'hidden'; cap.style.transform = `translateY(${(1 - inn) * 40}px)`;
      big.style.setProperty('--cap', inn);
      svg.style.opacity = 1 - clamp((p - .5) / .2);
    };
    const ask = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
    const reset = () => { size(); ask(); };
    if (still) hero.style.height = 'auto';
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', reset);
    $$('img', stage).forEach(i => i.addEventListener('load', reset));
    document.fonts?.ready.then(reset);
    size(); paint();
    if (!still) {
      const t0 = performance.now();
      const open = t => { const k = clamp((t - t0 - 350) / 1500); intro = 1 - (1 - k) ** 4; paint(); if (k < 1) requestAnimationFrame(open); };
      requestAnimationFrame(open);
      setTimeout(() => { intro = 1; ask(); }, 2200);
    }
  }

  /* services: photo in the circle follows the list */
  const lens = $('.lens');
  if (lens) {
    const pics = $$('img', lens), rows = $$('.serve li a');
    const pick = i => { pics.forEach((p, n) => p.classList.toggle('on', n === i)); rows.forEach((p, n) => p.classList.toggle('on', n === i)); };
    rows.forEach((a, i) => { a.addEventListener('pointerenter', () => pick(i)); a.addEventListener('focus', () => pick(i)); });
  }

  /* sun study: real shadow geometry for a courtyard, looking north (east is right) */
  const range = $('#hour');
  if (range) {
    const A = [470, 212], B = [680, 292], floor = 470, x0 = 430, x1 = 720;
    const beam = $('#beam'), sun = $('#sun'), lit = $('#lit'), out = $('#clock'), say = $('#say');
    const draw = () => {
      const t = +range.value, th = (t - 6) * Math.PI / 12, c = Math.cos(th), s = Math.sin(th), k = c / s;
      sun.setAttribute('transform', `translate(${575 + c * 500},${455 - s * 395})`);
      const f = 1600, at = (P, d) => `${P[0] + d * c},${P[1] - d * s}`;
      const a = A[0] - (floor - A[1]) * k, b = B[0] - (floor - B[1]) * k, on = b > a;
      beam.setAttribute('points', on ? [at(A, f), at(A, -f), at(B, -f), at(B, f)].join(' ') : '');
      const l = clamp(a, x0, x1), r = clamp(b, x0, x1), part = on ? Math.max(0, r - l) / (x1 - x0) : 0;
      lit.setAttribute('x1', l); lit.setAttribute('x2', part ? r : l); lit.style.opacity = part ? 1 : 0;
      const h = Math.floor(t), m = Math.round((t - h) * 60), txt = `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
      out.textContent = txt; range.setAttribute('aria-valuetext', txt);
      const shade = Math.round((1 - part) * 100);
      say.textContent = shade === 100
        ? (t < 12 ? 'The sun is still low. The court floor is fully shaded and only the upper west wall is warmed.' : t < 16 ? 'The taller west wing now shades the whole court floor through the hottest hours.' : 'The court has been in shade all afternoon and is ready for the evening.')
        : `${shade}% of the court floor is in shade. ` + (t < 11 ? 'Morning light reaches the west rooms first.' : t <= 13 ? 'The deep roof edges keep overhead sun off the walls.' : 'The shadow of the west wing is moving across the court.');
    };
    range.addEventListener('input', draw); draw();
  }

  /* project filter */
  $$('.filter button').forEach((b, _, all) => b.onclick = () => {
    all.forEach(x => x.setAttribute('aria-pressed', x === b));
    const works = $$('.all .work'), k = b.dataset.k;
    works.forEach(w => w.hidden = k !== 'All' && w.dataset.k !== k);
    $('.all').classList.toggle('few', k !== 'All');
  });

  /* enquiry: a plain link to WhatsApp with the message written out; drafts survive a reload */
  const form = $('form');
  if (form) {
    const send = $('.send', form), key = 'grape-enquiry', fields = ['name', 'phone', 'type', 'message'].map(n => form.elements[n]);
    try { const d = JSON.parse(sessionStorage.getItem(key)); if (d) fields.forEach((f, i) => { if (d[i]) f.value = d[i]; }); } catch {}
    form.addEventListener('input', () => { try { sessionStorage.setItem(key, JSON.stringify(fields.map(f => f.value))); } catch {} });
    send.addEventListener('click', e => {
      if (!form.reportValidity()) return e.preventDefault();
      const [name, phone, type, message] = fields.map(f => f.value);
      send.href = 'https://wa.me/919003221164?text=' + encodeURIComponent(`Hello Grape Architecture,\n\nName: ${name}\nPhone: ${phone}\nProject: ${type}\n\n${message}`);
    });
    form.addEventListener('submit', e => { e.preventDefault(); send.click(); });
  }
})();
