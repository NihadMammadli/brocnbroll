import { contact, film, hours, house, LOCALE, menu, photo, picture, ROOT, words, type Dish, type Lang } from '@/content';
import { groupHours } from '@/lib/hours';
import { asset, mediaFilm } from '@/lib/paths';
import { Film } from './Film';
import { Hero } from './Hero';
import { MapCard } from './MapCard';
import { Page } from './Page';
import { Photo } from './Photo';
import { Prices } from './Prices';
import { Rich } from './Rich';
import { Slides } from './Slides';
import { Status } from './Status';

/* On phones the sizes below are about three quarters of the real width on purpose.
   Screens with three pixels per point would otherwise fetch pictures twice as heavy
   for a sharpness nobody can see. */
export function Home({ lang }: { lang: Lang }) {
  const t = words(lang);
  const c = contact(lang);
  const menuUrl = asset(`${ROOT[lang]}menu/`);
  const sections = menu(lang);
  const all = sections.flatMap((s) => s.dishes);
  const burgers = (sections.find((s) => s.id === 'burgers')?.dishes ?? []).filter((d) => d.picture);
  const toppings = sections.find((s) => s.id === 'extra-toppings');
  const classics = all.filter((d) => d.home === 'classic' && d.picture);
  const mussels = all.filter((d) => d.home === 'mussels');
  const musselPhoto = photo(lang, 'mussels');
  const drinks = sections.filter((s) => s.side === 'drinks');
  const statusText = { openNow: t('visit.openNow'), opensAt: t('visit.opensAt'), opensOn: t('visit.opensOn') };
  const tall = picture('door-tall');
  const wide = picture('door-wide');

  const book = (cls = 'btn') => (
    <a className={cls} href={c.book} target="_blank" rel="noopener">
      {t('nav.book')}
    </a>
  );
  const plate = (d: Dish) => (
    <article key={d.id} className="plate" data-in>
      {d.film ? (
        <Film src={d.film}>
          <Photo picture={d.picture} sizes="(max-width: 800px) 68vw, 44vw" decorative />
        </Film>
      ) : (
        <div className="film">
          <Photo picture={d.picture} sizes="(max-width: 800px) 68vw, 44vw" decorative />
        </div>
      )}
      <h3>{d.name}</h3>
      <p>{d.text}</p>
      <Prices dish={d} />
    </article>
  );

  return (
    <>
      {/* ------------------------------------------------------- arriving */}
      <section className="hero" id="top">
        <picture className="hero__room">
          <source media="(max-aspect-ratio: 9/10)" srcSet={picture('room-tall')?.srcSet} sizes="(max-width: 800px) 68vw, 100vw" />
          <img src={picture('room-wide')?.src} srcSet={picture('room-wide')?.srcSet} sizes="(max-width: 800px) 68vw, 100vw" alt="" width={1920} height={1200} fetchPriority="high" />
        </picture>
        {tall && wide && (
          <picture className="hero__doors">
            <source media="(max-aspect-ratio: 9/10)" srcSet={tall.srcSet} sizes="(max-width: 800px) 68vw, 100vw" />
            <img src={wide.src} srcSet={wide.srcSet} sizes="(max-width: 800px) 68vw, 100vw" alt="" width={1920} height={1080} fetchPriority="high" />
          </picture>
        )}
        <Hero tall={mediaFilm('doors-tall.mp4')} wide={mediaFilm('doors-wide.mp4')} />
        <div className="hero__text">
          <h1>
            <Rich>{t('hero.title')}</Rich>
          </h1>
          <p className="actions">
            {book()}
            <a className="btn btn--line" href={menuUrl}>
              {t('nav.menu')}
            </a>
          </p>
          <Status hours={hours} locale={LOCALE[lang]} text={statusText} />
        </div>
      </section>

      {/* ------------------------------------------------------ the house */}
      <section className="sect paper" id="house">
        <h2 className="wrap narrow" data-in>
          <Rich>{t('house.title')}</Rich>
        </h2>
        <Slides className="rooms" label={t('nav.house')} next={t('a11y.next')} previous={t('a11y.previous')}>
          {house(lang).map((r) => (
            <li key={r.title}>
              <figure>
                <Photo picture={r.picture} sizes="(max-width: 800px) 58vw, 400px" />
                <figcaption>
                  <h3>{r.title}</h3>
                  {r.text && <p>{r.text}</p>}
                </figcaption>
              </figure>
            </li>
          ))}
        </Slides>
        <div className="wrap split">
          <div data-in>
            <h2>
              <Rich>{t('house.missionTitle')}</Rich>
            </h2>
            <p className="lead">{t('house.mission')}</p>
          </div>
          <div className="split__pic" data-in>
            <Photo picture={photo(lang, 'mission')} sizes="(max-width: 800px) 68vw, 46vw" />
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- burgers */}
      <section className="sect damask" id="burgers">
        <div className="wrap">
          <h2 data-in>
            <Rich>{t('burgers.title')}</Rich>
          </h2>
          <Slides className="burgers" label={t('nav.burgers')} next={t('a11y.next')} previous={t('a11y.previous')} names={burgers.map((b) => b.name)}>
            {burgers.map((b) => (
              <li key={b.id}>
                <Photo picture={b.picture} sizes="(max-width: 800px) 60vw, 460px" decorative />
                <div>
                  <h3>{b.name}</h3>
                  <p>{b.text}</p>
                  <Prices dish={b} />
                </div>
              </li>
            ))}
          </Slides>
          <div className="burgers__foot">
            <p>{t('burgers.note')}</p>
            {toppings && (
              <p>
                <b>{toppings.name}:</b> {toppings.dishes.map((d) => `${d.name} ${d.prices[0]?.label}`).join(' · ')}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* ----------------------------------------------- favourite dishes */}
      <section className="sect paper" id="dishes">
        <div className="wrap">
          <div className="intro" data-in>
            <h2>
              <Rich>{t('classics.title')}</Rich>
            </h2>
            <p className="lead">{t('classics.text')}</p>
          </div>
          <div className="plates">{classics.map(plate)}</div>
          {mussels.length > 0 && (
            <div className={`mussels${musselPhoto ? ' mussels--photo' : ''}`}>
              <div className="mussels__head" data-in>
                <h2>{t('classics.mussels')}</h2>
                <p className="lead">{t('classics.musselsNote')}</p>
                <Photo picture={musselPhoto} sizes="(max-width: 800px) 68vw, 36vw" />
              </div>
              <ul>
                {mussels.map((d) => (
                  <li key={d.id} data-in>
                    <h3>{d.name}</h3>
                    <Prices dish={d} />
                    <p>{d.text}</p>
                  </li>
                ))}
              </ul>
              <a className="btn btn--ink" href={menuUrl}>
                {t('classics.button')}
              </a>
            </div>
          )}
        </div>
      </section>

      {/* -------------------------------------------------------- the bar */}
      <section className="sect night" id="bar">
        <div className="wrap bar">
          <Film src={film('beer-pour')!}>
            <Photo picture={picture('beer-pour')} sizes="(max-width: 800px) 68vw, 46vw" decorative />
          </Film>
          <div data-in>
            <h2>
              <Rich>{t('bar.title')}</Rich>
            </h2>
            <p className="lead">
              <em>{t('bar.claim')}</em>
            </p>
            <p>{t('bar.text')}</p>
            <ul className="bar__list">
              {drinks.map((s) => (
                <li key={s.id}>
                  <a href={`${menuUrl}#${s.id}`}>{s.name}</a>
                </li>
              ))}
            </ul>
            <a className="btn" href={`${menuUrl}#${drinks[0]?.id}`}>
              {t('bar.button')}
            </a>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- visit */}
      <section className="sect paper" id="visit">
        <div className="wrap visit">
          <div className="visit__text">
            <div data-in>
              <h2>
                <Rich>{t('visit.title')}</Rich>
              </h2>
              <p className="lead">{t('visit.text')}</p>
            </div>
            <div className="facts" data-in>
              <div>
                <h3>{t('visit.hours')}</h3>
                <Status hours={hours} locale={LOCALE[lang]} text={statusText} />
                <dl className="hours">
                  {groupHours(hours, LOCALE[lang]).map((r) => (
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
                <a href={c.maps} target="_blank" rel="noopener">
                  {t('visit.mapsLink')}
                </a>
                <h3>{t('visit.contact')}</h3>
                <a href={c.tel}>{c.phone}</a>
                <a href={`mailto:${c.email}`}>{c.email}</a>
                <h3>{t('visit.follow')}</h3>
                {c.social.map((s) => (
                  <a key={s.name} href={s.url} target="_blank" rel="noopener">
                    {s.name}
                  </a>
                ))}
              </div>
            </div>
            <div className="visit__book" data-in>
              {book('btn btn--ink')}
              <p>{t('visit.booking')}</p>
            </div>
          </div>
          <div className="visit__pics" data-in>
            <Photo picture={photo(lang, 'visit')} sizes="(max-width: 800px) 68vw, 42vw" />
            <MapCard embed={c.embed} title={`${t('brand.name')}, ${c.street}, ${c.town}`} button={t('visit.mapButton')} note={t('visit.mapNote')} />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- good-bye */}
      <section className="close">
        <Photo picture={photo(lang, 'close')} sizes="(max-width: 800px) 110vw, 52vw" />
        <div data-in>
          <h2>
            <Rich>{t('close.title')}</Rich>
          </h2>
          <p className="lead">{t('close.text')}</p>
          <p className="actions">
            {book()}
            <a className="btn btn--line" href={c.tel}>
              {c.phone}
            </a>
          </p>
        </div>
      </section>
      <Page />
    </>
  );
}
