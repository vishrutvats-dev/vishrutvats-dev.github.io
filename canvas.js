{
  const $ = (id) => document.getElementById(id);
  const stage = $('canvas'), layer = $('objects'), wires = $('wires');
  const context = $('context'), tools = $('tools'), status = $('status');

  const COLORS = { White: '#ffffff', Yellow: '#ffcf33', Pink: '#ff9ec7', Sky: '#a9dcff', Navy: '#0d1440' };
  const LINKS = [['react', 'api'], ['api', 'azure']];
  const TOOLBAR = 76; // space kept clear for the tool bar, in px

  // The starting canvas. x, y are in design units; k is the object's scale.
  const LAYOUTS = {
    wide: { w: 1200, h: 640, items: [
      { id: 'dot', type: 'shape', x: 428, y: 262, k: 1.5, r: 0, c: '#a9dcff' },
      { id: 'name', type: 'name', x: 70, y: 56, k: 1.12, r: 0, c: '#ffffff', text: 'Vishrut Vats' },
      { id: 'role', type: 'card', x: 76, y: 222, k: 1.08, r: 0, c: '#ffcf33', text: 'Full-stack engineer in Bengaluru. React and Next.js in front, Python and FastAPI behind.' },
      { id: 'aws', type: 'burst', x: 955, y: 42, k: 1.1, r: 9, c: '#ff9ec7' },
      { id: 'react', type: 'win', x: 500, y: 335, k: 1, r: 0, c: '#ffffff', text: 'React micro-frontends' },
      { id: 'api', type: 'node', x: 880, y: 290, k: 1, r: 0, c: '#ffffff', text: 'FastAPI services', icon: 'api' },
      { id: 'azure', type: 'node', x: 930, y: 500, k: 1, r: 0, c: '#ffffff', text: 'Azure pipelines', icon: 'pipe' },
      { id: 'hint', type: 'note', x: 215, y: 440, k: 1.05, r: -5, c: '#ff9ec7', text: 'Drag anything. Double-click a note to rewrite it.' },
    ] },
    narrow: { w: 390, h: 610, items: [
      { id: 'dot', type: 'shape', x: 118, y: 470, k: 0.95, r: 0, c: '#a9dcff' },
      { id: 'name', type: 'name', x: 20, y: 22, k: 0.68, r: 0, c: '#ffffff', text: 'Vishrut\nVats' },
      { id: 'role', type: 'card', x: 20, y: 200, k: 0.82, r: 0, c: '#ffcf33', text: 'Full-stack engineer in Bengaluru. React and Next.js in front, Python and FastAPI behind.' },
      { id: 'aws', type: 'burst', x: 246, y: 92, k: 0.76, r: 9, c: '#ff9ec7' },
      { id: 'react', type: 'win', x: 20, y: 345, k: 0.62, r: 0, c: '#ffffff', text: 'React micro-frontends' },
      { id: 'api', type: 'node', x: 214, y: 382, k: 0.74, r: 0, c: '#ffffff', text: 'FastAPI services', icon: 'api' },
      { id: 'azure', type: 'node', x: 208, y: 522, k: 0.75, r: 0, c: '#ffffff', text: 'Azure pipelines', icon: 'pipe' },
      { id: 'hint', type: 'note', x: 34, y: 505, k: 0.8, r: -5, c: '#ff9ec7', text: 'Tap to pick, then drag me.' },
    ] },
  };

  const ART = {
    api: '<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="9" fill="#2346e8"/><path d="M22 7L11 23h8l-2 10 12-17h-8z" fill="#ffcf33"/></svg>',
    pipe: '<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="9" fill="#0d1440"/><path d="M9 20h22" stroke="#a9dcff" stroke-width="4"/><circle cx="9" cy="20" r="5" fill="#fff"/><circle cx="20" cy="20" r="5" fill="#ff9ec7"/><circle cx="31" cy="20" r="5" fill="#ffcf33"/></svg>',
    win: '<svg viewBox="0 0 272 172"><path d="M12 0h248a12 12 0 0 1 12 12v160H0V12A12 12 0 0 1 12 0z" fill="#0d1440"/><circle cx="16" cy="14" r="4" fill="#ff9ec7"/><circle cx="30" cy="14" r="4" fill="#ffcf33"/><circle cx="44" cy="14" r="4" fill="#a9dcff"/><path d="M0 28h272v144H0z" fill="#e8ecff"/><rect x="12" y="40" width="58" height="120" rx="6" fill="#2346e8"/><path d="M22 56h38M22 70h26M22 84h32" stroke="#fff" stroke-width="5" stroke-linecap="round"/><rect x="80" y="40" width="112" height="70" rx="6" fill="#ffcf33"/><path d="M92 98V80M108 98V66M124 98V74M140 98V58M156 98V68M172 98V52" stroke="#0d1440" stroke-width="8"/><rect x="202" y="40" width="58" height="70" rx="6" fill="#ff9ec7"/><circle cx="231" cy="75" r="17" fill="none" stroke="#fff" stroke-width="9"/><path d="M231 58a17 17 0 0 1 17 17" fill="none" stroke="#0d1440" stroke-width="9"/><rect x="80" y="120" width="180" height="40" rx="6" fill="#fff"/><path d="M92 134h90M92 147h60" stroke="#a9b4dd" stroke-width="5" stroke-linecap="round"/><rect x="212" y="130" width="38" height="20" rx="10" fill="#2346e8"/></svg>',
    burst: (() => {
      const pts = Array.from({ length: 36 }, (_, i) => {
        const a = (i * Math.PI) / 18, r = i % 2 ? 43 : 50;
        return `${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`;
      });
      return `<svg viewBox="0 0 100 100"><polygon points="${pts.join(' ')}"/></svg>`;
    })(),
  };

  const ICONS = {
    note: 'M4 4h16v10l-6 6H4zM20 14h-6v6', text: 'M5 6V4h14v2M12 4v16M9 20h6', shape: 'M12 4a8 8 0 1 0 0 16a8 8 0 0 0 0-16',
    draw: 'M4 20l1-5L16 4l4 4L9 19zM13 7l4 4', undo: 'M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3', reset: 'M20 11a8 8 0 1 0-2 6M20 4v7h-7',
    edit: 'M4 20h16M6 15l9-9 3 3-9 9H6z', copy: 'M9 9h11v11H9zM5 15H4V4h11v1', front: 'M12 20V5M6 11l6-6 6 6', del: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',
  };
  const icon = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[n]}"/></svg>`;
  const LABELS = { aws: 'AWS Certified Solutions Architect, Professional', shape: 'Circle', ink: 'Drawing' };
  const editable = (it) => ['name', 'text', 'card', 'note', 'node', 'win'].includes(it.type);

  let mode, items, selected = null, drawing = false, history = [], view = { s: 1, ox: 0, oy: 0 };
  const clone = (v) => JSON.parse(JSON.stringify(v));
  const key = () => `vv-canvas-1-${mode}`;
  const find = (id) => items.find((i) => i.id === id);
  const elOf = (id) => layer.querySelector(`[data-id="${CSS.escape(id)}"]`);
  const say = (t) => { status.textContent = t; };
  const save = () => { try { localStorage.setItem(key(), JSON.stringify(items)); } catch { /* storage off */ } };
  const load = () => {
    try {
      const v = JSON.parse(localStorage.getItem(key()));
      if (Array.isArray(v)) return v;
    } catch { /* fall through to the default canvas */ }
    return clone(LAYOUTS[mode].items);
  };
  const remember = () => { history.push(JSON.stringify(items)); if (history.length > 60) history.shift(); };

  function measure() {
    const W = stage.clientWidth, H = stage.clientHeight - TOOLBAR;
    const next = W < 760 ? 'narrow' : 'wide';
    if (next !== mode) { mode = next; items = load(); history = []; selected = null; }
    const L = LAYOUTS[mode], s = Math.min(W / L.w, H / L.h);
    view = { s, ox: (W - L.w * s) / 2, oy: (H - L.h * s) / 2 };
  }

  function build(it) {
    const el = document.createElement('div');
    el.className = `obj ${it.type}`;
    el.dataset.id = it.id;
    el.tabIndex = 0;
    el.setAttribute('role', 'group');
    el.setAttribute('aria-label', it.text || LABELS[it.id] || LABELS[it.type] || 'Object');
    const box = document.createElement('div');
    box.className = 'in';
    if (it.type === 'burst') box.innerHTML = `${ART.burst}<span>AWS Certified<b>Architect</b>Professional</span>`;
    else if (it.type === 'ink') {
      const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'), path = document.createElementNS(ns, 'path');
      svg.setAttribute('viewBox', `0 0 ${it.w} ${it.h}`);
      svg.style.cssText = `width:${it.w / 16}em;height:${it.h / 16}em`;
      path.setAttribute('d', it.d);
      path.setAttribute('style', 'fill:none;stroke:var(--c);stroke-width:6;stroke-linecap:round;stroke-linejoin:round');
      svg.append(path); box.append(svg);
    } else if (it.type !== 'shape') {
      if (it.type === 'win') box.innerHTML = ART.win;
      if (it.type === 'node') box.innerHTML = ART[it.icon] || '';
      const t = document.createElement('span');
      t.className = it.type === 'win' ? 'cap words' : 'words';
      t.textContent = it.text;
      box.append(t);
    }
    el.append(box);
    for (const g of ['size', 'turn']) {
      const h = document.createElement('div');
      h.className = `grip ${g}`; h.dataset.grip = g; el.append(h);
    }
    return el;
  }

  function place(it, el = elOf(it.id)) {
    if (!el) return;
    const { s, ox, oy } = view;
    el.style.left = `${ox + it.x * s}px`;
    el.style.top = `${oy + it.y * s}px`;
    el.style.fontSize = `${16 * it.k * s}px`;
    el.style.transform = `rotate(${it.r}deg)`;
    el.style.setProperty('--c', it.c);
    el.style.setProperty('--t', it.c === COLORS.Navy ? '#fff' : COLORS.Navy);
  }

  function drawWires() {
    wires.innerHTML = LINKS.map(([a, b]) => {
      const A = elOf(a), B = elOf(b);
      if (!A || !B) return '';
      const ax = A.offsetLeft + A.offsetWidth / 2, ay = A.offsetTop + A.offsetHeight / 2;
      const bx = B.offsetLeft + B.offsetWidth / 2, by = B.offsetTop + B.offsetHeight / 2;
      let p, q, c;
      const gapX = Math.abs(bx - ax) - (A.offsetWidth + B.offsetWidth) / 2;
      const gapY = Math.abs(by - ay) - (A.offsetHeight + B.offsetHeight) / 2;
      if (gapX >= gapY) {
        const d = bx > ax ? 1 : -1;
        p = [ax + (d * A.offsetWidth) / 2, ay]; q = [bx - (d * B.offsetWidth) / 2, by];
        const m = (p[0] + q[0]) / 2; c = `${m} ${p[1]} ${m} ${q[1]}`;
      } else {
        const d = by > ay ? 1 : -1;
        p = [ax, ay + (d * A.offsetHeight) / 2]; q = [bx, by - (d * B.offsetHeight) / 2];
        const m = (p[1] + q[1]) / 2; c = `${p[0]} ${m} ${q[0]} ${m}`;
      }
      return `<path d="M${p} C${c} ${q}"/><circle cx="${p[0]}" cy="${p[1]}" r="5"/><circle cx="${q[0]}" cy="${q[1]}" r="5"/>`;
    }).join('');
  }

  function drawContext() {
    const it = selected && find(selected), el = it && elOf(it.id);
    context.hidden = !el;
    if (!el) return;
    context.querySelector('[data-do=edit]').hidden = !editable(it);
    const S = stage.getBoundingClientRect(), R = el.getBoundingClientRect();
    const w = context.offsetWidth, h = context.offsetHeight;
    const x = R.left - S.left + R.width / 2 - w / 2;
    let y = R.top - S.top - h - 12;
    if (y < 8) y = R.bottom - S.top + 46;
    context.style.left = `${Math.max(8, Math.min(x, S.width - w - 8))}px`;
    context.style.top = `${Math.max(8, Math.min(y, S.height - h - TOOLBAR))}px`;
  }

  function refresh() { drawWires(); drawContext(); tools.querySelector('[data-do=undo]').disabled = !history.length; }

  function render(focus) {
    layer.replaceChildren(...items.map((it) => { const el = build(it); place(it, el); return el; }));
    if (selected && !find(selected)) selected = null;
    if (selected) { elOf(selected).classList.add('sel'); if (focus) elOf(selected).focus({ preventScroll: true }); }
    refresh();
  }

  function select(id) {
    if (id !== selected) {
      layer.querySelector('.sel')?.classList.remove('sel');
      selected = id;
      if (id) elOf(id).classList.add('sel');
    }
    drawContext();
  }

  function setDrawing(on) {
    drawing = on;
    stage.classList.toggle('draw', on);
    tools.querySelector('[data-do=draw]').setAttribute('aria-pressed', on);
    if (on) { select(null); say('Draw on the canvas'); }
  }

  function edit(id) {
    const it = find(id);
    if (!it || !editable(it)) return;
    select(id);
    const words = elOf(id).querySelector('.words'), before = it.text;
    words.contentEditable = 'true';
    words.focus();
    const range = document.createRange(); range.selectNodeContents(words);
    const sel = getSelection(); sel.removeAllRanges(); sel.addRange(range);
    words.addEventListener('paste', (e) => {
      e.preventDefault();
      document.execCommand('insertText', false, e.clipboardData.getData('text/plain'));
    });
    words.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.key === 'Escape' || (e.key === 'Enter' && !e.shiftKey)) { e.preventDefault(); words.blur(); }
    });
    words.addEventListener('blur', () => {
      const text = words.innerText.trim() || before;
      if (text !== before) { remember(); it.text = text; save(); }
      render();
    }, { once: true });
  }

  let serial = Date.now();
  function add(extra) {
    remember();
    const L = LAYOUTS[mode], n = items.length % 5;
    const it = { id: `u${serial++}`, x: L.w * 0.42 + n * 14, y: L.h * 0.4 + n * 14, k: mode === 'wide' ? 1 : 0.85, r: 0, c: COLORS.White, ...extra };
    items.push(it); selected = it.id; save(); render(true);
    return it;
  }

  const ACTIONS = {
    note: () => edit(add({ type: 'note', c: COLORS.Yellow, r: 3, text: 'Your note' }).id),
    text: () => edit(add({ type: 'text', text: 'Your text' }).id),
    shape: () => add({ type: 'shape', c: COLORS.Pink }),
    draw: () => setDrawing(!drawing),
    undo: () => { if (history.length) { items = JSON.parse(history.pop()); save(); render(); say('Undone'); } },
    reset: () => { remember(); items = clone(LAYOUTS[mode].items); selected = null; save(); render(); say('Canvas reset'); },
    edit: () => edit(selected),
    copy: () => { const { id, ...it } = clone(find(selected)); add({ ...it, x: it.x + 22, y: it.y + 22 }); },
    front: () => { remember(); const it = find(selected); items = [...items.filter((i) => i !== it), it]; save(); render(true); },
    del: () => { remember(); items = items.filter((i) => i.id !== selected); selected = null; save(); render(); say('Deleted. Undo brings it back.'); },
  };

  const button = (id, label, words) => `<button type="button" data-do="${id}" aria-label="${label}" title="${label}">${icon(id)}${words ? `<span>${words}</span>` : ''}</button>`;
  tools.innerHTML = button('note', 'Add a note', 'Note') + button('text', 'Add text', 'Text') + button('shape', 'Add a circle', 'Circle') + button('draw', 'Draw freehand', 'Draw') + '<i></i>' + button('undo', 'Undo') + button('reset', 'Reset canvas');
  context.innerHTML = Object.entries(COLORS).map(([n, c]) => `<button type="button" class="sw" data-color="${c}" style="--c:${c}" aria-label="${n}" title="${n}"></button>`).join('') + '<i></i>' + button('edit', 'Edit text') + button('copy', 'Duplicate') + button('front', 'Bring to front') + button('del', 'Delete');

  for (const bar of [tools, context]) {
    bar.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.color) { remember(); find(selected).c = b.dataset.color; place(find(selected)); save(); refresh(); return; }
      if (b.dataset.do !== 'draw' && drawing) setDrawing(false);
      ACTIONS[b.dataset.do]();
    });
  }

  let drag = null;
  stage.addEventListener('pointerdown', (e) => {
    if (e.button || drag || e.target.closest('.bar') || e.target.isContentEditable) return;
    if (drawing) {
      const S = stage.getBoundingClientRect();
      const live = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      live.setAttribute('style', `stroke:#ffcf33;stroke-width:${6 * view.s};stroke-linejoin:round`);
      wires.append(live);
      drag = { id: e.pointerId, kind: 'ink', S, live, pts: [[e.clientX - S.left, e.clientY - S.top]] };
      return;
    }
    const el = e.target.closest('.obj');
    if (!el) { select(null); return; }
    const it = find(el.dataset.id), kind = e.target.dataset.grip || 'move';
    const scrollable = e.pointerType === 'touch' && selected !== it.id;
    select(it.id);
    if (scrollable) return; // first tap picks the object, so a swipe still scrolls the page
    const R = el.getBoundingClientRect(), cx = R.left + R.width / 2, cy = R.top + R.height / 2;
    drag = { id: e.pointerId, kind, it, el, x: e.clientX, y: e.clientY, from: { ...it }, before: JSON.stringify(items), moved: false, cx, cy,
      dist: Math.hypot(e.clientX - cx, e.clientY - cy), angle: Math.atan2(e.clientY - cy, e.clientX - cx), w: el.offsetWidth, h: el.offsetHeight };
  });

  addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (drag.kind === 'ink') {
      drag.pts.push([e.clientX - drag.S.left, e.clientY - drag.S.top]);
      drag.live.setAttribute('d', `M${drag.pts.join('L')}`);
      return;
    }
    const { it, from, kind } = drag, dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 4) return;
    drag.moved = true;
    if (kind === 'move') {
      const L = LAYOUTS[mode], { s, ox, oy } = view, m = 40 / s;
      it.x = Math.max(-ox / s - drag.w / s + m, Math.min(from.x + dx / s, L.w + ox / s - m));
      it.y = Math.max(-oy / s - drag.h / s + m, Math.min(from.y + dy / s, L.h + oy / s));
    } else if (kind === 'size') {
      const f = Math.hypot(e.clientX - drag.cx, e.clientY - drag.cy) / drag.dist;
      it.k = Math.max(0.35, Math.min(from.k * f, 5));
      const g = (it.k / from.k - 1) / 2 / view.s;
      it.x = from.x - drag.w * g; it.y = from.y - drag.h * g;
    } else {
      const a = Math.atan2(e.clientY - drag.cy, e.clientX - drag.cx) - drag.angle;
      let r = Math.round(from.r + (a * 180) / Math.PI);
      if (Math.abs(r % 90) < 4) r -= r % 90;
      it.r = r;
    }
    place(it); drawWires(); drawContext();
  });

  function finish(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag; drag = null;
    if (d.kind !== 'ink') {
      if (d.moved) { history.push(d.before); save(); refresh(); }
      return;
    }
    d.live.remove();
    if (d.pts.length < 3) return;
    const { s, ox, oy } = view, P = d.pts.map(([x, y]) => [(x - ox) / s, (y - oy) / s]);
    const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), x = Math.min(...xs) - 4, y = Math.min(...ys) - 4;
    const path = `M${P.map((p) => `${(p[0] - x).toFixed(1)} ${(p[1] - y).toFixed(1)}`).join('L')}`;
    add({ type: 'ink', c: COLORS.Yellow, k: 1, x, y, w: Math.max(...xs) - x + 4, h: Math.max(...ys) - y + 4, d: path });
    select(null);
  }
  addEventListener('pointerup', finish);
  addEventListener('pointercancel', finish);

  layer.addEventListener('dblclick', (e) => { const el = e.target.closest('.obj'); if (el && !e.target.isContentEditable) edit(el.dataset.id); });
  layer.addEventListener('focusin', (e) => { if (e.target.matches('.obj:focus-visible')) select(e.target.dataset.id); });
  stage.addEventListener('keydown', (e) => {
    if (e.target.isContentEditable) return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); ACTIONS.undo(); return; }
    if (e.key === 'Escape') { setDrawing(false); select(null); return; }
    const el = e.target.closest('.obj');
    if (!el) return;
    const it = find(el.dataset.id), step = e.shiftKey ? 24 : 6;
    const move = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (move) { e.preventDefault(); if (!e.repeat) remember(); it.x += move[0]; it.y += move[1]; select(it.id); place(it); save(); refresh(); }
    else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); select(it.id); ACTIONS.del(); }
    else if (e.key === 'Enter') { e.preventDefault(); edit(it.id); }
  });

  let size = '';
  const watcher = new ResizeObserver(() => {
    const now = `${stage.clientWidth}x${stage.clientHeight}`;
    if (now === size || stage.querySelector('[contenteditable]')) return;
    size = now; measure(); render();
  });
  measure(); render();
  watcher.observe(stage);
  document.fonts?.ready.then(refresh);

  // Red Brick White Brick
  const board = $('bricks');
  board.innerHTML = Array.from({ length: 9 }, (_, i) => `<button type="button" aria-label="Brick ${i + 1}" aria-pressed="${i === 4}"></button>`).join('');
  board.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) for (const x of board.children) x.setAttribute('aria-pressed', x === b);
  });
}
