'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { Section } from '@/content';
import { Icon } from './Art';
import { Photo } from './Photo';
import { Prices } from './Prices';

type Props = {
  sections: Section[];
  allergens: { no: string; name: string }[];
  text: { food: string; drinks: string; filter: string; help: string; clear: string; hidden: string; list: string; advice: string; label: string };
};

/** The whole menu: food on paper, drinks on burgundy. */
export function MenuBoard({ sections, allergens, text }: Props) {
  const [off, setOff] = useState<string[]>([]);
  const [here, setHere] = useState<string | undefined>(sections[0]?.id);
  const bar = useRef<HTMLElement>(null);
  const used = useMemo(() => new Set(sections.flatMap((s) => s.dishes.flatMap((d) => d.allergens))), [sections]);
  const gone = (a: string[]) => a.some((x) => off.includes(x));
  const count = sections.reduce((n, s) => n + s.dishes.filter((d) => gone(d.allergens)).length, 0);

  /* The section being read is the one whose top is nearest the bar. Where two
     columns start side by side, the one the visitor asked for wins. */
  useEffect(() => {
    let raf = 0;
    const find = () => {
      raf = 0;
      const line = 170;
      const legend = document.getElementById('allergens')?.getBoundingClientRect().top ?? Infinity;
      if (legend < innerHeight * 0.45) return setHere(undefined);
      let best: string | undefined;
      let near = Infinity;
      document.querySelectorAll<HTMLElement>('.course').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < line) return;
        const d = r.top <= line ? (line - r.top) * 0.35 : r.top - line;
        if (d < near - 2 || (Math.abs(d - near) <= 2 && `#${el.id}` === location.hash)) {
          near = d;
          best = el.id;
        }
      });
      setHere(best);
    };
    const on = () => (raf ||= requestAnimationFrame(find));
    find();
    addEventListener('scroll', on, { passive: true });
    addEventListener('hashchange', on);
    return () => {
      removeEventListener('scroll', on);
      removeEventListener('hashchange', on);
      cancelAnimationFrame(raf);
    };
  }, []);
  useEffect(() => {
    const nav = bar.current;
    const a = nav?.querySelector<HTMLElement>('[aria-current]');
    if (nav && a) nav.scrollTo({ left: a.offsetLeft - nav.clientWidth / 2 + a.clientWidth / 2, behavior: document.documentElement.classList.contains('motion') ? 'smooth' : 'auto' });
  }, [here, off.length]);

  /* The bar fades out on the side where more sections wait. */
  useEffect(() => {
    const nav = bar.current;
    if (!nav) return;
    const edge = () => {
      nav.toggleAttribute('data-before', nav.scrollLeft > 4);
      nav.toggleAttribute('data-after', nav.scrollLeft < nav.scrollWidth - nav.clientWidth - 4);
    };
    edge();
    nav.addEventListener('scroll', edge, { passive: true });
    addEventListener('resize', edge);
    return () => {
      nav.removeEventListener('scroll', edge);
      removeEventListener('resize', edge);
    };
  }, []);

  const side = (name: 'food' | 'drinks') => sections.filter((s) => s.side === name);
  const course = (s: Section) => {
    const dishes = s.dishes.filter((d) => !gone(d.allergens));
    if (!dishes.length) return null;
    const look = dishes.some((d) => d.picture) && s.id === 'burgers' ? 'burgers' : s.side === 'drinks' ? 'card' : 'list';
    return (
      <section key={s.id} id={s.id} className={`course course--${look}`} aria-labelledby={`${s.id}-h`}>
        <h2 id={`${s.id}-h`}>{s.name}</h2>
        {s.note && <p className="course__note">{s.note}</p>}
        <ul>
          {dishes.map((d) => (
            <li key={d.id} className="dish">
              {look === 'burgers' && <Photo picture={d.picture} sizes="(max-width: 800px) 110px, 180px" decorative />}
              <div>
                <h3>{d.name}</h3>
                {d.text && <p>{d.text}</p>}
              </div>
              <Prices dish={d} label={text.label} />
            </li>
          ))}
        </ul>
      </section>
    );
  };

  return (
    <>
      <div className="menubar">
        <nav ref={bar} data-after="" aria-label={`${text.food} / ${text.drinks}`}>
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} aria-current={here === s.id ? 'true' : undefined}>
              {s.name}
            </a>
          ))}
        </nav>
        <details className="filter">
          <summary>
            <Icon name="filter" />
            {text.filter}
            {off.length > 0 && <b>{off.length}</b>}
          </summary>
          <div className="filter__panel">
            <p>{text.help}</p>
            <div className="filter__list">
              {allergens
                .filter((a) => used.has(a.no))
                .map((a) => (
                  <label key={a.no}>
                    <input type="checkbox" checked={off.includes(a.no)} onChange={(e) => setOff((o) => (e.target.checked ? [...o, a.no] : o.filter((x) => x !== a.no)))} />
                    {a.name.replace(/ \(.*/, '')}
                  </label>
                ))}
            </div>
            <p className="filter__end">
              <span role="status">{off.length > 0 && text.hidden.replace('{n}', String(count))}</span>
              {off.length > 0 && (
                <button type="button" onClick={() => setOff([])}>
                  {text.clear}
                </button>
              )}
            </p>
          </div>
        </details>
      </div>
      <div className="food">{side('food').map(course)}</div>
      <div className="drinks">
        <div className="drinks__cols">{side('drinks').map(course)}</div>
      </div>
      <section className="legend" id="allergens">
        <h2>{text.list}</h2>
        <ol>
          {allergens.map((a) => (
            <li key={a.no} value={Number(a.no)}>
              {a.name}
            </li>
          ))}
        </ol>
        <p>{text.advice}</p>
      </section>
    </>
  );
}
