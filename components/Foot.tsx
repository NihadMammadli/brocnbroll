import { contact, language, LANGS, LOCALE, ROOT, words, type Lang } from '@/content';
import { asset } from '@/lib/paths';
import { Art } from './Art';

export function Foot({ lang }: { lang: Lang }) {
  const t = words(lang);
  const c = contact(lang);
  return (
    <footer className="foot">
      <Art name="wordmark" className="foot__word" label={t('brand.name')} />
      <p>
        {c.street}
        <br />
        {c.town}
      </p>
      <p>
        <a href={c.restaurant.tel}>{c.restaurant.number}</a>
        <br />
        <a href={`mailto:${c.email}`}>{c.email}</a>
      </p>
      <p>
        {c.social.map((s) => (
          <a key={s.name} href={s.url} target="_blank" rel="noopener">
            {s.name}
          </a>
        ))}
      </p>
      <p>
        <a href={asset(`${ROOT[lang]}menu/`)}>{t('nav.menu')}</a>
        <a href={asset(`${ROOT[lang]}#faq`)}>{t('nav.faq')}</a>
        <a href={asset(`${ROOT[lang]}#contact`)}>{t('nav.contact')}</a>
      </p>
      <p>
        {LANGS.filter((l) => l !== lang).map((l) => (
          <a key={l} href={asset(ROOT[l])} hrefLang={LOCALE[l]} lang={LOCALE[l]}>
            {language(l).own}
          </a>
        ))}
      </p>
      {t('footer.legal') && <p className="foot__legal">{t('footer.legal')}</p>}
      {t('footer.credit') && (
        <p className="foot__credit">
          <a href="https://damla-group.com" target="_blank" rel="noopener">
            {t('footer.credit')}
          </a>
        </p>
      )}
    </footer>
  );
}
