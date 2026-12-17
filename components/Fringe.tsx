'use client';

import { useEffect, useRef } from 'react';

/**
 * The fringe of their lampshades, hanging over the edge of a section. Every
 * thread is a small pendulum: scrolling swings them, a passing cursor parts them.
 */
export function Fringe() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    const cx = cv?.getContext('2d');
    if (!cv || !cx) return;
    const still = !document.documentElement.classList.contains('motion');
    type Thread = { x: number; a: number; v: number; l: number; t: number };
    let th: Thread[] = [];
    let W = 0, H = 0, T = 0, raf = 0, seen = false, last = window.scrollY, kick = 0;
    const mouse = { x: -999, y: -999, vx: 0 };
    const build = () => {
      const d = Math.min(devicePixelRatio || 1, 2);
      W = cv.clientWidth;
      H = cv.clientHeight;
      T = H - 92; /* the solid band the header covers once the wall is pinned */
      cv.width = W * d;
      cv.height = H * d;
      cx.setTransform(d, 0, 0, d, 0, 0);
      const gap = W < 700 ? 5 : 6;
      th = Array.from({ length: Math.ceil(W / gap) + 1 }, (_, i) => ({ x: i * gap, a: 0, v: 0, l: (H - T - 26) * (0.84 + 0.16 * Math.abs(Math.sin(i * 12.9898))), t: Math.abs(Math.sin(i * 78.233)) }));
    };
    const paint = () => {
      cx.clearRect(0, 0, W, H);
      cx.lineCap = 'round';
      for (const s of th) {
        const ex = s.x + Math.sin(s.a) * s.l, ey = T + 14 + Math.cos(s.a) * s.l;
        cx.strokeStyle = s.t > 0.66 ? '#f3cf7a' : s.t > 0.33 ? '#dca43a' : '#b67f22';
        cx.lineWidth = 2.6;
        cx.beginPath();
        cx.moveTo(s.x, T + 12);
        cx.quadraticCurveTo(s.x + Math.sin(s.a * 0.35) * s.l * 0.5, T + 14 + s.l * 0.5, ex, ey);
        cx.stroke();
      }
      /* the braid they hang from */
      cx.fillStyle = '#4b1213';
      cx.fillRect(0, 0, W, T + 15);
      cx.lineWidth = 2.2;
      for (const [o, c] of [[0, '#a3243b'], [Math.PI, '#dca43a']] as const) {
        cx.strokeStyle = c;
        cx.beginPath();
        for (let x = 0; x <= W; x += 3) cx.lineTo(x, T + 7.5 + Math.sin(x * 0.22 + o) * 4);
        cx.stroke();
      }
    };
    const frame = () => {
      raf = 0;
      if (!seen) return;
      const y = window.scrollY;
      kick += ((y - last) * 0.0016 - kick) * 0.3;
      last = y;
      for (let i = 0; i < th.length; i++) {
        const s = th[i];
        const near = Math.abs(s.x - mouse.x) < 46 && mouse.y < H + 10 ? (1 - Math.abs(s.x - mouse.x) / 46) * mouse.vx * 0.006 : 0;
        const wave = Math.sin(i * 0.11 + performance.now() * 0.0011) * 0.0007;
        s.v += -s.a * 0.021 + kick * (0.5 + 0.5 * Math.sin(i * 0.35)) * 0.5 + near + wave;
        s.v *= 0.955;
        s.a = Math.max(-1.1, Math.min(1.1, s.a + s.v));
      }
      mouse.vx *= 0.8;
      paint();
      raf = requestAnimationFrame(frame);
    };
    const move = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      mouse.vx = e.movementX;
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    build();
    paint();
    const ro = new ResizeObserver(() => (build(), paint()));
    ro.observe(cv);
    if (still) return () => ro.disconnect();
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      last = window.scrollY;
      if (seen && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(cv);
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      ro.disconnect();
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
    };
  }, []);
  return <canvas ref={ref} className="fringe" aria-hidden />;
}
