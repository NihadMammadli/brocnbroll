'use client';

import { useEffect, useRef } from 'react';

/**
 * Arriving. The doors are a film, rendered once and played once: about two and a
 * half seconds, then the dining room is simply a photograph. It opens by itself,
 * so nobody has to scroll through it, and the words are there when it ends.
 *
 * `arrive` is set on <html> by the script in the head, before the first paint,
 * and only on a first visit with motion welcome. Without it the room is there
 * from the start. The stylesheet does the rest.
 */
export function Hero({ tall, wide }: { tall: string; wide: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains('arrive')) return;
    const v = ref.current!;
    let over = false;
    const gone = () => {
      if (over) return;
      over = true;
      root.classList.add('doors-past');
      try {
        sessionStorage.setItem('arrived', '1');
      } catch {}
      window.setTimeout(() => root.classList.remove('arrive', 'doors-past', 'doors-open'), 1300);
    };
    /* the film has this long to start; after that the room fades in without it */
    let late = window.setTimeout(() => gone(), 3200);
    v.onplaying = () => {
      window.clearTimeout(late);
      /* and this long to finish: a film that stalls may not keep anybody outside */
      late = window.setTimeout(() => gone(), 3600);
    };
    /* shown from its first real picture, never before */
    const first = () => v.currentTime > 0 && root.classList.add('doors-open');
    v.ontimeupdate = () => {
      first();
      if (v.currentTime > 2.1) root.classList.add('doors-past');
    };
    v.onended = gone;
    const start = window.setTimeout(() => {
      v.src = innerWidth / innerHeight < 0.9 ? tall : wide;
      v.play().catch(() => {
        window.clearTimeout(late);
        gone();
      });
    }, 400);
    /* whoever scrolls or presses a link has arrived already */
    const skip = () => {
      if (!root.classList.contains('arrive') || root.classList.contains('doors-past')) return;
      window.clearTimeout(late);
      window.clearTimeout(start);
      v.onended = v.ontimeupdate = v.onplaying = null;
      gone();
    };
    addEventListener('wheel', skip, { passive: true, once: true });
    addEventListener('touchmove', skip, { passive: true, once: true });
    addEventListener('keydown', skip, { once: true });
    return () => {
      window.clearTimeout(late);
      window.clearTimeout(start);
      removeEventListener('wheel', skip);
      removeEventListener('touchmove', skip);
      removeEventListener('keydown', skip);
    };
  }, [tall, wide]);
  return <video ref={ref} className="hero__film" muted playsInline preload="none" aria-hidden tabIndex={-1} />;
}
