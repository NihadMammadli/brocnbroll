import images from './images.json';
import site from './site.json';
import { parseAllergens, parsePrice } from './registry.mjs';
import { media, mediaFilm } from '@/lib/paths';

export type Lang = 'en' | 'nl';
export const LANGS: Lang[] = ['en', 'nl'];
/** What goes in lang="" and hreflang="", and where each language lives. */
export const LOCALE = { en: 'en', nl: 'nl-BE' } as const;
export const ROOT = { en: '/', nl: '/nl-be/' } as const;
export const OTHER = { en: 'nl', nl: 'en' } as const;

type Entry = { en?: string; nl?: string; all?: string };
const TEXT = site.text as Record<string, Entry>;

/** Every word on the page comes through here. An empty Dutch text falls back to English. */
export function words(lang: Lang) {
  return (path: string, fill?: Record<string, string | number>) => {
    const e = TEXT[path];
    if (!e) throw new Error(`content: there is no text called "${path}"`);
    const v = e.all ?? (e[lang] || e.en) ?? '';
    return fill ? v.replace(/\{(\w+)\}/g, (m, k) => String(fill[k] ?? m)) : v;
  };
}
export type Words = ReturnType<typeof words>;

/* --------------------------------------------------------------- pictures */
type Entry2 = { widths: number[]; width: number; height: number; blur?: string };
export type Picture = { src: string; srcSet?: string; width: number; height: number; blur?: string; alt: string };

/** By name (cut by `npm run images`) or by full link (uploaded by the client). */
export function picture(name: string, alt = ''): Picture | null {
  if (/^https:\/\//.test(name)) return { src: name, width: 1200, height: 1600, alt };
  const e = (images as Record<string, Entry2>)[name];
  if (!e) return null;
  return {
    src: media(`${name}-${e.widths.at(-1)}.webp`),
    srcSet: e.widths.length > 1 ? e.widths.map((w) => `${media(`${name}-${w}.webp`)} ${w}w`).join(', ') : undefined,
    width: e.width,
    height: e.height,
    blur: e.blur,
    alt,
  };
}

/* ------------------------------------------------------------------- menu */
const slug = (s: string) => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export type Dish = {
  id: string;
  name: string;
  text: string;
  prices: { size: string; amount: number; label: string }[];
  allergens: string[];
  picture: Picture | null;
  film?: string;
  home: string;
};
export type Section = { id: string; name: string; side: 'food' | 'drinks'; note: string; dishes: Dish[] };

export function menu(lang: Lang): Section[] {
  const pick = (en: string, nl: string) => (lang === 'nl' && nl) || en;
  const money = new Intl.NumberFormat(lang === 'en' ? 'en-IE' : 'nl-BE', { style: 'currency', currency: 'EUR' });
  return site.sections
    .map((s) => ({
      id: slug(s.en),
      name: pick(s.en, s.nl),
      side: s.side as 'food' | 'drinks',
      note: pick(s.noteEn, s.noteNl),
      dishes: site.menu
        .filter((m) => m.section === s.en)
        .map((m) => ({
          id: slug(m.en),
          name: pick(m.en, m.nl),
          text: pick(m.textEn, m.textNl),
          prices: (parsePrice(m.price) ?? []).map((p: { size: string; amount: number }) => ({ ...p, label: money.format(p.amount) })),
          allergens: parseAllergens(m.allergens),
          picture: m.picture ? picture(m.picture) : null,
          film: film(m.picture),
          home: m.home,
        })),
    }))
    .filter((s) => s.dishes.length);
}

export const allergens = (lang: Lang) => site.allergens.map((a) => ({ no: a.no, name: a[lang] }));
export const hours = site.hours;

export const house = (lang: Lang) =>
  site.house.flatMap((h) => {
    const pic = picture(h.picture, lang === 'nl' ? h.altNl : h.altEn);
    return pic ? [{ title: h[lang], text: lang === 'nl' ? h.textNl : h.textEn, picture: pic }] : [];
  });

/** The single photographs: 'mission', 'mussels', 'visit', 'close'. null when there is none. */
export function photo(lang: Lang, place: string) {
  const p = site.photos.find((x) => x.place === place);
  return p?.picture ? picture(p.picture, lang === 'nl' ? p.altNl : p.altEn) : null;
}

/** A dish whose picture has a short film: it plays once, then rests on the picture. */
const FILMS: Record<string, string> = { 'stew-pour': 'stew.mp4', 'beer-pour': 'beer.mp4' };
export const film = (name: string) => (FILMS[name] ? mediaFilm(FILMS[name]) : undefined);

/* ---------------------------------------------------------------- contact */
export function contact(lang: Lang) {
  const t = words(lang);
  const tiktok = t('contact.tiktok');
  const insta = t('contact.instagram');
  return {
    phone: t('contact.phone'),
    tel: `tel:${t('contact.phone').replace(/\s/g, '')}`,
    email: t('contact.email'),
    book: t('contact.bookingUrl'),
    maps: t('address.mapsUrl'),
    embed: `https://www.google.com/maps?q=${encodeURIComponent(`${t('brand.name')}, ${t('address.street')}, ${t('address.postcode')} ${t('address.city')}`)}&z=17&output=embed`,
    street: t('address.street'),
    town: `${t('address.postcode')} ${t('address.city')}`,
    social: [
      insta && { name: 'Instagram', handle: `@${insta}`, url: `https://www.instagram.com/${insta}/` },
      tiktok && { name: 'TikTok', handle: `@${tiktok}`, url: `https://www.tiktok.com/@${tiktok}` },
    ].filter(Boolean) as { name: string; handle: string; url: string }[],
  };
}
