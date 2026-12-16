import { ART, type ArtName } from '@/lib/art';

/** The client's wordmark, in the colour of the text around it. */
export function Art({ name, className, label }: { name: ArtName; className?: string; label?: string }) {
  const a = ART[name];
  return (
    <svg className={className} viewBox={`0 0 ${a.w} ${a.h}`} fill="currentColor" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} focusable="false">
      {a.p.map((p) => (
        <path key={p.d} d={p.d} />
      ))}
    </svg>
  );
}

const ICON = {
  filter: 'M3 6h9M17 6h4M3 12h3M11 12h10M3 18h11M19 18h2M14.5 3.5v5M8.5 9.5v5M16.5 15.5v5',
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
