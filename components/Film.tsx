'use client';

import { useEffect, useRef } from 'react';

/**
 * A short silent film over the photograph of its last moment. It loads only when
 * it comes near, plays once, and rests. When the phone will not play it (low
 * power mode, reduced motion, no JavaScript) the photograph is simply there.
 */
export function Film({ src, children }: { src: string; children: React.ReactNode }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || !document.documentElement.classList.contains('motion')) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        /* phones get the smaller cut: beer.mp4 → beer-s.mp4 */
        v.src = innerWidth < 800 ? src.replace(/\.mp4$/, '-s.mp4') : src;
        /* shown from its first real picture, never before */
        v.ontimeupdate = () => {
          if (!v.currentTime) return;
          v.ontimeupdate = null;
          v.classList.add('is-on');
        };
        v.play().catch(() => {});
      },
      { threshold: 0.45 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src]);
  return (
    <div className="film">
      {children}
      <video ref={ref} muted playsInline preload="none" aria-hidden tabIndex={-1} />
    </div>
  );
}
