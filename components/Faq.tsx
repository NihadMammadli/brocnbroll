import { Fragment } from 'react';
import { contact, faq, picture, words, type Lang } from '@/content';
import { Icon } from './Art';
import { Photo } from './Photo';
import { Rich } from './Rich';

/** {book}, {phone} and {whatsapp} in an answer become links. */
function Answer({ lang, children }: { lang: Lang; children: string }) {
  const c = contact(lang);
  const link: Record<string, React.ReactNode> = {
    '{book}': (
      <a href={c.book} target="_blank" rel="noopener">
        {words(lang)('faq.book')}
      </a>
    ),
    '{phone}': (
      <a href={c.whatsapp.tel} className="nowrap">
        {c.whatsapp.number}
      </a>
    ),
    '{whatsapp}': (
      <a href={c.whatsapp.url} target="_blank" rel="noopener">
        WhatsApp
      </a>
    ),
  };
  return children.split(/(\{\w+\})/).map((part, i) => <Fragment key={i}>{link[part] ?? part}</Fragment>);
}

/** The lounge in its gold frame, and what guests ask. Opens and closes without a script. */
export function Faq({ lang }: { lang: Lang }) {
  const t = words(lang);
  return (
    <section className="faq" id="faq">
      <div className="faq__side">
        <h2 className="display">
          <Rich>{t('faq.title')}</Rich>
        </h2>
        <div className="frame faq__frame" aria-hidden>
          <div className="frame__hang">
            <div className="frame__pic">
              <span className="frame__mount">
                <Photo picture={picture('lounge')} sizes="(max-width: 900px) 1px, 380px" decorative />
              </span>
              <Photo picture={picture('frame')} sizes="(max-width: 900px) 1px, 420px" className="frame__gilt" decorative />
            </div>
          </div>
        </div>
      </div>
      <div className="faq__list" data-faq>
        {faq(lang).map((f, i) => (
          <details key={f.question} open={i === 0}>
            <summary>
              <h3>{f.question}</h3>
              <span className="faq__mark">
                <Icon name="chevron" />
              </span>
            </summary>
            <p>
              <Answer lang={lang}>{f.answer}</Answer>
            </p>
          </details>
        ))}
        <p className="faq__more">
          {t('faq.more')}{' '}
          <a className="oval oval--ink oval--small" href="#contact">
            <span>{t('faq.button')}</span>
          </a>
        </p>
      </div>
    </section>
  );
}
