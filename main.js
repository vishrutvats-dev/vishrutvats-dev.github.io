{
  const $ = (id) => document.getElementById(id);
  const COLORS = { a: 'var(--a)', b: 'var(--b)', c: 'var(--c)' };
  const PLACE = { 'Publicis Sapient': 'c', PwC: 'a', Razorpay: 'b', 'Side projects': 'd' };
  const tone = (place) => COLORS[PLACE[place]] || '#d6a4ff';

  // Technology tiles, in three staggered columns
  const third = [DATA.tech.slice(0, 3), DATA.tech.slice(3, 7), DATA.tech.slice(7)];
  $('tech').innerHTML = third.map((col) => `<li><ul>${col.map((t) => `<li><img ${t.name === 'Next.js' ? 'class="mono" ' : ''}src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${t.icon}.svg" alt="" width="44" height="44" loading="lazy">${t.name}</li>`).join('')}</ul></li>`).join('');

  // Career timeline
  const START = 2020, now = new Date(), END = now.getFullYear() + 1, YEARS = END - START;
  const at = (ym, end) => { const [y, m] = ym.split('-').map(Number); return ((y - START + (m - (end ? 0 : 1)) / 12) / YEARS) * 100; };
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  $('timeline').style.setProperty('--n', YEARS);
  $('timeline').innerHTML = DATA.timeline.map((t) => {
    const x = at(t.from), w = at(t.to || today, true) - x;
    return `<div class="row"><p>${t.label}<small>${t.note}</small></p><div class="track"><i style="left:${x}%;width:${w}%;--k:${COLORS[t.kind]}"></i></div></div>`;
  }).join('') + `<div class="row"><p>AWS certifications<small>Shown when first earned</small></p><div class="track pins">${DATA.certs.map((c, i) => { const x = at(c.at); return `<b class="${x > 45 ? 'flip' : ''}" style="left:${x}%;top:${i * 28 + 4}px">${c.label}</b>`; }).join('')}</div></div>
  <div class="row" aria-hidden="true"><p></p><div class="track ax">${Array.from({ length: YEARS }, (_, i) => `<span style="left:${(i / YEARS) * 100}%">${START + i}</span>`).join('')}</div></div>`;

  $('jobs').innerHTML = DATA.jobs.map((j) => `<article><h3>${j.company}</h3><p>${j.when}</p><p>${j.role}</p><ul>${j.points.map((p) => `<li>${p}</li>`).join('')}</ul></article>`).join('');

  // Workplace-to-technology graph
  const graph = $('graph'), places = Object.keys(DATA.used), skills = [...new Set(Object.values(DATA.used).flat())];
  const node = (n, k) => `<button type="button" aria-pressed="false" data-n="${n}"${k ? ` style="--k:${k}"` : ''}>${n}</button>`;
  graph.innerHTML = `<svg aria-hidden="true"></svg><div class="l">${places.map((p) => node(p, tone(p))).join('')}</div><div class="r">${skills.map((s) => node(s)).join('')}</div>`;
  const nodeOf = (n) => graph.querySelector(`[data-n="${n}"]`);
  let picked = null;
  function trace(n) {
    graph.classList.toggle('on', !!n);
    const near = !n ? [] : DATA.used[n] || places.filter((p) => DATA.used[p].includes(n));
    for (const b of graph.querySelectorAll('button')) b.classList.toggle('hit', b.dataset.n === n || near.includes(b.dataset.n));
    for (const p of graph.querySelectorAll('path')) p.classList.toggle('hit', p.dataset.p === n || p.dataset.s === n);
  }
  function wire() {
    const G = graph.getBoundingClientRect();
    graph.querySelector('svg').innerHTML = places.flatMap((p) => DATA.used[p].map((s) => {
      const a = nodeOf(p).getBoundingClientRect(), b = nodeOf(s).getBoundingClientRect();
      const x1 = a.right - G.left, y1 = a.top + a.height / 2 - G.top, x2 = b.left - G.left, y2 = b.top + b.height / 2 - G.top, m = (x1 + x2) / 2;
      return `<path data-p="${p}" data-s="${s}" stroke="${tone(p)}" d="M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}"/>`;
    })).join('');
    trace(picked);
  }
  graph.addEventListener('click', (e) => {
    const n = e.target.closest('button')?.dataset.n;
    picked = !n || n === picked ? null : n;
    for (const b of graph.querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.n === picked);
    trace(picked);
  });
  graph.addEventListener('pointerover', (e) => { const b = e.target.closest('button'); if (b && e.pointerType === 'mouse') trace(b.dataset.n); });
  graph.addEventListener('pointerleave', () => trace(picked));
  const graphSize = new ResizeObserver(wire);
  graphSize.observe(graph);

  $('impact').innerHTML = DATA.impact.map((d) => `<div><p><span>${d.label}<small>${d.where}</small></span><b>${d.min ? `${d.min} to ` : ''}${d.value}%</b></p><div class="bar"><i style="left:${d.min || 0}%;width:${d.value - (d.min || 0)}%;--k:${tone(d.where)}"></i></div></div>`).join('');

  // Project pictures
  const T = (x, y, s, size = 15, fill = '#eef1f6', extra = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${extra}>${s}</text>`;
  const R = (x, y, w, h, f, r = 4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
  const svg = (label, body) => `<svg viewBox="0 0 640 400" role="img" aria-label="${label}" font-family="Red Hat Text, sans-serif">${body}</svg>`;
  const chrome = R(0, 0, 640, 34, '#20242c', 0) + ['#ff8663', '#6f95ff', '#2fe0c2'].map((c, i) => `<circle cx="${20 + i * 18}" cy="17" r="5" fill="${c}"/>`).join('');
  const lines = (x, y, ws, f = '#46505f') => ws.map((w, i) => R(x, y + i * 16, w, 7, f, 3)).join('');
  const ART = {
    mfe: () => svg('Illustration of one host app made of separately built modules', chrome
      + R(20, 54, 130, 326, '#1c2029') + T(36, 82, 'Host app', 16, '#eef1f6', 'font-weight="600"') + lines(36, 104, [80, 64, 90, 58])
      + R(170, 54, 450, 56, '#1c2029') + ['Company', 'Users', 'Approval', 'Live'].map((s, i) => `<circle cx="${196 + i * 108}" cy="82" r="9" fill="${i < 3 ? '#2fe0c2' : '#363c48'}"/>` + (i < 3 ? R(290 + i * 108 - 14, 81, 0, 2, '#2fe0c2') : '') + T(212 + i * 108, 87, s, 15)).join('')
      + `<rect x="170" y="126" width="265" height="254" rx="4" fill="#1c2029" stroke="#6f95ff" stroke-width="2" stroke-dasharray="7 6"/>` + T(188, 154, 'Onboarding module', 16, '#9db7ff', 'font-weight="600"')
      + [0, 1, 2].map((i) => R(188, 174 + i * 46, 229, 32, '#2b313c') + lines(200, 186 + i * 46, [90 + i * 30], '#6b7488')).join('') + R(317, 326, 100, 34, '#6f95ff') + T(367, 348, 'Submit', 15, '#10131a', 'text-anchor="middle" font-weight="600"')
      + `<rect x="451" y="126" width="169" height="119" rx="4" fill="#1c2029" stroke="#ff8663" stroke-width="2" stroke-dasharray="7 6"/>` + T(467, 154, 'Accounts module', 16, '#ffab92', 'font-weight="600"') + lines(467, 176, [130, 100, 118])
      + `<rect x="451" y="261" width="169" height="119" rx="4" fill="#1c2029" stroke="#2fe0c2" stroke-width="2" stroke-dasharray="7 6"/>` + T(467, 289, 'Users module', 16, '#2fe0c2', 'font-weight="600"') + [0, 1, 2, 3].map((i) => `<circle cx="${480 + i * 34}" cy="336" r="13" fill="${['#6f95ff', '#ff8663', '#2fe0c2', '#46505f'][i]}"/>`).join('')),
    c360: () => svg('Illustration of a customer dashboard with profile, holdings and activity', chrome
      + R(20, 54, 180, 326, '#1c2029') + '<circle cx="110" cy="116" r="36" fill="#2b313c"/><circle cx="110" cy="106" r="13" fill="#8a94a8"/><path d="M86 140a24 24 0 0 1 48 0" fill="#8a94a8"/>' + T(110, 184, 'Customer', 18, '#eef1f6', 'text-anchor="middle" font-weight="600"') + lines(44, 206, [132, 104, 120, 90, 126]) + R(44, 326, 132, 34, '#2fe0c2') + T(110, 348, 'Contact', 15, '#10131a', 'text-anchor="middle" font-weight="600"')
      + R(216, 54, 404, 180, '#1c2029') + T(234, 82, 'Relationship value', 16, '#eef1f6', 'font-weight="600"') + '<path d="M234 206C280 196 300 160 340 168S410 190 440 150 520 128 602 104V216H234z" fill="#2fe0c2" opacity=".22"/><path d="M234 206C280 196 300 160 340 168S410 190 440 150 520 128 602 104" fill="none" stroke="#2fe0c2" stroke-width="4"/>'
      + R(216, 250, 194, 130, '#1c2029') + T(234, 278, 'Holdings', 16, '#eef1f6', 'font-weight="600"') + '<g fill="none" stroke-width="14"><circle cx="276" cy="330" r="27" stroke="#6f95ff"/><path d="M276 303a27 27 0 0 1 23 41" stroke="#ff8663"/></g>' + lines(326, 312, [60, 44, 54])
      + R(426, 250, 194, 130, '#1c2029') + T(444, 278, 'Recent activity', 16, '#eef1f6', 'font-weight="600"') + [0, 1, 2].map((i) => `<circle cx="452" cy="${304 + i * 25}" r="6" fill="${['#2fe0c2', '#6f95ff', '#ff8663'][i]}"/>` + lines(468, 301 + i * 25, [[120, 96, 110][i]])).join('')),
    bricks: () => `<div class="board" role="group" aria-label="Red Brick White Brick game">${Array.from({ length: 9 }, (_, i) => `<button type="button" aria-label="Brick ${i + 1}" aria-pressed="${i === 4}"></button>`).join('')}</div>`,
    news: () => svg('Illustration of news snippets being sorted into categories', [['Sport', '#2fe0c2'], ['Business', '#6f95ff'], ['Science and tech', '#ff8663'], ['United States', '#d6a4ff'], ['Entertainment', '#ffd166']].map(([s, c], i) => {
      const y = 48 + i * 76;
      return `<path d="M196 ${y}C250 ${y} 250 200 292 200M360 200C404 200 404 ${y} 452 ${y}" fill="none" stroke="${c}" stroke-width="3" opacity=".75"/>` + R(24, y - 27, 172, 54, '#20242c') + lines(38, y - 12, [140, 104], '#8a94a8') + R(452, y - 22, 164, 44, c) + T(534, y + 6, s, 16, '#10131a', 'text-anchor="middle" font-weight="600"');
    }).join('') + '<circle cx="326" cy="200" r="46" fill="#eef1f6"/>' + T(326, 206, 'Model', 18, '#10131a', 'text-anchor="middle" font-weight="600"')),
  };
  $('work').innerHTML = DATA.projects.map((p) => `<article class="proj" style="--f:${p.field}"><div class="shot">${ART[p.art]()}</div><div class="info"><h3>${p.name}<span>${p.kind}</span></h3><p>${p.text}</p>${p.note ? `<p class="note">${p.note}</p>` : ''}${(p.links || []).map(([t, u]) => `<a href="${u}">${t}</a>`).join('')}</div></article>`).join('');
  const board = document.querySelector('.board');
  board.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) for (const x of board.children) x.setAttribute('aria-pressed', x === b); });

  $('form').addEventListener('submit', (e) => {
    e.preventDefault();
    const who = $('who').value.trim(), msg = $('msg').value.trim();
    location.href = `mailto:vishrut.vats.developer@gmail.com?subject=${encodeURIComponent(`Portfolio message from ${who}`)}&body=${encodeURIComponent(`${msg}\n\n${who}`)}`;
  });

  // Highlight the section in view
  const links = [...document.querySelectorAll('.nav a')];
  const spy = new IntersectionObserver((es) => {
    for (const e of es) if (e.isIntersecting) for (const a of links) a.hash === `#${e.target.id}` ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
  }, { rootMargin: '-45% 0px -50% 0px' });
  for (const a of links) spy.observe(document.querySelector(a.hash));

  // Hero: a particle network that settles into a VV monogram and shies away from the pointer
  const cv = $('net'), g = cv.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)');
  let W = 0, H = 0, dots = [], seen = true, frame = 0;
  const mouse = { x: -999, y: -999 }, rnd = (n) => (Math.random() - 0.5) * n;
  function seed() {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    const h = Math.min(H * 0.62, W * 0.46), w = h * 1.9, x0 = (W - w) / 2, y0 = (H - h) / 2, legs = [0, 0.22, 0.56, 0.78];
    const n = W < 700 ? 30 : 46;
    dots = legs.flatMap((l, k) => Array.from({ length: n }, (_, i) => {
      const t = i / (n - 1), y = k % 2 ? 1 - t : t;
      return { hx: x0 + (l + t * 0.22) * w + rnd(h * 0.11), hy: y0 + y * h + rnd(h * 0.06), p: Math.random() * 7 };
    }));
    for (const o of dots) { o.x = still.matches ? o.hx : Math.random() * W; o.y = still.matches ? o.hy : Math.random() * H; o.vx = o.vy = 0; }
    for (let i = 0; i < (W * H) / 16000; i++) dots.push({ free: true, x: Math.random() * W, y: Math.random() * H, vx: rnd(0.3), vy: rnd(0.3) });
  }
  function draw(t) {
    g.clearRect(0, 0, W, H);
    const reach = Math.min(W, H) * 0.075 + 8, net = dots.filter((o) => !o.free);
    for (const o of dots) {
      if (still.matches) continue;
      if (o.free) { o.x = (o.x + o.vx + W) % W; o.y = (o.y + o.vy + H) % H; continue; }
      o.vx += (o.hx + Math.sin(t / 1400 + o.p) * 7 - o.x) * 0.0022; o.vy += (o.hy + Math.cos(t / 1700 + o.p) * 7 - o.y) * 0.0022;
      const dx = o.x - mouse.x, dy = o.y - mouse.y, q = Math.hypot(dx, dy);
      if (q < 120 && q > 0) { o.vx += (dx / q) * (120 - q) * 0.006; o.vy += (dy / q) * (120 - q) * 0.006; }
      o.vx *= 0.93; o.vy *= 0.93; o.x += o.vx; o.y += o.vy;
    }
    g.lineWidth = 1;
    for (let i = 0; i < net.length; i++) for (let j = i + 1; j < net.length; j++) {
      const q = Math.hypot(net[i].x - net[j].x, net[i].y - net[j].y);
      if (q < reach) { g.strokeStyle = `rgba(111,149,255,${(1 - q / reach) * 0.55})`; g.beginPath(); g.moveTo(net[i].x, net[i].y); g.lineTo(net[j].x, net[j].y); g.stroke(); }
    }
    for (const o of dots) { g.fillStyle = o.free ? 'rgba(238,241,246,.35)' : 'rgba(47,224,194,.7)'; g.beginPath(); g.arc(o.x, o.y, o.free ? 1 : 1.7, 0, 7); g.fill(); }
  }
  function loop(t) { frame = 0; draw(t); if (seen && !still.matches) frame = requestAnimationFrame(loop); }
  const kick = () => { if (!frame) frame = requestAnimationFrame(loop); };
  const hero = $('home');
  hero.addEventListener('pointermove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY - hero.getBoundingClientRect().top; });
  hero.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
  const heroSeen = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) kick(); });
  heroSeen.observe(hero);
  let last = '';
  const heroSize = new ResizeObserver(() => { const k = `${cv.clientWidth}x${cv.clientHeight}`; if (k !== last) { last = k; seed(); kick(); } });
  heroSize.observe(cv);
}
