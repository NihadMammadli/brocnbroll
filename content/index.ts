import images from './images.json';
import site from './site.json';
import { inLang, LANGUAGES, parseAllergens, parsePrice, type Lang } from './registry.mjs';
import { media, mediaFilm } from '@/lib/paths';

export type { Lang };
/** What brocnbroll.be shows by itself. It comes first wherever the languages are listed. */
export const DEFAULT = LANGUAGES.find((l) => l.root === '/')!.code;
export const LANGS = [DEFAULT, ...LANGUAGES.map((l) => l.code).filter((l) => l !== DEFAULT)];
export const language = (lang: Lang) => LANGUAGES.find((l) => l.code === lang)!;
const per = (key: 'locale' | 'root') => Object.fromEntries(LANGUAGES.map((l) => [l.code, l[key]])) as Record<Lang, string>;
/** What goes in lang="" and hreflang="", and where each language lives. */
export const LOCALE = per('locale');
export const ROOT = per('root');

type Entry = Partial<Record<Lang | 'all', string>>;
const TEXT = site.text as Record<string, Entry>;

/** Every word on the page comes through here. An empty text falls back to English. */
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
  /** of: a wine is sold by the glass and by the bottle */
  prices: { size: string; amount: number; label: string; of?: 'glass' | 'bottle' }[];
  allergens: string[];
  picture: Picture | null;
  film?: string;
  home: string;
};
export type Section = { id: string; name: string; side: 'food' | 'drinks' | 'wine'; icon: string; note: string; dishes: Dish[] };

/** A field of a row in this language, or in English when that cell is empty. */
const say = (row: object, field: string, lang: Lang) => {
  const r = row as Record<string, string>;
  return r[inLang(field, lang)] || r[inLang(field, 'en')] || '';
};

/** A dish whose picture has a short film: it plays once, then rests on the picture. */
const FILMS: Record<string, string> = { 'stew-pour': 'stew.mp4' };

export function menu(lang: Lang): Section[] {
  const money = new Intl.NumberFormat(language(lang).money, { style: 'currency', currency: 'EUR' });
  const t = words(lang);
  const of = (size: string) => (size === 'glass' || size === 'bottle' ? { size: t(`wine.${size}`), of: size } : null);
  return site.sections
    .map((s) => ({
      id: slug(s.en),
      name: say(s, '', lang),
      side: s.side as Section['side'],
      icon: s.icon,
      note: say(s, 'note', lang),
      dishes: site.menu
        .filter((m) => m.section === s.en)
        .map((m) => ({
          id: slug(m.en),
          name: say(m, '', lang),
          text: say(m, 'text', lang),
          prices: (parsePrice(m.price) ?? []).map((p: { size: string; amount: number }) => ({ ...p, ...of(p.size), label: money.format(p.amount) }) as Dish['prices'][number]),
          allergens: parseAllergens(m.allergens),
          /* "Ardennes" alone says nothing to a search for pictures */
          picture: m.picture ? picture(m.picture, s.en === 'Burgers' ? `${say(m, '', lang)}, ${say(s, '', lang)}` : say(m, '', lang)) : null,
          film: FILMS[m.picture] && mediaFilm(FILMS[m.picture]),
          home: m.home,
        })),
    }))
    .filter((s) => s.dishes.length);
}

/** The names in the bar of the menu page and on the drinks card: the wine card is one of them. */
export type Name = Pick<Section, 'id' | 'name' | 'icon' | 'side'>;
export function labels(lang: Lang): Name[] {
  const all = menu(lang);
  const wine: Name = { id: 'wine', name: words(lang)('wine.name'), icon: 'wine', side: 'wine' };
  const first = all.findIndex((s) => s.side === 'wine');
  return all.flatMap((s, i): Name[] => (s.side !== 'wine' ? [{ id: s.id, name: s.name, icon: s.icon, side: s.side }] : i === first ? [wine] : []));
}

/** The lowest price of a glass and of a bottle of wine. */
export function winePrices(lang: Lang) {
  const all = menu(lang).filter((s) => s.side === 'wine').flatMap((s) => s.dishes.flatMap((d) => d.prices));
  const low = (of: 'glass' | 'bottle') => all.filter((p) => p.of === of).sort((a, b) => a.amount - b.amount)[0]?.label ?? '';
  return { glass: low('glass'), bottle: low('bottle') };
}

export const faq = (lang: Lang) => site.faq.map((f) => ({ question: say(f, '', lang), answer: say(f, 'text', lang) }));

export const allergens = (lang: Lang) => site.allergens.map((a) => ({ no: a.no, name: say(a, '', lang) }));
export const hours = site.hours;

export const house = (lang: Lang) =>
  site.house.flatMap((h) => {
    const pic = picture(h.picture, say(h, 'alt', lang));
    return pic ? [{ title: say(h, '', lang), text: say(h, 'text', lang), frame: h.frame, picture: pic }] : [];
  });

/* ---------------------------------------------------------------- contact */
export function contact(lang: Lang) {
  const t = words(lang);
  const tiktok = t('contact.tiktok');
  const insta = t('contact.instagram');
  return {
    phone: t('contact.phone'),
    tel: `tel:${t('contact.phone').replace(/\s/g, '')}`,
    restaurant: { number: t('contact.restaurant'), tel: `tel:${t('contact.restaurant').replace(/\s/g, '')}` },
    /** Lightspeed's number for the restaurant, read from the booking link */
    merchant: t('contact.bookingUrl').match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/)?.[0] ?? '',
    whatsapp: { number: t('contact.whatsapp'), tel: `tel:${t('contact.whatsapp').replace(/\s/g, '')}`, url: `https://wa.me/${t('contact.whatsapp').replace(/\D/g, '')}` },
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
