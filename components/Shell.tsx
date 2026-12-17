import type { Metadata, Viewport } from 'next';
import { Courier_Prime, Pinyon_Script, Voltaire } from 'next/font/google';
import { contact, language, LANGS, LOCALE, ROOT, words, type Lang } from '@/content';
import { NOINDEX, SITE_URL, asset, media } from '@/lib/paths';
import { Foot } from './Foot';
import { Header } from './Header';

/* the capitals of the printed menu, the handwriting of the logo, the typewriter of the bar card */
const deco = Voltaire({ weight: '400', subsets: ['latin', 'latin-ext'], display: 'swap', variable: '--font-deco' });
const hand = Pinyon_Script({ weight: '400', subsets: ['latin', 'latin-ext'], display: 'swap', variable: '--font-hand' });
const type = Courier_Prime({ weight: ['400', '700'], subsets: ['latin', 'latin-ext'], display: 'swap', variable: '--font-type' });

/**
 * Before the first paint: .motion when the visitor welcomes it, and .arrive when this
 * is also their first page here, so that the doors are what they see first. Both are
 * taken back if the bundle never comes.
 */
const MOTION = `(function(){try{var d=document.documentElement,c=d.classList;if(!matchMedia('(prefers-reduced-motion: no-preference)').matches)return;c.add('motion');if(document.currentScript.dataset.page==='home'&&!location.hash&&!sessionStorage.getItem('arrived'))c.add('arrive');setTimeout(function(){if(!d.dataset.ready)c.remove('motion','arrive')},4000)}catch(e){}})()`;

export const viewport: Viewport = { themeColor: '#4b1213', colorScheme: 'light' };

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
    <html lang={LOCALE[lang]} className={`${deco.variable} ${hand.variable} ${type.variable}`} style={{ '--paper': `url(${media('wallpaper-760.webp')})` } as React.CSSProperties} suppressHydrationWarning>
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
          book={{ href: c.book, label: t('nav.book') }}
          tel={{ href: c.tel, label: c.phone }}
          langs={LANGS.map((l) => ({ code: l, hrefLang: LOCALE[l], href: asset(`${ROOT[l]}${page === 'menu' ? 'menu/' : ''}`), name: language(l).own, current: l === lang }))}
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

