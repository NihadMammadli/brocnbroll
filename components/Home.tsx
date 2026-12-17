import { contact, hours, house, LOCALE, menu, picture, ROOT, words, type Dish, type Lang } from '@/content';
import { asset, mediaFilm } from '@/lib/paths';
import { groupHours } from '@/lib/hours';
import { Art, CardFrame, Icon } from './Art';
import { Beer } from './Beer';
import { Clock } from './Clock';
import { Film } from './Film';
import { Fringe } from './Fringe';
import { Hero } from './Hero';
import { MapCard } from './MapCard';
import { Motion } from './Motion';
import { Photo } from './Photo';
import { Prices } from './Prices';
import { Rich } from './Rich';
import { Slides } from './Slides';
import { Status } from './Status';

export function Home({ lang }: { lang: Lang }) {
  return (
    <>
      <Arrival lang={lang} />
      <House lang={lang} />
      <Burgers lang={lang} />
      <Classics lang={lang} />
      <Bar lang={lang} />
      <Visit lang={lang} />
      <Close lang={lang} />
      <Motion />
    </>
  );
}

/* On phones the sizes below are about three quarters of the real width on purpose.
   Screens with three pixels per point would otherwise fetch pictures twice as heavy
   for a sharpness nobody can see. */

/** The closed doors, upright for phones and lying down for everything else. */
function ClosedDoors({ className, priority }: { className: string; priority?: boolean }) {
  const tall = picture('door-tall')!;
  const wide = picture('door-wide')!;
  return (
    <picture className={className}>
      <source media="(max-aspect-ratio: 9/10)" srcSet={tall.srcSet} sizes="(max-width: 800px) 68vw, 100vw" />
      <img src={wide.src} srcSet={wide.srcSet} sizes="(max-width: 800px) 68vw, 100vw" alt="" width={wide.width} height={wide.height} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" />
    </picture>
  );
}

/* --------------------------------------- the doors open on the dining room */
function Arrival({ lang }: { lang: Lang }) {
  const t = words(lang);
  const c = contact(lang);
  const tall = picture('room-tall')!;
  const wide = picture('room-wide')!;
  return (
    <section className="hero" id="top">
      <picture className="hero__room">
        <source media="(max-aspect-ratio: 9/10)" srcSet={tall.srcSet} sizes="(max-width: 800px) 68vw, 100vw" />
        <img src={wide.src} srcSet={wide.srcSet} sizes="(max-width: 800px) 68vw, 100vw" alt="" width={wide.width} height={wide.height} fetchPriority="high" />
      </picture>
      <ClosedDoors className="hero__doors" priority />
      <Hero tall={mediaFilm('doors-tall.mp4')} wide={mediaFilm('doors-wide.mp4')} />
      <div className="hero__text">
        <h1 className="display display--xl">
          <Rich>{t('hero.title')}</Rich>
        </h1>
        <p className="actions">
          <a className="oval" href={c.book} target="_blank" rel="noopener">
            <span>{t('nav.book')}</span>
          </a>
          <a className="oval oval--line" href={asset(`${ROOT[lang]}menu/`)}>
            <span>{t('nav.menu')}</span>
          </a>
        </p>
      </div>
      <div className="hero__foot">
        <Status hours={hours} locale={LOCALE[lang]} text={{ openNow: t('visit.openNow'), opensAt: t('visit.opensAt'), opensOn: t('visit.opensOn') }} />
        <a className="hero__cue" href="#house">
          {t('hero.cue')}
          <Icon name="down" />
        </a>
        <a className="hero__address" href="#visit">
          {c.street}, {c.town}
        </a>
      </div>
    </section>
  );
}

/* ------------------------------------------------ the wall with the frames */
function House({ lang }: { lang: Lang }) {
  const t = words(lang);
  const frames = house(lang);
  const half = Math.ceil(frames.length / 2);
  const frame = (f: (typeof frames)[number], i: number) => (
    <figure key={f.title} className={`frame frame--${f.frame}`} data-swing>
      <div className="frame__hang">
        <div className="frame__pic">
          <span className="frame__mount">
            <Photo picture={f.picture} sizes="(max-width: 760px) 70vw, 420px" />
          </span>
          <Photo picture={picture('frame')} sizes="(max-width: 760px) 76vw, 460px" className="frame__gilt" decorative />
        </div>
      </div>
      <figcaption>
        <h3>{f.title}</h3>
        {f.text && <p>{f.text}</p>}
      </figcaption>
    </figure>
  );
  return (
    <section className="house" id="house" data-house>
      <div className="house__stage">
        <div className="house__paper" data-paper aria-hidden />
        <Fringe />
        <div className="house__track" data-track tabIndex={0} role="group" aria-label={t('nav.house')}>
          <div className="plaque">
            <CardFrame />
            <h2 className="display">
              <Rich>{t('house.title')}</Rich>
            </h2>
          </div>
          {frames.slice(0, half).map(frame)}
          <div className="thing thing--goat" data-swing aria-hidden>
            <Photo picture={picture('goat')} sizes="520px" className="thing__hang" decorative />
          </div>
          <div className="plaque plaque--text">
            <CardFrame />
            <h2 className="display display--s">
              <Rich>{t('house.missionTitle')}</Rich>
            </h2>
            <p>{t('house.mission')}</p>
          </div>
          <div className="thing thing--squirrel" aria-hidden>
            <Photo picture={picture('squirrel')} sizes="320px" decorative />
          </div>
          <div className="thing thing--chandelier" data-swing aria-hidden>
            <Photo picture={picture('chandelier')} sizes="560px" className="thing__hang" decorative />
          </div>
          {frames.slice(half).map(frame)}
          <div className="thing thing--lamp" aria-hidden>
            <Photo picture={picture('lamp')} sizes="360px" decorative />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------- ten burgers, one by one */
function Burgers({ lang }: { lang: Lang }) {
  const t = words(lang);
  const sections = menu(lang);
  const burgers = (sections.find((s) => s.id === 'burgers')?.dishes ?? []).filter((d) => d.picture);
  const toppings = sections.find((s) => s.id === 'extra-toppings');
  return (
    <section className="burgers" id="burgers">
      <h2 className="display">
        <Rich>{t('burgers.title')}</Rich>
      </h2>
      <Slides className="buns" label={t('nav.burgers')} next={t('a11y.next')} previous={t('a11y.previous')} names={burgers.map((b) => b.name)}>
        {burgers.map((b) => (
          <li key={b.id}>
            <Photo picture={b.picture} sizes="(max-width: 800px) 60vw, 480px" decorative />
            <div>
              <h3>{b.name}</h3>
              <p>{b.text}</p>
              <Prices dish={b} label={t('a11y.allergens')} />
            </div>
          </li>
        ))}
      </Slides>
      <div className="burgers__foot">
        <p>{t('burgers.note')}</p>
        {toppings && (
          <div>
            <h3 className="display display--xs">{toppings.name}</h3>
            <ul>
              {toppings.dishes.map((d) => (
                <li key={d.id}>
                  {d.name} <b>{d.prices[0]?.label}</b>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

/* -------------------------------------------------------- favourite dishes */
/** The photograph, whole, with the price on an oval like the labels of the bar card. */
function Plate({ dish, label, sizes, as: H }: { dish: Dish; label: string; sizes: string; as: 'h3' | 'h4' }) {
  const photo = <Photo picture={dish.picture} sizes={sizes} decorative />;
  return (
    <>
      <div className="plate__pic">
        {dish.film ? <Film src={dish.film}>{photo}</Film> : <div className="film">{photo}</div>}
        <p className="plate__price">
          {dish.prices.map((p) => (
            <span key={p.size + p.label}>
              {p.size} {p.label}
            </span>
          ))}
        </p>
      </div>
      <H>{dish.name}</H>
      <p>{dish.text}</p>
      {dish.allergens.length > 0 && (
        <p className="prices__al">
          {label}: {dish.allergens.join(', ')}
        </p>
      )}
    </>
  );
}

function Classics({ lang }: { lang: Lang }) {
  const t = words(lang);
  const all = menu(lang).flatMap((s) => s.dishes);
  const mussels = all.filter((d) => d.home === 'mussels' && d.picture);
  const classics = all.filter((d) => d.home === 'classic' && d.picture);
  return (
    <section className="classics" id="dishes">
      <div className="classics__head">
        <h2 className="display">
          <Rich>{t('classics.title')}</Rich>
        </h2>
        <p>{t('classics.text')}</p>
      </div>
      <div className="classics__plates">
        {classics.map((d) => (
          <article key={d.id} className="plate">
            <Plate dish={d} label={t('a11y.allergens') + (lang === 'fr' ? '\u00a0' : '')} sizes="(max-width: 800px) 68vw, 46vw" as="h3" />
          </article>
        ))}
      </div>
      {mussels.length > 0 && (
        <div className="mussels" id="mussels">
          <div className="mussels__head">
            <h3 className="display">{t('classics.mussels')}</h3>
            <p>{t('classics.musselsNote')}</p>
          </div>
          <ul tabIndex={0} aria-label={t('classics.mussels')}>
            {mussels.map((d) => (
              <li key={d.id} className="plate plate--small">
                <Plate dish={d} label={t('a11y.allergens') + (lang === 'fr' ? '\u00a0' : '')} sizes="(max-width: 800px) 62vw, (max-width: 1400px) 46vw, 640px" as="h4" />
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className="actions actions--centre">
        <a className="oval oval--ink" href={asset(`${ROOT[lang]}menu/`)}>
          <span>{t('classics.button')}</span>
        </a>
      </p>
    </section>
  );
}

/* ----------------------------------------------------------------- the bar */
function Bar({ lang }: { lang: Lang }) {
  const t = words(lang);
  const drinks = menu(lang).filter((s) => s.side === 'drinks');
  return (
    <section className="bar" id="bar">
      <div className="pour" data-pour>
        <div className="pour__stage">
          <p className="pour__claim">{t('bar.claim')}</p>
          <Beer />
          <p className="pour__claim pour__claim--wet" data-wet aria-hidden>
            {t('bar.claim')}
          </p>
        </div>
      </div>
      <div className="barcard" data-card data-land>
        <CardFrame />
        <h2 className="display">
          <Rich>{t('bar.title')}</Rich>
        </h2>
        <p className="barcard__text">{t('bar.text')}</p>
        <ul className="barcard__list">
          {drinks.map((s) => (
            <li key={s.id}>
              <a href={asset(`${ROOT[lang]}menu/#${s.id}`)}>
                {s.icon && <Art name={s.icon as 'wine'} />}
                <span className="barcard__oval">{s.name}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="actions actions--centre">
          <a className="oval" href={asset(`${ROOT[lang]}menu/#${drinks[0]?.id}`)}>
            <span>{t('bar.button')}</span>
          </a>
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- visit */
function Visit({ lang }: { lang: Lang }) {
  const t = words(lang);
  const c = contact(lang);
  const rows = groupHours(hours, LOCALE[lang]);
  return (
    <section className="visit" id="visit">
      <Clock body={picture('clock')} weight={picture('clock-weight')} text={t('visit.clock')} />
      <div className="visit__text" data-land>
        <h2 className="display">
          <Rich>{t('visit.title')}</Rich>
        </h2>
        <p className="visit__lead">{t('visit.text')}</p>
        <div className="visit__facts">
          <div>
            <h3>{t('visit.hours')}</h3>
            <Status hours={hours} locale={LOCALE[lang]} text={{ openNow: t('visit.openNow'), opensAt: t('visit.opensAt'), opensOn: t('visit.opensOn') }} />
            <dl className="hours">
              {rows.map((r) => (
                <div key={r.from}>
                  <dt>{r.label}</dt>
                  <dd>{r.open ? `${r.open} – ${r.close}` : t('visit.closed')}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3>{t('visit.address')}</h3>
            <address>
              {c.street}
              <br />
              {c.town}
            </address>
            <p>
              <a href={c.maps} target="_blank" rel="noopener">
                {t('visit.mapsLink')}
              </a>
            </p>
          </div>
          <div>
            <h3>{t('visit.contact')}</h3>
            <p>
              <a href={c.tel}>{c.phone}</a>
              <br />
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </div>
          <div>
            <h3>{t('visit.follow')}</h3>
            <p>
              {c.social.map((s) => (
                <a key={s.name} href={s.url} target="_blank" rel="noopener">
                  {s.name} {s.handle}
                </a>
              ))}
            </p>
          </div>
        </div>
        <p className="actions">
          <a className="oval oval--ink" href={c.book} target="_blank" rel="noopener">
            <span>{t('nav.book')}</span>
          </a>
          <span className="visit__note">{t('visit.booking')}</span>
        </p>
      </div>
      <MapCard embed={c.embed} title={`${t('brand.name')}, ${c.street}, ${c.town}`} button={t('visit.mapButton')} note={t('visit.mapNote')} />
    </section>
  );
}

/* ------------------------------------------- and the doors are closed again */
function Close({ lang }: { lang: Lang }) {
  const t = words(lang);
  const c = contact(lang);
  return (
    <section className="close">
      <ClosedDoors className="close__doors" />
      <div className="close__words">
        <h2 className="display display--xl">
          <Rich>{t('close.title')}</Rich>
        </h2>
        <p>{t('close.text')}</p>
        <a className="oval" href={c.book} target="_blank" rel="noopener">
          <span>{t('nav.book')}</span>
        </a>
      </div>
    </section>
  );
}
