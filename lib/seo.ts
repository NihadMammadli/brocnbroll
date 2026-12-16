import type { Metadata } from 'next';
import { contact, hours, LANGS, LOCALE, menu, ROOT, words, type Lang } from '@/content';
import { absolute } from './paths';

type Page = 'home' | 'menu';
export const pagePath = (lang: Lang, page: Page) => `${ROOT[lang]}${page === 'menu' ? 'menu/' : ''}`;
const ogImage = absolute('/og.jpg');

export function pageMetadata(lang: Lang, page: Page): Metadata {
  const t = words(lang);
  const title = t(page === 'home' ? 'seo.homeTitle' : 'seo.menuTitle');
  const description = t(page === 'home' ? 'seo.homeText' : 'seo.menuText');
  const url = absolute(pagePath(lang, page));
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { ...Object.fromEntries(LANGS.map((l) => [LOCALE[l], absolute(pagePath(l, page))])), 'x-default': absolute(pagePath('en', page)) },
    },
    openGraph: { type: 'website', url, siteName: t('brand.name'), locale: lang === 'en' ? 'en_GB' : 'nl_BE', title, description, images: [{ url: ogImage, width: 1200, height: 630, type: 'image/jpeg', alt: t('brand.name') }] },
    twitter: { card: 'summary_large_image', title, description, images: [ogImage] },
  };
}

/** Only what is true and confirmed: no ratings, no price range. */
export function restaurantLd(lang: Lang) {
  const t = words(lang);
  const c = contact(lang);
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': absolute('/#restaurant'),
    name: t('brand.name'),
    description: t('seo.homeText'),
    url: absolute(ROOT[lang]),
    image: ogImage,
    telephone: c.phone,
    email: c.email,
    servesCuisine: ['Belgian', 'Burgers', 'Seafood'],
    acceptsReservations: c.book,
    hasMenu: absolute(pagePath(lang, 'menu')),
    hasMap: c.maps,
    address: { '@type': 'PostalAddress', streetAddress: c.street, postalCode: t('address.postcode'), addressLocality: t('address.city'), addressCountry: 'BE' },
    openingHoursSpecification: hours.filter((h) => h.open).map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: `https://schema.org/${h.day}`, opens: h.open, closes: h.close })),
    sameAs: c.social.map((s) => s.url),
  };
}

export function menuLd(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    name: words(lang)('seo.menuTitle'),
    inLanguage: LOCALE[lang],
    url: absolute(pagePath(lang, 'menu')),
    hasMenuSection: menu(lang).map((s) => ({
      '@type': 'MenuSection',
      name: s.name,
      hasMenuItem: s.dishes.map((d) => ({
        '@type': 'MenuItem',
        name: d.name,
        ...(d.text && { description: d.text }),
        offers: d.prices.map((p) => ({ '@type': 'Offer', price: p.amount.toFixed(2), priceCurrency: 'EUR', ...(p.size && { name: p.size }) })),
      })),
    })),
  };
}
