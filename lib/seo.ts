import type { Metadata } from 'next';
import { contact, DEFAULT, faq, hours, language, LANGS, LOCALE, menu, picture, ROOT, words, type Lang } from '@/content';
import { absolute, absoluteMedia } from './paths';

export type Page = 'home' | 'menu';
export const PAGES: Page[] = ['home', 'menu'];
export const pagePath = (lang: Lang, page: Page) => `${ROOT[lang]}${page === 'menu' ? 'menu/' : ''}`;

/** The picture that goes with a link in WhatsApp, Facebook and the rest. */
const CARD = { home: absolute('/og.jpg'), menu: absolute('/og-menu.jpg') };
/** Every language a page exists in. Dutch answers for nl as well as nl-BE. */
export const alternates = (page: Page) => Object.fromEntries(LANGS.flatMap((l) => [LOCALE[l], ...(language(l).also ?? [])].map((code) => [code, absolute(pagePath(l, page))])));

export function pageMetadata(lang: Lang, page: Page): Metadata {
  const t = words(lang);
  const title = t(page === 'home' ? 'seo.homeTitle' : 'seo.menuTitle');
  const description = t(page === 'home' ? 'seo.homeText' : 'seo.menuText');
  const url = absolute(pagePath(lang, page));
  const alt = page === 'home' ? t('brand.name') : title;
  return {
    title,
    description,
    applicationName: t('brand.name'),
    alternates: { canonical: url, languages: { ...alternates(page), 'x-default': absolute(pagePath(DEFAULT, page)) } },
    openGraph: {
      type: 'website',
      url,
      siteName: t('brand.name'),
      locale: language(lang).og,
      alternateLocale: LANGS.filter((l) => l !== lang).map((l) => language(l).og),
      title,
      description,
      images: [{ url: CARD[page], width: 1200, height: 630, type: 'image/jpeg', alt }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [{ url: CARD[page], alt }] },
  };
}

/* ------------------------------------------------------- for the machines */
const RESTAURANT = absolute('/#restaurant');
const WEBSITE = absolute('/#website');
/** The largest file of a picture, as a full address. */
const file = (name: string) => {
  const src = picture(name)?.src;
  return src && absoluteMedia(src.split('/').at(-1)!);
};

/**
 * The restaurant, for Google's panel and for maps. Only what is true and confirmed:
 * no ratings from elsewhere, and the price range is read from the menu itself.
 */
function restaurant(lang: Lang) {
  const t = words(lang);
  const c = contact(lang);
  const [latitude, longitude] = t('address.geo').split(',').map(Number);
  const mains = menu(lang).filter((s) => ['burgers', 'fish-seafood', 'main-courses'].includes(s.id)).flatMap((s) => s.dishes.flatMap((d) => d.prices.map((p) => p.amount)));
  return {
    '@type': 'Restaurant',
    '@id': RESTAURANT,
    name: t('brand.name'),
    description: t('seo.homeText'),
    url: absolute('/'),
    logo: absolute('/icon-512.png'),
    image: [CARD.home, ...['room-wide', 'mussels-natural', 'stew-pour', 'terrace'].map(file)].filter(Boolean),
    telephone: c.restaurant.number,
    email: c.email,
    servesCuisine: ['Belgian', 'Burgers', 'Seafood'],
    priceRange: `€${Math.min(...mains)} - €${Math.max(...mains)}`,
    currenciesAccepted: 'EUR',
    address: { '@type': 'PostalAddress', streetAddress: c.street, postalCode: t('address.postcode'), addressLocality: t('address.city'), addressCountry: 'BE' },
    geo: { '@type': 'GeoCoordinates', latitude, longitude },
    hasMap: c.maps,
    openingHoursSpecification: hours.filter((h) => h.open).map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: `https://schema.org/${h.day}`, opens: h.open, closes: h.close })),
    acceptsReservations: true,
    potentialAction: {
      '@type': 'ReserveAction',
      target: { '@type': 'EntryPoint', urlTemplate: c.book, actionPlatform: ['https://schema.org/DesktopWebPlatform', 'https://schema.org/MobileWebPlatform'] },
      result: { '@type': 'FoodEstablishmentReservation', name: t('nav.book') },
    },
    hasMenu: absolute(pagePath(lang, 'menu')),
    sameAs: c.social.map((s) => s.url),
  };
}

const website = (lang: Lang) => ({
  '@type': 'WebSite',
  '@id': WEBSITE,
  url: absolute('/'),
  name: words(lang)('brand.name'),
  inLanguage: LANGS.map((l) => LOCALE[l]),
  publisher: { '@id': RESTAURANT },
});

function webpage(lang: Lang, page: Page) {
  const m = pageMetadata(lang, page);
  const url = absolute(pagePath(lang, page));
  return { '@type': 'WebPage', '@id': `${url}#page`, url, name: m.title, description: m.description, inLanguage: LOCALE[lang], isPartOf: { '@id': WEBSITE }, about: { '@id': RESTAURANT }, primaryImageOfPage: { '@type': 'ImageObject', url: CARD[page], width: 1200, height: 630 } };
}

/** The questions, with the links in the answers spelled out. */
function questions(lang: Lang) {
  const c = contact(lang);
  const fill: Record<string, string> = { '{book}': `<a href="${c.book}">${words(lang)('faq.book')}</a>`, '{phone}': c.whatsapp.number, '{whatsapp}': `<a href="${c.whatsapp.url}">WhatsApp</a>` };
  return faq(lang).map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer.replace(/\{\w+\}/g, (m) => fill[m] ?? m) } }));
}

export const restaurantLd = (lang: Lang) => ({ '@context': 'https://schema.org', '@graph': [restaurant(lang), website(lang), { ...webpage(lang, 'home'), '@type': ['WebPage', 'FAQPage'], mainEntity: questions(lang) }] });

export function menuLd(lang: Lang) {
  const t = words(lang);
  const url = absolute(pagePath(lang, 'menu'));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { ...restaurant(lang), hasMenu: { '@id': `${url}#menu` } },
      website(lang),
      { ...webpage(lang, 'menu'), breadcrumb: { '@id': `${url}#path` }, mainEntity: { '@id': `${url}#menu` } },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#path`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t('brand.name'), item: absolute(ROOT[lang]) },
          { '@type': 'ListItem', position: 2, name: t('nav.menu'), item: url },
        ],
      },
      {
        '@type': 'Menu',
        '@id': `${url}#menu`,
        name: t('seo.menuTitle'),
        inLanguage: LOCALE[lang],
        url,
        hasMenuSection: menu(lang).map((s) => ({
          '@type': 'MenuSection',
          name: s.name,
          url: `${url}#${s.id}`,
          ...(s.note && { description: s.note }),
          hasMenuItem: s.dishes.map((d) => {
            const image = d.picture && /^https/.test(d.picture.src) ? d.picture.src : d.picture && absoluteMedia(d.picture.src.split('/').at(-1)!);
            return {
              '@type': 'MenuItem',
              name: d.name,
              ...(d.text && { description: d.text }),
              ...(image && { image }),
              offers: d.prices.map((p) => ({ '@type': 'Offer', price: p.amount.toFixed(2), priceCurrency: 'EUR', ...(p.size && { name: p.size }) })),
            };
          }),
        })),
      },
    ],
  };
}
