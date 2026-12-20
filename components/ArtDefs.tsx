import { ART } from '@/lib/art';

/** Every drawing once, out of sight, for <Art> to point at. */
export function ArtDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden focusable="false">
      {Object.entries(ART).map(([name, a]) => (
        <symbol key={name} id={`art-${name}`} viewBox={`0 0 ${a.w} ${a.h}`} overflow="visible">
          {(a.p as readonly { d: string; f?: number; s?: number; w?: number }[]).map((p, i) => (
            <path key={i} d={p.d} fill={p.f === undefined ? 'none' : p.f ? 'currentColor' : 'var(--ground)'} stroke={p.s === undefined ? undefined : p.s ? 'currentColor' : 'var(--ground)'} strokeWidth={p.w} />
          ))}
        </symbol>
      ))}
    </svg>
  );
}
