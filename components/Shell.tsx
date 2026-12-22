import fs from 'node:fs';
import type { Metadata, Viewport } from 'next';
import { Courier_Prime, Pinyon_Script, Voltaire } from 'next/font/google';
import { contact, language, LANGS, LOCALE, ROOT, words, type Lang } from '@/content';
import { NOINDEX, SITE_URL, asset, media } from '@/lib/paths';
import { ArtDefs } from './ArtDefs';
import { Booking } from './Booking';
import { Foot } from './Foot';
import { Header } from './Header';

/* the capitals of the printed menu, the handwriting of the logo, the typewriter of the bar card */
const deco = Voltaire({ weight: '400', subsets: ['latin'], display: 'swap', variable: '--font-deco' });
const hand = Pinyon_Script({ weight: '400', subsets: ['latin'], display: 'swap', variable: '--font-hand' });
const type = Courier_Prime({ weight: ['400', '700'], subsets: ['latin'], display: 'swap', variable: '--font-type' });

/**
 * Before the first paint: .motion when motion is welcome, and .arrive when somebody has
 * just come to the home page (or reloads it), so that the closed doors are what they see
 * first. Not for a visitor who comes back from the menu or changes the language. Both
 * are taken back if the bundle never comes.
 */
const MOTION = `(function(){try{var d=document.documentElement;if(!matchMedia('(prefers-reduced-motion: no-preference)').matches)return;d.classList.add('motion');var n=(performance.getEntriesByType('navigation')[0]||{}).type;if(document.currentScript.dataset.page==='home'&&(!location.hash||location.hash==='#top')&&(n==='reload'||n!=='back_forward'&&document.referrer.indexOf(location.origin+'/')!==0))d.classList.add('arrive');setTimeout(function(){if(!d.dataset.ready)d.classList.remove('motion','arrive')},4000)}catch(e){}})()`;

/* the boards of the doors are the first thing anybody sees and only 2 KB: they travel in the page */
const BOARDS = `url(data:image/webp;base64,${fs.readFileSync('public/img/boards-238.webp').toString('base64')})`;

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
    <html lang={LOCALE[lang]} className={`${deco.variable} ${hand.variable} ${type.variable}`} suppressHydrationWarning>
      <head>
        <script data-page={page} dangerouslySetInnerHTML={{ __html: MOTION }} />
      </head>
      {/* not on <html>: the 2 KB of the boards would push the charset out of the first 1024 bytes */}
      <body data-page={page} style={{ ...(page === 'home' && { '--boards': BOARDS }), '--paper': `url(${media('wallpaper-760.webp')})` } as React.CSSProperties}>
        <ArtDefs />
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
        <Booking merchant={c.merchant} url={c.book} />
      </body>
    </html>
  );
}

