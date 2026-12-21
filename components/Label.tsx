/**
 * The label of the client's printed wine card (wine_card.pdf): an arch at the top and at
 * the bottom, straight sides in between. The arches keep their shape, the sides grow with
 * what is on it. Do not redraw it.
 */
const SHAPE = 'M369.4 153.6C369.4 149.2 366.9 145.4 363 143.5C345.2 135 333.9 113.6 329.3 103.3C326.6 97.3 323 91.7 318.3 86.9C306.5 74.6 294.7 71.8 286.9 71.5C281.8 71.3 277.4 67.8 276.4 62.8C263.1 -0.9 190 -0.1 185 0L184.4 0C179.5 -0.1 106.4 -0.9 93 62.8C92 67.8 87.7 71.3 82.5 71.5C74.8 71.8 62.9 74.6 51.1 86.9C46.4 91.7 42.8 97.3 40.2 103.3C35.6 113.6 24.2 135 6.4 143.5C2.6 145.4 0 149.2 0 153.6Z';
const LINE = 'M357 153.6L357 151.8C337 146.3 324.4 122.1 319.6 111.2C317.1 105.5 313.7 100.2 309.4 95.6C290.5 75.6 271.6 81.8 271.6 81.8C264.3 9.5 184.7 12.8 184.7 12.8C184.7 12.8 105.2 9.5 97.8 81.8C97.8 81.8 79 75.6 60.1 95.6C55.7 100.2 52.3 105.5 49.9 111.2C45.1 122.1 32.4 146.3 12.4 151.8L12.4 153.6';

const Cap = ({ className }: { className: string }) => (
  <svg className={className} viewBox="0 -0.9 369.4 154.5" focusable="false">
    <path d={SHAPE} fill="var(--ground)" />
    <path d={LINE} fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
  </svg>
);

export function Label({ children }: { children: React.ReactNode }) {
  return (
    <div className="label">
      <div className="label__shape" aria-hidden>
        <Cap className="label__cap" />
        <span className="label__side" />
        <Cap className="label__cap label__cap--b" />
      </div>
      <div className="label__in">{children}</div>
    </div>
  );
}
