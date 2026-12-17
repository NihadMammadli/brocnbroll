/**
 * A mussel, drawn the way the bar card draws its glasses: ink shapes with the
 * light cut out of them. The upper shell turns on its hinge; --open drives it.
 */
const SHELL = 'M18 92C8 70 14 40 40 24 74 3 128 2 168 26c26 16 34 40 22 54-14 16-52 20-92 22-34 2-70 4-80-10z';
const RINGS = ['M30 88C24 70 30 48 50 36 80 18 124 16 158 36c18 11 24 28 16 38', 'M44 86C40 74 46 58 62 49 86 36 118 35 144 50c12 7 16 18 11 25', 'M60 84C58 76 63 66 76 60c17-8 38-8 55 2 8 5 10 11 7 16'];

export function Mussel({ seed }: { seed: number }) {
  return (
    <svg className="shell" viewBox="-14 -74 236 206" aria-hidden focusable="false" style={{ '--tilt': `${[-8, 5, -3, 9, -6][seed % 5]}deg` } as React.CSSProperties}>
      <g className="shell__low">
        <path d={SHELL} fill="var(--ink)" />
        <path d="M30 86C26 68 34 46 54 35c30-17 74-18 108 2 17 10 22 24 15 33-11 14-44 17-80 19-30 2-58 4-67-3z" fill="var(--blush)" />
        <path d="M52 78c-4-14 8-28 30-34 26-7 56-4 74 8 12 8 12 17 2 22-16 8-44 9-68 10-18 1-35 1-38-6z" fill="var(--amber)" />
        <path d="M66 74c2-10 18-18 40-19 20-1 36 3 46 10" fill="none" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M70 80c12-5 40-7 62-5" fill="none" stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" />
      </g>
      <g className="shell__top">
        <path d={SHELL} fill="var(--ink)" />
        {RINGS.map((d, i) => (
          <path key={i} d={d} fill="none" stroke="var(--ground)" strokeWidth={2.4 - i * 0.4} strokeLinecap="round" />
        ))}
        <path d="M62 24c22-11 54-14 82-5" fill="none" stroke="var(--ground)" strokeWidth="4" strokeLinecap="round" />
      </g>
    </svg>
  );
}
