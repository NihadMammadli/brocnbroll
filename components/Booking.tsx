'use client';

import { useEffect } from 'react';

const WIDGET = 'https://online-booking-widget.lsk-prod.app/v1/widget.js';
type Client = { open(): void };
type Widget = { client(): Promise<Client | null> };

/**
 * Lightspeed's booking window, as the restaurant asked for it (22 December 2026). Their
 * script puts a "Book a table" bar in the bottom right corner, a frame from
 * mylightspeed.app; it opens their booking over the page. It loads when the page is
 * finished, so the doors open first. Every link to the booking opens that window too,
 * once it is there; until then, or if it never comes, the link opens the booking page.
 */
export function Booking({ merchant, url }: { merchant: string; url: string }) {
  useEffect(() => {
    if (!merchant) return;
    let timer = 0;
    const load = () => {
      timer = window.setTimeout(() => {
        if (document.querySelector('script[data-merchant-id]')) return;
        const s = document.createElement('script');
        s.src = WIDGET;
        s.async = true;
        s.dataset.merchantId = merchant;
        document.body.append(s);
      }, 2500);
    };
    if (document.readyState === 'complete') load();
    else addEventListener('load', load, { once: true });

    const book = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as HTMLElement).closest?.<HTMLAnchorElement>('a[href]');
      const widget = (window as unknown as { LSReservationWidget?: Widget }).LSReservationWidget;
      const frame = document.getElementById('ls-reservation-widget');
      if (!link || link.href !== url || !widget || frame?.style.opacity !== '1') return;
      e.preventDefault();
      /* the menu sheet on a phone would stand in front of it */
      document.querySelectorAll('dialog[open]').forEach((d) => (d as HTMLDialogElement).close());
      widget.client().then((c) => {
        c?.open();
        /* Opened this way, their script leaves the window narrow on a phone (below 450 px)
           and cuts off its top. The message its own bar sends makes it fill the screen,
           and closing it then works as it should. Tested 22 December 2026. */
        if (innerWidth < 450) setTimeout(() => postMessage({ type: 'open', payload: {} }, location.origin), 50);
      });
    };
    document.addEventListener('click', book);

    /* When it closes on a phone, their script leaves overflow: auto on <body>. That makes
       the body a scroll box of its own, and the scenes that stand still while the page
       moves (the wall, the beer) would scroll away. Their "hidden" while open is kept. */
    const body = document.body;
    const tidy = new MutationObserver(() => body.style.overflow === 'auto' && body.style.removeProperty('overflow'));
    tidy.observe(body, { attributes: true, attributeFilter: ['style'] });
    return () => {
      tidy.disconnect();
      window.clearTimeout(timer);
      removeEventListener('load', load);
      document.removeEventListener('click', book);
    };
  }, [merchant, url]);
  return null;
}
