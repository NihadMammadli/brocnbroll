import { contact, hours, house, LOCALE, menu, picture, ROOT, words, type Lang } from '@/content';
import { asset } from '@/lib/paths';
import { groupHours } from '@/lib/hours';
import { Art, CardFrame, Icon } from './Art';
import { Beer } from './Beer';
import { Clock } from './Clock';
import { Doors, Leaves } from './Doors';
import { Fringe } from './Fringe';
import { MapCard } from './MapCard';
import { Motion } from './Motion';
import { Mussel } from './Mussel';
import { Photo } from './Photo';
import { Prices } from './Prices';
import { Rich } from './Rich';
import { Status } from './Status';

export function Home({ lang }: { lang: Lang }) {
  return (
    <>
      <Doors lang={lang} />
      <House lang={lang} />
      <Roll lang={lang} />
      <Classics lang={lang} />
      <Bar lang={lang} />
      <Visit lang={lang} />
      <Close lang={lang} />
      <Motion />
    </>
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

/* ---------------------------------------------------- ten burgers, rolling */
function Roll({ lang }: { lang: Lang }) {
  const t = words(lang);
  const sections = menu(lang);
  const burgers = (sections.find((s) => s.id === 'burgers')?.dishes ?? []).filter((d) => d.picture);
  const toppings = sections.find((s) => s.id === 'extra-toppings');
  return (
    <section className="roll" id="burgers" data-roll style={{ '--count': burgers.length } as React.CSSProperties}>
      <div className="roll__pin">
      <div className="roll__stage">
        <Photo picture={picture('roses')} sizes="30vw" className="roll__roses roll__roses--l" decorative />
        <Photo picture={picture('roses')} sizes="30vw" className="roll__roses roll__roses--r" decorative />
        <h2 className="display roll__title">
          <Rich>{t('burgers.title')}</Rich>
        </h2>
        <ul className="roll__list" data-rolls>
          {burgers.map((b) => (
            <li key={b.id} className="bun" data-bun>
              <h3 className="bun__name" style={{ '--len': b.name.length } as React.CSSProperties}>{b.name}</h3>
              <div className="bun__pic" data-bun-pic>
                <Photo picture={b.picture} sizes="(max-width: 760px) 78vw, 560px" decorative />
              </div>
              <div className="bun__text">
                <p>{b.text}</p>
                <Prices dish={b} label={t('a11y.allergens')} />
              </div>
            </li>
          ))}
        </ul>
        <p className="roll__nav">
          <button type="button" data-roll-step="-1" aria-label={t('a11y.previous')}>
            <Icon name="back" />
          </button>
          <button type="button" data-roll-step="1" aria-label={t('a11y.next')}>
            <Icon name="arrow" />
          </button>
        </p>
      </div>
      </div>
      <div className="roll__foot">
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
function Classics({ lang }: { lang: Lang }) {
  const t = words(lang);
  const all = menu(lang).flatMap((s) => s.dishes);
  const mussels = all.filter((d) => d.home === 'mussels');
  const classics = all.filter((d) => d.home === 'classic' && d.picture);
  return (
    <section className="classics" id="dishes" data-classics>
      <div className="classics__head">
        <h2 className="display">
          <Rich>{t('classics.title')}</Rich>
        </h2>
        <p>{t('classics.text')}</p>
      </div>
      <div className="classics__plates">
        {classics.map((d) => (
          <article key={d.id} className="plate" data-plate>
            <div className="plate__pic">
              <Photo picture={d.picture} sizes="(max-width: 760px) 86vw, 44vw" decorative />
            </div>
            <h3 className="display display--s">{d.name}</h3>
            <p>{d.text}</p>
            <Prices dish={d} label={t('a11y.allergens')} />
          </article>
        ))}
      </div>
      {mussels.length > 0 && (
        <div className="mussels" data-mussels>
          <div className="mussels__head">
            <h3 className="display">{t('classics.mussels')}</h3>
            <p>{t('classics.musselsNote')}</p>
          </div>
          <ul>
            {mussels.map((d, i) => (
              <li key={d.id} className="mussel" data-mussel>
                <Mussel seed={i} />
                <h4>{d.name}</h4>
                <p>{d.text}</p>
                <Prices dish={d} label={t('a11y.allergens')} />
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
      <div className="barcard" data-card>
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
      <div className="visit__text">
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

/* --------------------------------------------------- and the doors close */
function Close({ lang }: { lang: Lang }) {
  const t = words(lang);
  const c = contact(lang);
  return (
    <section className="close" data-close>
      <div className="close__stage">
        <Photo picture={picture('room')} sizes="100vw" className="close__room" decorative />
        <div className="doors__scene">
          <Leaves />
        </div>
        <div className="close__words" data-close-words>
          <h2 className="display display--xl">
            <Rich>{t('close.title')}</Rich>
          </h2>
          <p>{t('close.text')}</p>
          <a className="oval" href={c.book} target="_blank" rel="noopener">
            <span>{t('nav.book')}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
