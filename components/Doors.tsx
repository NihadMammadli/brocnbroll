import { contact, hours, LOCALE, picture, ROOT, words, type Lang } from '@/content';
import { asset } from '@/lib/paths';
import { groupHours } from '@/lib/hours';
import { Art, Icon } from './Art';
import { Photo } from './Photo';
import { Rich } from './Rich';
import { Status } from './Status';

/**
 * The dining room behind the doors: upright for phones, lying down for the rest. On
 * phones the sizes are about three quarters of the real width on purpose: a screen with
 * three pixels per point would fetch a picture twice as heavy for nothing one can see.
 */
export function Room({ className, lazy }: { className: string; lazy?: boolean }) {
  const tall = picture('room-tall')!;
  const wide = picture('room-wide')!;
  return (
    <picture className={className}>
      <source media="(max-aspect-ratio: 9/10)" srcSet={tall.srcSet} sizes="(max-width: 800px) 68vw, 100vw" />
      <img src={wide.src} srcSet={wide.srcSet} sizes="(max-width: 800px) 68vw, 100vw" alt="" width={wide.width} height={wide.height} loading={lazy ? 'lazy' : 'eager'} decoding="async" />
    </picture>
  );
}

/**
 * Two painted door leaves. The wordmark is drawn whole on each of them, centred
 * on the seam, and each leaf shows its own half: so it splits when they open.
 */
export function Leaves({ priority }: { priority?: boolean }) {
  const roses = picture('roses');
  return (
    <div className="leaves" aria-hidden>
      {(['l', 'r'] as const).map((side) => (
        <div key={side} className={`leaf leaf--${side}`} data-leaf={side}>
          <div className="leaf__face">
            <Photo picture={roses} sizes="(max-width: 760px) 62vw, 46vw" className="leaf__roses" priority={priority} decorative />
            <div className="leaf__word">
              <Art name="wordmark" />
            </div>
            <span className="leaf__shade" />
          </div>
          <span className="leaf__edge" />
        </div>
      ))}
    </div>
  );
}

export function Doors({ lang }: { lang: Lang }) {
  const t = words(lang);
  const c = contact(lang);
  const status = { openNow: t('visit.openNow'), opensAt: t('visit.opensAt'), opensOn: t('visit.opensOn') };
  return (
    <section className="doors" id="top" data-doors>
      <div className="doors__stage">
        <div className="doors__room" id="inside" data-room>
          <Room className="doors__pic" />
          <span className="doors__dusk" data-dusk aria-hidden />
          <div className="doors__hello" data-hello>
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
        </div>

        <div className="doors__front">
          <div className="doors__scene" data-scene>
            <Leaves priority />
          </div>
          <span className="doors__glow" data-glow aria-hidden />
          <div className="doors__sign" data-sign>
            <p className="doors__line">{t('brand.line')}</p>
            <a className="oval" href={c.book} target="_blank" rel="noopener">
              <span>{t('nav.book')}</span>
            </a>
          </div>
          <div className="doors__foot" data-sign>
            <Status hours={hours} locale={LOCALE[lang]} text={status} fallback={groupHours(hours, LOCALE[lang])[0].label} />
            <a className="doors__cue" href="#inside">
              {t('hero.cue')}
              <Icon name="down" />
            </a>
            <a className="doors__address" href="#visit">
              {c.street}, {c.town}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
