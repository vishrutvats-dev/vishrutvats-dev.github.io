'use client';

import { useEffect, useRef } from 'react';

interface Dot { x: number; y: number; vx: number; vy: number; home?: { x: number; y: number }; phase: number }

const rnd = (n: number) => (Math.random() - 0.5) * n;

/** Dots that settle along a "VV" monogram, plus a few that drift freely. */
function createDots(W: number, H: number, settled: boolean): Dot[] {
  const h = Math.min(H * 0.62, W * 0.46), w = h * 1.9;
  const x0 = (W - w) / 2, y0 = (H - h) / 2;
  const perLeg = W < 700 ? 30 : 46;
  const letters = [0, 0.22, 0.56, 0.78].flatMap((offset, leg) =>
    Array.from({ length: perLeg }, (_, i): Dot => {
      const t = i / (perLeg - 1);
      const home = { x: x0 + (offset + t * 0.22) * w + rnd(h * 0.11), y: y0 + (leg % 2 ? 1 - t : t) * h + rnd(h * 0.06) };
      const start = settled ? home : { x: Math.random() * W, y: Math.random() * H };
      return { ...start, vx: 0, vy: 0, home, phase: Math.random() * 7 };
    }),
  );
  const drifting = Array.from({ length: Math.ceil((W * H) / 16000) }, (): Dot => ({
    x: Math.random() * W, y: Math.random() * H, vx: rnd(0.3), vy: rnd(0.3), phase: 0,
  }));
  return [...letters, ...drifting];
}

function step(dots: Dot[], W: number, H: number, time: number, mouse: { x: number; y: number }) {
  for (const o of dots) {
    if (!o.home) {
      o.x = (o.x + o.vx + W) % W;
      o.y = (o.y + o.vy + H) % H;
      continue;
    }
    o.vx += (o.home.x + Math.sin(time / 1400 + o.phase) * 7 - o.x) * 0.0022;
    o.vy += (o.home.y + Math.cos(time / 1700 + o.phase) * 7 - o.y) * 0.0022;
    const dx = o.x - mouse.x, dy = o.y - mouse.y, gap = Math.hypot(dx, dy);
    if (gap > 0 && gap < 120) {
      o.vx += (dx / gap) * (120 - gap) * 0.006;
      o.vy += (dy / gap) * (120 - gap) * 0.006;
    }
    o.vx *= 0.93; o.vy *= 0.93;
    o.x += o.vx; o.y += o.vy;
  }
}

function paint(g: CanvasRenderingContext2D, dots: Dot[], W: number, H: number) {
  g.clearRect(0, 0, W, H);
  const reach = Math.min(W, H) * 0.075 + 8;
  const net = dots.filter((o) => o.home);
  g.lineWidth = 1;
  net.forEach((a, i) => {
    for (const b of net.slice(i + 1)) {
      const gap = Math.hypot(a.x - b.x, a.y - b.y);
      if (gap >= reach) continue;
      g.strokeStyle = `rgba(111,149,255,${(1 - gap / reach) * 0.55})`;
      g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
    }
  });
  for (const o of dots) {
    g.fillStyle = o.home ? 'rgba(47,224,194,.7)' : 'rgba(238,241,246,.35)';
    g.beginPath(); g.arc(o.x, o.y, o.home ? 1.7 : 1, 0, 7); g.fill();
  }
}

export function ParticleNetwork() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current, hero = canvas?.parentElement, g = canvas?.getContext('2d');
    if (!canvas || !hero || !g) return;

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mouse = { x: -999, y: -999 };
    let W = 0, H = 0, dots: Dot[] = [], frame = 0, visible = true;

    const loop = (time: number) => {
      frame = 0;
      if (!still) step(dots, W, H, time, mouse);
      paint(g, dots, W, H);
      if (visible && !still) frame = requestAnimationFrame(loop);
    };
    const start = () => { if (!frame) frame = requestAnimationFrame(loop); };

    const resize = new ResizeObserver(() => {
      if (canvas.clientWidth === W && canvas.clientHeight === H) return;
      const ratio = Math.min(devicePixelRatio || 1, 2);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = W * ratio; canvas.height = H * ratio;
      g.setTransform(ratio, 0, 0, ratio, 0, 0);
      dots = createDots(W, H, still);
      start();
    });
    // Stop animating once the hero has scrolled away
    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) start(); });

    const move = (e: PointerEvent) => { mouse.x = e.clientX; mouse.y = e.clientY - hero.getBoundingClientRect().top; };
    const leave = () => { mouse.x = mouse.y = -999; };
    hero.addEventListener('pointermove', move);
    hero.addEventListener('pointerleave', leave);
    resize.observe(canvas);
    seen.observe(hero);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', leave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" />;
}
