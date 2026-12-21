import type { Dish, Picture, Section } from '@/content';
import { Art } from './Art';
import { Label } from './Label';
import { Photo } from './Photo';
import { Rich } from './Rich';

/** The label among its roses, as printed. A long card on a narrow screen has them at the bottom too. */
export function Wine({ id, className = '', roses: [left, right], long, label, children }: { id: string; className?: string; roses: (Picture | null)[]; long?: boolean; label: string; children: React.ReactNode }) {
  return (
    <section className={`wine ${className}`} id={id} aria-labelledby={label}>
      <Photo picture={left} className="wine__roses" decorative />
      <Photo picture={right} className="wine__roses wine__roses--r" decorative />
      {long && <Photo picture={right} className="wine__roses wine__roses--under" decorative />}
      {long && <Photo picture={left} className="wine__roses wine__roses--under wine__roses--r" decorative />}
      <Label>
        {children}
        <Art name="monogram" className="wine__mark" />
      </Label>
    </section>
  );
}

/** Everything on the wine card: a column for the glass and one for the bottle. */
export function WineCard({ title, sections, roses, glass, bottle }: { title: string; sections: Section[]; roses: (Picture | null)[]; glass: string; bottle: string }) {
  const price = (d: Dish, of: 'glass' | 'bottle') => {
    const p = d.prices.find((x) => x.of === of);
    return (
      <span className={`wines__price wines__price--${of}`}>
        {p && (
          <>
            <span className="wines__what">{p.size} </span>
            {p.label}
          </>
        )}
      </span>
    );
  };
  return (
    <Wine id="wine" className="wine--card course" roses={roses} long label="wine-h">
      <h2 className="display" id="wine-h">
        <Rich>{title}</Rich>
      </h2>
      {sections.map((s) => (
        <section key={s.id} id={s.id} className="wines" aria-labelledby={`${s.id}-h`}>
          <Art name="star" className="wines__star" />
          <header>
            <h3 id={`${s.id}-h`}>{s.name}</h3>
            <span className="wines__icon" title={glass}>
              <Art name="glass" />
            </span>
            <span className="wines__icon" title={bottle}>
              <Art name="bottle" />
            </span>
          </header>
          {s.note && <p>{s.note}</p>}
          <ul>
            {s.dishes.map((d) => (
              <li key={d.id}>
                <h4>
                  <span>
                    {d.name} {d.text && <small>{d.text}</small>}
                  </span>
                </h4>
                {price(d, 'glass')}
                {price(d, 'bottle')}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </Wine>
  );
}
