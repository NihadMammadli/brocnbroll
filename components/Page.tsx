'use client';

import { useEffect } from 'react';

/**
 * Two things, both small. Things marked data-in ease into place the first time
 * they are reached. And a link to a place on this page goes straight there: the
 * page dips, jumps and returns, so nobody is dragged past everything in between.
 */
export function Page() {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.ready = 'true';
    const motion = root.classList.contains('motion');
    const items = [...document.querySelectorAll<HTMLElement>('[data-in]')];
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }),
      { rootMargin: '0px 0px -8% 0px' },
    );
    items.forEach((el) => io.observe(el));

    const go = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest?.<HTMLAnchorElement>('a[href*="#"]');
      if (!a || a.pathname !== location.pathname || !a.hash) return;
      const to = document.getElementById(a.hash.slice(1));
      if (!to) return;
      e.preventDefault();
      const land = () => {
        /* what is already on the screen when we land does not animate in */
        const y = to.offsetTop;
        items.forEach((el) => {
          const top = el.getBoundingClientRect().top + scrollY;
          if (top < y + innerHeight) el.classList.add('is-in', 'at-once');
        });
        if (a.hash === '#top') scrollTo(0, 0);
        else to.scrollIntoView();
        history.replaceState(null, '', a.hash);
        to.setAttribute('tabindex', '-1');
        to.focus({ preventScroll: true });
      };
      /* the bar with the menu's sections stays on screen, so there it may not dip */
      if (!motion || a.closest('.menubar')) return land();
      const main = document.getElementById('main')!;
      main.classList.add('is-leaving');
      window.setTimeout(() => {
        land();
        main.classList.remove('is-leaving');
      }, 170);
    };
    document.addEventListener('click', go);
    return () => {
      io.disconnect();
      document.removeEventListener('click', go);
    };
  }, []);
  return null;
}
