'use client';

import { useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const $$ = <T extends HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll<T>(s)];
const $ = <T extends HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);

/** How far the page scrolls for each pixel the wall of frames moves. Lower is faster. */
const PACE = 0.5;

/** The doors while they open. Whoever jumps somewhere else has come in already. */
let arriving: gsap.core.Timeline | null = null;

/** Everything on the screen, and everything above it, is at its end at once. */
function settle() {
  arriving?.progress(1);
  ScrollTrigger.update();
  const foot = scrollY + innerHeight;
  for (const st of ScrollTrigger.getAll()) {
    if (st.vars.scrub) st.getTween?.()?.progress(1);
    else if (st.start < foot) st.animation?.progress(1);
  }
}

/** Straight to a place on this page. A section may name a better spot to land: data-land. */
function land(target: HTMLElement) {
  const spot = $('[data-land]', target) ?? target;
  const margin = parseFloat(getComputedStyle(spot).scrollMarginTop) || 0;
  scrollTo({ top: target.id === 'top' ? 0 : spot.getBoundingClientRect().top + scrollY - margin, behavior: 'instant' });
  settle();
}

/**
 * Everything that moves is a thing in the house: doors turn on their hinges, frames
 * hang from a nail, beer rises, headings swing in like a sign.
 *
 * The page is finished without any of this. A script in <head> adds .motion to
 * <html> only when motion is welcome, and takes it away again after four
 * seconds if this file never arrives. Only .motion may hide or pin anything.
 */
export function Motion() {
  useEffect(() => {
    document.documentElement.dataset.ready = 'true';
  }, []);

  /* A link to a place on this page goes straight there. The page dips, jumps and
     returns, so nobody is dragged through every scene in between, and what is on
     the screen on arrival has already finished moving. */
  useEffect(() => {
    let timer = 0;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as HTMLElement).closest?.<HTMLAnchorElement>('a[href*="#"]');
      if (!link || link.pathname !== location.pathname || !link.hash) return;
      const target = document.getElementById(link.hash.slice(1));
      if (!target) return;
      e.preventDefault();
      const main = document.getElementById('main')!;
      const arrive = () => {
        land(target);
        main.classList.remove('is-leaving');
        history.replaceState(null, '', link.hash);
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      };
      window.clearTimeout(timer);
      if (!document.documentElement.classList.contains('motion')) return arrive();
      main.classList.add('is-leaving');
      timer = window.setTimeout(arrive, 140);
    };
    document.addEventListener('click', onClick);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('click', onClick);
    };
  }, []);

  useGSAP(() => {
    if (!document.documentElement.classList.contains('motion')) return;
    const mm = gsap.matchMedia();
    const offs: (() => void)[] = [];

    /* ------------------------------------------------- the doors open */
    /* Once, by themselves, from closed to gone. Nothing holds them half way: a scroll, a
       tap or a key only makes them start sooner. */
    const doors = $('[data-doors]');
    const root = document.documentElement;
    if (doors && root.classList.contains('arrive')) {
      const hello = $$('[data-hello]');
      const tl = (arriving = gsap
        .timeline({
          paused: true,
          onComplete: () => {
            arriving = null;
            root.classList.remove('arrive', 'opening');
            gsap.set(hello, { clearProps: 'all' });
          },
        })
        .to('.doors__line', { autoAlpha: 0, y: -14, duration: 0.25, ease: 'power1.in' }, 0)
        .to(doors, { '--open': 100, duration: 1.25, ease: 'power2.inOut' }, 0)
        .to($$('.leaf__shade', doors), { opacity: 1, duration: 0.8 }, 0.1)
        .to('[data-dusk]', { opacity: 0, duration: 0.9 }, 0.15)
        .to('[data-glow]', { opacity: 0, duration: 0.35 }, 0.2)
        .fromTo('.doors__pic', { scale: 1 }, { scale: 1.06, duration: 1.7, ease: 'power1.inOut' }, 0.2)
        .to('[data-scene]', { z: 1150, duration: 1, ease: 'power2.in' }, 0.5)
        .to('[data-scene]', { autoAlpha: 0, duration: 0.12 }, 1.4)
        .fromTo(hello, { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.08, ease: 'power2.out' }, 1.3));
      const signals = ['wheel', 'touchmove', 'pointerdown', 'keydown'] as const;
      const open = () => {
        signals.forEach((s) => removeEventListener(s, open));
        window.clearTimeout(timer);
        if (!tl.paused() || arriving !== tl) return;
        root.classList.add('opening');
        tl.play();
      };
      let timer = 0;
      if (scrollY > 40) tl.progress(1);
      else {
        signals.forEach((s) => addEventListener(s, open, { passive: true }));
        /* long enough to read the name, and not before the roses and the room are there */
        const seen = $$<HTMLImageElement>('.leaf__roses, .doors__pic img', doors).map((i) => i.decode().catch(() => {}));
        const patience = new Promise((r) => setTimeout(r, 2600));
        Promise.race([Promise.all(seen), patience]).then(() => (timer = window.setTimeout(open, Math.max(350, 1750 - performance.now()))));
      }
      offs.push(() => (signals.forEach((s) => removeEventListener(s, open)), window.clearTimeout(timer)));
    }

    /* ------------------------------------------- things that hang, swing */
    const house = $('[data-house]');
    const track = $('[data-track]');
    if (house && track) {
      const hung = $$('[data-swing]', track).map((el, i) => ({ el: el.firstElementChild as HTMLElement, a: 0, v: 0, k: 0.011 + (i % 4) * 0.002 }));
      let x = 0;
      let before = 0;
      let seen = false;
      const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting));
      io.observe(house);
      /* the wallpaper is the heaviest picture: it loads a screen before it is needed */
      const near = new IntersectionObserver((seen) => seen.forEach((e) => e.isIntersecting && (((e.target as HTMLElement).dataset.near = ''), near.unobserve(e.target))), { rootMargin: '100% 0px' });
      [house, ...$$('[data-write]')].forEach((el) => near.observe(el));
      offs.push(() => near.disconnect());
      const swing = () => {
        if (!seen) return;
        const at = x || -track.scrollLeft;
        const push = gsap.utils.clamp(-70, 70, at - before);
        before = at;
        for (const h of hung) {
          h.v += -h.a * h.k - push * 0.0052;
          h.v *= 0.968;
          h.a += h.v;
          h.el.style.transform = `rotate(${h.a.toFixed(3)}deg)`;
        }
      };
      gsap.ticker.add(swing);
      const nudge = (e: PointerEvent) => {
        const h = hung.find((n) => n.el.parentElement === (e.target as HTMLElement).closest('[data-swing]'));
        if (h && Math.abs(h.a) < 1.5) h.v += Math.sign(e.movementX || 1) * 0.32;
      };
      track.addEventListener('pointerover', nudge);
      offs.push(() => (gsap.ticker.remove(swing), io.disconnect(), track.removeEventListener('pointerover', nudge)));

      mm.add('(min-width: 1px)', () => {
        const far = () => Math.max(0, track.scrollWidth - innerWidth);
        const stage = house.firstElementChild as HTMLElement;
        const setH = () => (house.style.height = `${stage.offsetHeight + far() * PACE}px`);
        setH();
        ScrollTrigger.addEventListener('refreshInit', setH);
        const st = gsap.to(track, {
          x: () => -far(),
          ease: 'none',
          scrollTrigger: { trigger: house, start: 'top top', end: () => `+=${far() * PACE}`, scrub: 0.3, invalidateOnRefresh: true },
          onUpdate: () => {
            x = Number(gsap.getProperty(track, 'x')) || -0.001;
            $('[data-paper]')!.style.backgroundPositionX = `${x * 0.55}px`;
          },
        });
        /* a keyboard user tabbing along the wall brings the wall along */
        const focus = (e: FocusEvent) => {
          const el = (e.target as HTMLElement).closest<HTMLElement>('.frame, .plaque');
          if (el) scrollTo(0, house.offsetTop + PACE * Math.min(far(), Math.max(0, el.offsetLeft - innerWidth * 0.3)));
        };
        track.addEventListener('focusin', focus);
        return () => {
          ScrollTrigger.removeEventListener('refreshInit', setH);
          track.removeEventListener('focusin', focus);
          house.style.height = '';
          st.scrollTrigger?.kill();
          x = 0;
        };
      });
    }

    /* --------------------------------------------------- pouring the beer */
    const beer = $('[data-beer]');
    const wet = $('[data-wet]');
    if (beer && wet) {
      const pour = { level: 0 };
      const glass = $('[data-pour]')!;
      const rest = () => glass.offsetHeight - (glass.firstElementChild as HTMLElement).offsetHeight;
      gsap.to(pour, {
        level: 1,
        ease: 'none',
        onUpdate: () => {
          beer.dataset.level = pour.level.toFixed(4);
          wet.style.setProperty('--dry', `${Math.max(0, 100 * (1 - pour.level * 1.16) + 9.5).toFixed(2)}%`);
        },
        scrollTrigger: { trigger: glass, start: 'top 70%', end: () => `top+=${rest()} top`, scrub: 0.3 },
      });
    }
    const card = $('[data-card]');
    if (card) {
      gsap
        .timeline({ scrollTrigger: { trigger: card, start: 'top 72%', once: true } })
        .from($$('.cardframe__corner', card), { scale: 0, duration: 1.1, ease: 'power3.out', stagger: 0.06 })
        .from($$('.cardframe__star', card), { scale: 0, rotate: -180, duration: 0.9, ease: 'power3.out' }, 0.3)
        .from($$('.barcard__list li', card), { rotate: -10, y: 30, autoAlpha: 0, transformOrigin: '50% -60px', duration: 0.6, ease: 'back.out(1.4)', stagger: 0.03 }, 0.1);
    }

    /* ---------------------------------------------- and the doors close */
    /* the same way: reaching them starts it, and it runs to its end */
    const close = $('[data-close]');
    if (close) {
      gsap
        .timeline({ scrollTrigger: { trigger: close, start: 'top 45%', once: true } })
        .fromTo(close, { '--open': 96 }, { '--open': 0, duration: 1.2, ease: 'power2.inOut' }, 0)
        .fromTo($$('.leaf__shade', close), { opacity: 1 }, { opacity: 0, duration: 0.9 }, 0.2)
        .fromTo('[data-close-dusk]', { opacity: 0 }, { opacity: 1, duration: 0.9 }, 0.1)
        .fromTo('[data-close-words]', { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 1);
    }

    /* an answer that opens moves everything under it */
    const asked = $('[data-faq]');
    if (asked) {
      let wait = 0;
      const moved = () => (window.clearTimeout(wait), (wait = window.setTimeout(() => ScrollTrigger.refresh(), 350)));
      asked.addEventListener('toggle', moved, true);
      offs.push(() => (window.clearTimeout(wait), asked.removeEventListener('toggle', moved, true)));
    }

    /* ------------------------------------- headings swing in like a sign */
    document.fonts.ready.then(() => {
      $$('.burgers .display, .classics .display, .visit .display, .barcard .display, .wine .display, .faq .display, .write .display').forEach((el) => {
        const split = SplitText.create(el, { type: 'lines' });
        gsap.from(split.lines, { rotate: -5, yPercent: 50, autoAlpha: 0, transformOrigin: '0% 0%', duration: 0.7, ease: 'back.out(1.3)', stagger: 0.07, scrollTrigger: { trigger: el, start: 'top 84%', once: true } });
      });
      ScrollTrigger.refresh();
      /* arriving from another page at a place on this one: the scenes have only now
         got their height, so the browser's own jump missed it */
      const came = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
      const target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
      if (target && target.id !== 'top' && came?.type !== 'back_forward') land(target);
    });

    return () => {
      offs.forEach((f) => f());
      mm.revert();
    };
  });

  return null;
}
