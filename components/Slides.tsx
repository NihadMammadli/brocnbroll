'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from './Art';

type Props = {
  children: React.ReactNode;
  className: string;
  label: string;
  next: string;
  previous: string;
  /** Names to choose from. Without them there are only the arrows. */
  names?: string[];
};

/**
 * A row to swipe. The browser does the swiping, so it works on any phone and
 * without JavaScript; this only adds the arrows, the count and the names.
 */
export function Slides({ children, className, label, next, previous, names }: Props) {
  const row = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);
  const [end, setEnd] = useState(false);
  const count = names?.length;

  useEffect(() => {
    const el = row.current!;
    let raf = 0;
    const read = () => {
      raf = 0;
      const kids = [...el.children] as HTMLElement[];
      const x = el.scrollLeft;
      let best = 0;
      kids.forEach((k, i) => {
        if (Math.abs(k.offsetLeft - kids[0].offsetLeft - x) < Math.abs(kids[best].offsetLeft - kids[0].offsetLeft - x)) best = i;
      });
      setAt(best);
      setEnd(x + el.clientWidth >= el.scrollWidth - 4);
    };
    const on = () => (raf ||= requestAnimationFrame(read));
    read();
    el.addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => {
      el.removeEventListener('scroll', on);
      removeEventListener('resize', on);
      cancelAnimationFrame(raf);
    };
  }, []);

  const to = (i: number) => {
    const el = row.current!;
    const kids = [...el.children] as HTMLElement[];
    const k = kids[Math.max(0, Math.min(kids.length - 1, i))];
    const far = Math.abs(i - at) > 2;
    el.scrollTo({ left: k.offsetLeft - kids[0].offsetLeft, behavior: document.documentElement.classList.contains('motion') && !far ? 'smooth' : 'auto' });
  };

  return (
    <div className={`slides ${className}`}>
      {names && (
        <ol className="slides__names">
          {names.map((n, i) => (
            <li key={n}>
              <button type="button" aria-current={i === at ? 'true' : undefined} onClick={() => to(i)}>
                {n}
              </button>
            </li>
          ))}
        </ol>
      )}
      <ul ref={row} className="slides__row" tabIndex={0} aria-label={label}>
        {children}
      </ul>
      <p className="slides__nav">
        <button type="button" aria-label={previous} disabled={at === 0} onClick={() => to(at - 1)}>
          <Icon name="back" />
        </button>
        {count && (
          <span aria-hidden>
            {at + 1} / {count}
          </span>
        )}
        <button type="button" aria-label={next} disabled={end} onClick={() => to(at + 1)}>
          <Icon name="arrow" />
        </button>
      </p>
    </div>
  );
}
