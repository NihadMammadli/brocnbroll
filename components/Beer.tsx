'use client';

import { useEffect, useRef } from 'react';

/**
 * The screen pours itself a beer. `data-level` on the canvas (0 to 1, set by the
 * scroll) is how full it is; the surface and the foam move by themselves.
 */
export function Beer() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    const cx = cv?.getContext('2d');
    if (!cv || !cx || !document.documentElement.classList.contains('motion')) return;
    let W = 0, H = 0, raf = 0, seen = false, prev = 0, slosh = 0;
    let foam: { x: number; r: number; o: number; s: number }[] = [];
    const bubbles = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 3.2, v: 0.0011 + Math.random() * 0.0026, p: Math.random() * 6 }));
    const size = () => {
      const d = Math.min(devicePixelRatio || 1, 1.5);
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = W * d;
      cv.height = H * d;
      cx.setTransform(d, 0, 0, d, 0, 0);
      const n = Math.ceil(W / 17);
      foam = Array.from({ length: n * 3 }, (_, i) => ({ x: (i % n) * 17 + Math.random() * 12, r: 13 + Math.random() * 21, o: Math.floor(i / n) * 13 + Math.random() * 9, s: Math.random() * 6 }));
    };
    const draw = (ms: number) => {
      raf = 0;
      if (!seen) return;
      const level = Number(cv.dataset.level ?? 0);
      slosh += (Math.min(1, Math.abs(level - prev) * 60) - slosh) * 0.06;
      prev = level;
      const t = ms / 1000;
      const top = H * (1 - level * 1.16) + 70;
      const surf = (x: number) => top + Math.sin(x * 0.006 + t * 1.5) * (7 + slosh * 20) + Math.sin(x * 0.013 - t * 2.1) * (4 + slosh * 10);
      cx.clearRect(0, 0, W, H);
      if (level > 0.002) {
        const g = cx.createLinearGradient(0, top, 0, H);
        g.addColorStop(0, '#eab64a');
        g.addColorStop(0.45, '#d89c33');
        g.addColorStop(1, '#dca43a');
        cx.fillStyle = g;
        cx.beginPath();
        cx.moveTo(0, H);
        for (let x = 0; x <= W + 12; x += 12) cx.lineTo(x, surf(x));
        cx.lineTo(W, H);
        cx.fill();
        cx.fillStyle = 'rgba(255,244,214,.6)';
        for (const b of bubbles) {
          b.y -= b.v * (1 + slosh * 2);
          if (b.y < 0) b.y = 1;
          const y = top + 40 + b.y * (H - top);
          if (y < H) {
            cx.beginPath();
            cx.arc(b.x * W + Math.sin(t * 2 + b.p) * 5, y, b.r, 0, 7);
            cx.fill();
          }
        }
        for (const pass of [0, 1]) {
          cx.fillStyle = pass ? '#fff6e6' : '#f1dcb6';
          for (const f of foam) {
            cx.beginPath();
            cx.arc(f.x, surf(f.x) - 6 - f.o + (pass ? -5 : 0) + Math.sin(t * 1.3 + f.s) * 1.6, f.r * (pass ? 0.94 : 1), 0, 7);
            cx.fill();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(cv);
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen && !raf) raf = requestAnimationFrame(draw);
    });
    io.observe(cv);
    return () => {
      ro.disconnect();
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);
  return <canvas ref={ref} className="pour__beer" data-beer aria-hidden />;
}
