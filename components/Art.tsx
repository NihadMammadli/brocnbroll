import { ART, type ArtName } from '@/lib/art';

/** One of the client's own drawings. Ink is the text colour, ground is --ground. */
export function Art({ name, className, label }: { name: ArtName; className?: string; label?: string }) {
  const a = ART[name];
  return (
    <svg className={className} viewBox={`0 0 ${a.w} ${a.h}`} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} focusable="false">
      {(a.p as readonly { d: string; f?: number; s?: number; w?: number }[]).map((p, i) => (
        <path
          key={i}
          d={p.d}
          fill={p.f === undefined ? 'none' : p.f ? 'currentColor' : 'var(--ground)'}
          stroke={p.s === undefined ? undefined : p.s ? 'currentColor' : 'var(--ground)'}
          strokeWidth={p.w}
        />
      ))}
    </svg>
  );
}

/** The bar card's double line with scrolled corners, around whatever it is put in. */
export function CardFrame() {
  return (
    <span className="cardframe" aria-hidden>
      {['tl', 'tr', 'bl', 'br'].map((c) => (
        <Art key={c} name="corner" className={`cardframe__corner cardframe__corner--${c}`} />
      ))}
      {['t', 'b', 'l', 'r'].map((c) => (
        <Art key={c} name="star" className={`cardframe__star cardframe__star--${c}`} />
      ))}
    </span>
  );
}

const ICON = {
  arrow: 'M3 12h17M14 6l6 6-6 6',
  back: 'M21 12H4M10 6l-6 6 6 6',
  menu: 'M3 8h18M3 16h18',
  close: 'M5 5l14 14M19 5L5 19',
  phone: 'M6.5 3.5h3l1.5 4-2 1.6a12 12 0 0 0 5.9 5.9l1.6-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.500 5.700 2 2 0 0 1 6.500 3.500z',
  down: 'M12 4v16M6 14l6 6 6-6',
} as const;

export function Icon({ name }: { name: keyof typeof ICON }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden focusable="false">
      <path d={ICON[name]} />
    </svg>
  );
}
