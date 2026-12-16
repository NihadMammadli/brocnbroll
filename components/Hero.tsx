'use client';

import { useEffect, useRef } from 'react';

/**
 * Arriving. The doors are a film, rendered once and played once: about three
 * seconds, then the dining room is simply a photograph again. Nothing is pinned
 * to the scroll and nothing runs afterwards, so an old phone has no trouble.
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
    const inside = () => {
      root.classList.add('doors-past');
      try {
        sessionStorage.setItem('arrived', '1');
      } catch {}
    };
    const gone = () => {
      inside();
      window.setTimeout(() => root.classList.remove('arrive', 'doors-past', 'doors-open'), 1300);
    };
    /* the film has this long to start; after that the room fades in without it */
    const late = window.setTimeout(gone, 3200);
    v.onplaying = () => {
      window.clearTimeout(late);
      root.classList.add('doors-open');
    };
    v.ontimeupdate = () => v.currentTime > 2.2 && root.classList.add('doors-past');
    v.onended = gone;
    const start = window.setTimeout(() => {
      v.src = innerWidth / innerHeight < 0.9 ? tall : wide;
      v.play().catch(() => {
        window.clearTimeout(late);
        gone();
      });
    }, 500);
    return () => {
      window.clearTimeout(late);
      window.clearTimeout(start);
    };
  }, [tall, wide]);
  return <video ref={ref} className="hero__film" muted playsInline preload="none" aria-hidden tabIndex={-1} />;
}
