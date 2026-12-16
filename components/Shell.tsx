import type { Metadata, Viewport } from 'next';
import { Jost, Viaoda_Libre } from 'next/font/google';
import { contact, LANGS, LOCALE, ROOT, words, type Lang } from '@/content';
import { NOINDEX, SITE_URL, asset, media } from '@/lib/paths';
import { Foot } from './Foot';
import { Header } from './Header';

/* headings with the thick and thin strokes of the wordmark; a clear sans from the same years for reading */
const display = Viaoda_Libre({ weight: '400', subsets: ['latin', 'latin-ext'], display: 'swap', variable: '--font-display' });
const text = Jost({ weight: ['400', '500'], subsets: ['latin', 'latin-ext'], display: 'swap', variable: '--font-text' });

/**
 * Before the first paint: .motion when the visitor welcomes it, and .arrive when
 * this is also their first page here, so that the doors are what they see first.
 * Both are taken back if the code never comes.
 */
const MOTION = `(function(){try{var d=document.documentElement,c=d.classList;if(!matchMedia('(prefers-reduced-motion: no-preference)').matches)return;c.add('motion');if(document.currentScript.dataset.page==='home'&&!location.hash&&!sessionStorage.getItem('arrived'))c.add('arrive');setTimeout(function(){if(!d.dataset.ready)c.remove('motion','arrive')},4000)}catch(e){}})()`;

export const viewport: Viewport = { themeColor: '#1a0c0c', colorScheme: 'light' };

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  formatDetection: { telephone: false, email: false, address: false },
  ...(NOINDEX && { robots: { index: false, follow: false } }),
};

export function Shell({ lang, page, children }: { lang: Lang; page: 'home' | 'menu' | 'none'; children: React.ReactNode }) {
  const t = words(lang);
  const c = contact(lang);
  const root = ROOT[lang];
  const at = (hash: string) => asset(`${root}${hash}`);
  return (
    <html lang={LOCALE[lang]} className={`${display.variable} ${text.variable}`} style={{ '--damask': `url(${media('paper-940.webp')})` } as React.CSSProperties} suppressHydrationWarning>
      <head>
        <script data-page={page} dangerouslySetInnerHTML={{ __html: MOTION }} />
      </head>
      <body data-page={page}>
        <a className="skip" href="#main">
          {t('a11y.skip')}
        </a>
        <Header
          root={page === 'home' ? `${asset(root)}#top` : asset(root)}
          links={[
            { href: at('#house'), label: t('nav.house') },
            { href: at('#burgers'), label: t('nav.burgers') },
            { href: at('#bar'), label: t('nav.bar') },
            { href: at('#visit'), label: t('nav.visit') },
            { href: asset(`${root}menu/`), label: t('nav.menu') },
          ]}
          book={{ href: c.book, label: t('nav.book'), short: t('nav.bookShort') }}
          tel={{ href: c.tel, label: c.phone }}
          langs={LANGS.map((l) => ({ code: l, hrefLang: LOCALE[l], href: asset(`${ROOT[l]}${page === 'menu' ? 'menu/' : ''}`), name: l === 'en' ? 'English' : 'Nederlands', current: l === lang }))}
          ui={{ nav: t('a11y.nav'), home: t('a11y.home'), open: t('a11y.openMenu'), close: t('a11y.closeMenu'), language: t('a11y.language') }}
        />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Foot lang={lang} />
      </body>
    </html>
  );
}

