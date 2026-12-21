'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { Picture, Section } from '@/content';
import { Art, CardFrame, Icon } from './Art';
import { Photo } from './Photo';
import { Prices } from './Prices';
import { WineCard } from './WineCard';

type Props = {
  sections: Section[];
  /** what the bar shows: the wine card is one name there */
  names: { id: string; name: string }[];
  wine: { title: string; roses: (Picture | null)[]; glass: string; bottle: string };
  allergens: { no: string; name: string }[];
  text: { food: string; drinks: string; filter: string; help: string; clear: string; done: string; hidden: string; list: string; advice: string; label: string };
};

/** The whole menu: food on peach, wine on its label, drinks on the oxblood bar card, as they are printed. */
export function MenuBoard({ sections, names, wine, allergens, text }: Props) {
  const [off, setOff] = useState<string[]>([]);
  const [here, setHere] = useState<string | undefined>(names[0]?.id);
  const [open, setOpen] = useState(false);
  const filter = useRef<HTMLDivElement>(null);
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
  }, [here]);

  /* A press anywhere else closes the panel, and so does Escape. */
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => !filter.current?.contains(e.target as Node) && setOpen(false);
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      filter.current?.querySelector<HTMLElement>('.filter__button')?.focus();
    };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('keydown', key);
    };
  }, [open]);

  const side = (name: Section['side']) => sections.filter((s) => s.side === name);
  const wines = side('wine')
    .map((s) => ({ ...s, dishes: s.dishes.filter((d) => !gone(d.allergens)) }))
    .filter((s) => s.dishes.length);
  const course = (s: Section) => {
    const dishes = s.dishes.filter((d) => !gone(d.allergens));
    if (!dishes.length) return null;
    const look = s.id === 'sauces' ? 'cups' : dishes.some((d) => d.picture) && s.id === 'burgers' ? 'burgers' : s.side === 'drinks' ? 'card' : 'list';
    return (
      <section key={s.id} id={s.id} className={`course course--${look}`} aria-labelledby={`${s.id}-h`}>
        <h2 id={`${s.id}-h`} className="course__title">
          <span>{s.name}</span>
          {s.icon && <Art name={s.icon as 'wine'} />}
        </h2>
        {s.note && <p className="course__note">{s.note}</p>}
        <ul>
          {dishes.map((d) => (
            <li key={d.id} className="dish">
              {d.picture && (look === 'burgers' || look === 'cups') && <Photo picture={d.picture} sizes={look === 'cups' ? '84px' : '(max-width: 760px) 110px, 190px'} decorative={look === 'cups'} />}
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
      <div className="filter__shade" data-open={open || undefined} aria-hidden />
      <div className="menubar">
        <nav ref={bar} aria-label={`${text.food} / ${text.drinks}`}>
          {names.map((s) => (
            <a key={s.id} href={`#${s.id}`} aria-current={here === s.id ? 'true' : undefined}>
              {s.name}
            </a>
          ))}
        </nav>
        <div className="filter" data-open={open || undefined} ref={filter}>
          <button type="button" className="filter__button" aria-expanded={open} aria-controls="filter-panel" onClick={() => setOpen((o) => !o)}>
            {text.filter}
            {off.length > 0 && <b>{off.length}</b>}
            <Icon name="chevron" />
          </button>
          <div className="filter__panel" id="filter-panel" role="group" aria-label={text.filter} inert={!open}>
            <div className="filter__scroll">
              <p>{text.help}</p>
              <div className="filter__list">
                {allergens
                  .filter((a) => used.has(a.no))
                  .map((a) => (
                    <label key={a.no}>
                      <input type="checkbox" checked={off.includes(a.no)} onChange={(e) => setOff((o) => (e.target.checked ? [...o, a.no] : o.filter((x) => x !== a.no)))} />
                      <span>{a.name.replace(/ \(.*/, '')}</span>
                    </label>
                  ))}
              </div>
            </div>
            <div className="filter__end">
              <p role="status">{off.length > 0 && text.hidden.replace('{n}', String(count))}</p>
              {off.length > 0 && (
                <button type="button" className="filter__clear" onClick={() => setOff([])}>
                  {text.clear}
                </button>
              )}
              <button type="button" className="oval oval--small" onClick={() => setOpen(false)}>
                <span>{text.done}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="food">{side('food').map(course)}</div>
      {wines.length > 0 && <WineCard sections={wines} {...wine} />}
      <div className="drinks">
        <CardFrame />
        <div className="drinks__cols">{side('drinks').map(course)}</div>
      </div>
      <section className="legend" id="allergens">
        <h2 className="display display--s">{text.list}</h2>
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
