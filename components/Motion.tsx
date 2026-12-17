'use client';

import { useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, SplitText, useGSAP);

const $$ = <T extends HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll<T>(s)];
const $ = <T extends HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);

/**
 * Everything that moves is a thing in the house: doors turn on their hinges,
 * frames hang from a nail, buns roll, beer rises.
 *
 * The page is finished without any of this. A script in <head> adds .motion to
 * <html> only when motion is welcome, and takes it away again after four
 * seconds if this file never arrives. Only .motion may hide or pin anything.
 */
export function Motion() {
  useEffect(() => {
    document.documentElement.dataset.ready = 'true';
  }, []);

  /* Links to a place on this page glide there in a fixed time. The browser's own
     smooth scrolling would crawl through every pinned scene on the way. */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as HTMLElement).closest?.<HTMLAnchorElement>('a[href*="#"]');
      if (!link || link.pathname !== location.pathname || !link.hash) return;
      const target = $(link.hash);
      if (!target) return;
      e.preventDefault();
      const still = !document.documentElement.classList.contains('motion');
      const y = () => (link.hash === '#top' ? 0 : target.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(target).scrollMarginTop) || 0));
      const done = () => {
        off();
        if (Math.abs(scrollY - y()) > 2) scrollTo(0, y());
        history.replaceState(null, '', link.hash);
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      };
      const tween = gsap.to(window, { duration: still ? 0 : 1.2, delay: still ? 0 : 0.05, ease: 'power2.inOut', scrollTo: { y: y(), autoKill: false }, onComplete: done });
      const stop = () => (tween.kill(), off());
      const off = () => ['wheel', 'touchstart'].forEach((n) => removeEventListener(n, stop));
      ['wheel', 'touchstart'].forEach((n) => addEventListener(n, stop, { passive: true }));
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  useGSAP(() => {
    if (!document.documentElement.classList.contains('motion')) return;
    const mm = gsap.matchMedia();
    const offs: (() => void)[] = [];

    /* ------------------------------------------------- the doors open */
    const doors = $('[data-doors]');
    const gl = $('[data-room-gl]');
    if (doors && gl) {
      const room = { push: 0.0, light: 0.16 };
      const tell = () => {
        gl.dataset.push = room.push.toFixed(4);
        gl.dataset.light = room.light.toFixed(4);
      };
      tell();
      gsap
        .timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: doors, start: 'top top', end: 'bottom bottom', scrub: 0.7 } })
        .to('[data-doors] [data-sign]', { autoAlpha: 0, y: -26, duration: 0.1, ease: 'power1.in' }, 0.02)
        .to(doors, { '--open': 100, duration: 0.5, ease: 'power1.inOut' }, 0.02)
        .to('[data-doors] .leaf__shade', { opacity: 1, duration: 0.4 }, 0.06)
        .to(room, { light: 1, duration: 0.42, onUpdate: tell }, 0.04)
        .to('[data-glow]', { opacity: 0, duration: 0.14 }, 0.16)
        .to('[data-scene]', { z: 1150, duration: 0.5, ease: 'power2.in' }, 0.2)
        .to('[data-scene]', { autoAlpha: 0, duration: 0.02 }, 0.7)
        .to(room, { push: innerWidth < innerHeight ? 0.2 : 0.3, duration: 0.86, ease: 'power1.inOut', onUpdate: tell }, 0.14)
        .fromTo('[data-hello]', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.14 }, 0.6)
        .fromTo('[data-hello] > *', { y: 90 }, { y: 0, duration: 0.24, stagger: 0.04, ease: 'power3.out' }, 0.6);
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
        const setH = () => (house.style.height = `${innerHeight + far()}px`);
        setH();
        ScrollTrigger.addEventListener('refreshInit', setH);
        const st = gsap.to(track, {
          x: () => -far(),
          ease: 'none',
          scrollTrigger: { trigger: house, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true },
          onUpdate: () => {
            x = Number(gsap.getProperty(track, 'x')) || -0.001;
            $('[data-paper]')!.style.backgroundPositionX = `${x * 0.55}px`;
          },
        });
        /* a keyboard user tabbing along the wall brings the wall along */
        const focus = (e: FocusEvent) => {
          const el = (e.target as HTMLElement).closest<HTMLElement>('.frame, .plaque');
          if (el) scrollTo(0, house.offsetTop + Math.min(far(), Math.max(0, el.offsetLeft - innerWidth * 0.3)));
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

    /* -------------------------------------------------- the buns roll by */
    const roll = $('[data-roll]');
    const buns = $$('[data-bun]');
    if (roll && buns.length) {
      const n = buns.length;
      const parts = buns.map((b) => ({ pic: $('[data-bun-pic]', b)!, name: $('.bun__name', b)!, text: $('.bun__text', b)! }));
      const wheel = { at: -0.9 };
      const turn = () => {
        const w = innerWidth;
        const R = Math.max(w * 0.95, 760);
        const step = Math.min(34, (w < 760 ? 30 : 27));
        parts.forEach((p, i) => {
          const d = i - wheel.at;
          const a = (d * step * Math.PI) / 180;
          const off = Math.abs(d);
          const on = off < 2.6;
          p.pic.style.visibility = on ? 'visible' : 'hidden';
          if (on) {
            p.pic.style.transform = `translate3d(${(R * Math.sin(a)).toFixed(1)}px, ${(R * (1 - Math.cos(a))).toFixed(1)}px, 0) rotate(${(d * step * 2.1).toFixed(2)}deg) scale(${(1 - Math.min(off, 1.6) * 0.24).toFixed(3)})`;
            p.pic.style.zIndex = String(10 - Math.round(off * 3));
          }
          const show = gsap.utils.clamp(0, 1, 1.45 - off * 2.6);
          p.name.style.opacity = p.text.style.opacity = String(show);
          p.name.style.visibility = p.text.style.visibility = show > 0 ? 'visible' : 'hidden';
          p.name.style.transform = `translate3d(${(d * w * -0.32).toFixed(1)}px, 0, 0)`;
          buns[i].dataset.on = off < 0.5 ? 'yes' : 'no';
          p.text.style.transform = `translate3d(${(d * 70).toFixed(1)}px, 0, 0)`;
        });
      };
      turn();
      const st = ScrollTrigger.create({ trigger: roll, start: 'top top', end: () => `+=${innerHeight * 0.34 * n}` });
      gsap.fromTo(wheel, { at: -0.9 }, { at: 0, ease: 'power2.out', onUpdate: turn, scrollTrigger: { trigger: roll, start: 'top 70%', end: 'top top', scrub: 0.6 }, immediateRender: false });
      gsap.fromTo(wheel, { at: 0 }, { at: n - 1, ease: 'none', onUpdate: turn, immediateRender: false, scrollTrigger: { trigger: roll, start: 'top top', end: () => `+=${innerHeight * 0.34 * n}`, scrub: 0.6, snap: { snapTo: 1 / (n - 1), inertia: false, directional: false, duration: { min: 0.15, max: 0.4 }, delay: 0.12, ease: 'power1.inOut' } } });
      const go = (e: Event) => {
        const by = Number((e.currentTarget as HTMLElement).dataset.rollStep);
        const to = gsap.utils.clamp(0, n - 1, Math.round(wheel.at) + by);
        gsap.to(window, { duration: 0.7, ease: 'power2.inOut', scrollTo: { y: st.start + ((st.end - st.start) * to) / (n - 1), autoKill: false } });
      };
      const steps = $$('[data-roll-step]');
      steps.forEach((b) => b.addEventListener('click', go));
      addEventListener('resize', turn);
      offs.push(() => (steps.forEach((b) => b.removeEventListener('click', go)), removeEventListener('resize', turn)));
    }

    /* ------------------------------------------------ plates and shells */
    $$('[data-plate]').forEach((p, i) => {
      gsap.fromTo($('.plate__pic', p), { rotate: i % 2 ? 16 : -16, yPercent: 14 }, { rotate: i % 2 ? -5 : 5, yPercent: -8, ease: 'none', scrollTrigger: { trigger: p, start: 'top bottom', end: 'bottom top', scrub: 0.7 } });
    });
    $$('[data-mussel]').forEach((m, i) => {
      gsap.fromTo(m, { '--open': 0 }, { '--open': 1, duration: 1.1, ease: 'back.out(1.5)', delay: (i % 5) * 0.09, scrollTrigger: { trigger: m, start: 'top 78%', toggleActions: 'play none none reverse' } });
    });

    /* --------------------------------------------------- pouring the beer */
    const beer = $('[data-beer]');
    const wet = $('[data-wet]');
    if (beer && wet) {
      const pour = { level: 0 };
      gsap.to(pour, {
        level: 1,
        ease: 'none',
        onUpdate: () => {
          beer.dataset.level = pour.level.toFixed(4);
          wet.style.setProperty('--dry', `${Math.max(0, 100 * (1 - pour.level * 1.16) + 9.5).toFixed(2)}%`);
        },
        scrollTrigger: { trigger: '[data-pour]', start: 'top 30%', end: 'bottom bottom', scrub: 0.8 },
      });
    }
    const card = $('[data-card]');
    if (card) {
      gsap
        .timeline({ scrollTrigger: { trigger: card, start: 'top 72%', once: true } })
        .from($$('.cardframe__corner', card), { scale: 0, duration: 1.1, ease: 'power3.out', stagger: 0.06 })
        .from($$('.cardframe__star', card), { scale: 0, rotate: -180, duration: 0.9, ease: 'power3.out' }, 0.3)
        .from($$('.barcard__list li', card), { rotate: -14, y: 40, autoAlpha: 0, transformOrigin: '50% -60px', duration: 0.9, ease: 'back.out(1.6)', stagger: 0.05 }, 0.25);
    }

    /* ---------------------------------------------- and the doors close */
    const close = $('[data-close]');
    if (close) {
      gsap
        .timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: close, start: 'top top', end: 'bottom bottom', scrub: 0.7 } })
        .fromTo(close, { '--open': 96 }, { '--open': 0, duration: 0.62, ease: 'power1.inOut' }, 0.04)
        .fromTo($$('.leaf__shade', close), { opacity: 1 }, { opacity: 0, duration: 0.5 }, 0.12)
        .fromTo($('.close__room', close), { filter: 'brightness(1)', scale: 1.18 }, { filter: 'brightness(.35)', scale: 1, duration: 0.66 }, 0)
        .fromTo('[data-close-words]', { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.2, ease: 'power2.out' }, 0.66)
        .to({}, { duration: 0.14 });
    }

    /* ------------------------------------- headings swing in like a sign */
    document.fonts.ready.then(() => {
      $$('.classics .display, .visit .display, .barcard .display').forEach((el) => {
        const split = SplitText.create(el, { type: 'lines' });
        gsap.from(split.lines, { rotate: -7, yPercent: 60, autoAlpha: 0, transformOrigin: '0% 0%', duration: 1, ease: 'back.out(1.4)', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 84%', once: true } });
      });
      ScrollTrigger.refresh();
    });

    return () => {
      offs.forEach((f) => f());
      mm.revert();
    };
  });

  return null;
}
