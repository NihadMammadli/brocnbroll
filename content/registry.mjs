/**
 * The content registry: the one place that knows what the client's workbook
 * contains. `content:export` builds the spreadsheet from it, `content:update`
 * reads the spreadsheet back through it, and `content:check` validates
 * content/site.json against it. Add a field here and all three follow.
 *
 * Every text exists in every language below. `same: true` marks a value that is
 * identical in all of them (an email, a link): it has one cell.
 * `help` is what the client reads while editing, so write it for a restaurant
 * owner, not for a developer.
 */

/**
 * The languages of the site, English first: an empty cell falls back to it. The one
 * whose root is / is what a visitor gets at brocnbroll.be.
 * locale: lang and hreflang. also: other hreflangs it serves (Dutch is written for
 * Flanders, but guests from the Netherlands read it too). money: how prices are written. own: what it calls itself.
 * A new language is a line here, its columns in the workbook, and a folder in app/.
 */
export const LANGUAGES = [
  { code: 'en', name: 'English', own: 'English', locale: 'en', money: 'en-IE', og: 'en_GB', root: '/en/' },
  { code: 'nl', name: 'Dutch', own: 'Nederlands', locale: 'nl-BE', also: ['nl'], money: 'nl-BE', og: 'nl_BE', root: '/' },
  { code: 'fr', name: 'French', own: 'Français', locale: 'fr', money: 'fr-BE', og: 'fr_BE', root: '/fr/' },
  { code: 'es', name: 'Spanish', own: 'Español', locale: 'es', money: 'es-ES', og: 'es_ES', root: '/es/' },
];
/** The column of a text in a language: ('', 'nl') → nl, ('text', 'nl') → textNl. */
export const inLang = (field, code) => (field ? field + code[0].toUpperCase() + code.slice(1) : code);
/** The same column once per language. */
const each = (field, header, rest) => LANGUAGES.map((l) => ({ ...rest, ...(l.code !== 'en' && rest.others), key: inLang(field, l.code), header: header.replace('{language}', l.name) }));

/** since: 2 marks what came on 21 December 2026 (questions, form, wine card): a workbook from before then does not have it. */
const STARS = 'Words between *stars* are written in the curly handwriting of your logo.';

export const TEXT = [
  { group: 'The restaurant' },
  { path: 'brand.name', label: 'Restaurant name', same: true, help: 'Used by Google and in the browser tab. The logo itself is a drawing.' },
  { path: 'brand.line', label: 'Line under the logo', help: 'As on your printed menu.' },

  { group: 'How people reach you' },
  { path: 'contact.phone', label: 'Phone number', help: 'At the top of the page and under Visit. Each language can show its own number.' },
  { since: 2, path: 'contact.restaurant', label: 'Phone number of the restaurant', same: true, help: 'At the bottom of every page, and for Google.' },
  { since: 2, path: 'contact.whatsapp', label: 'WhatsApp number', same: true, help: 'Used in the questions and answers, also for calls.' },
  { path: 'contact.email', label: 'Email address', same: true },
  { path: 'contact.bookingUrl', label: 'Online booking link', same: true, help: 'Every "Book a table" button opens this booking, in a window on the site itself.' },
  { path: 'contact.instagram', label: 'Instagram username', same: true, help: 'Without the @.' },
  { path: 'contact.tiktok', label: 'TikTok username', same: true, required: false, help: 'Without the @.' },
  { path: 'address.street', label: 'Street and number', same: true },
  { path: 'address.postcode', label: 'Postcode', same: true },
  { path: 'address.city', label: 'City' },
  { path: 'address.geo', label: 'Place on the map', same: true, help: 'Latitude and longitude, for Google and for navigation. Only changes if you move.' },
  { path: 'address.mapsUrl', label: 'Google Maps link', same: true, help: 'Open your restaurant in Google Maps, press Share and paste the link here.' },

  { group: 'The bar at the top of every page' },
  { path: 'nav.house', label: 'Link: the house' },
  { path: 'nav.burgers', label: 'Link: burgers' },
  { path: 'nav.bar', label: 'Link: the bar' },
  { path: 'nav.visit', label: 'Link: visit' },
  { path: 'nav.menu', label: 'Link: menu' },
  { path: 'nav.book', label: 'Text on the booking button' },
  { since: 2, path: 'nav.faq', label: 'Link at the bottom: questions' },
  { since: 2, path: 'nav.contact', label: 'Link at the bottom: contact form' },

  { group: 'First screen: the doors' },
  { path: 'hero.title', label: 'Main sentence', multiline: true, emphasis: true, help: `Appears when the doors open. Google reads this first. ${STARS}` },
  { path: 'hero.cue', label: 'Words that invite people in', help: 'With an arrow, at the bottom of the first screen.' },

  { group: 'The house (the wall with the frames)' },
  { path: 'house.title', label: 'Heading', emphasis: true, help: STARS },
  { path: 'house.missionTitle', label: 'Second heading', emphasis: true },
  { path: 'house.mission', label: 'Text under the second heading', multiline: true },

  { group: 'Burgers' },
  { path: 'burgers.title', label: 'Heading', emphasis: true },
  { path: 'burgers.note', label: 'Note about buns and cooking', multiline: true },

  { group: 'Favourite dishes' },
  { path: 'classics.title', label: 'Heading', emphasis: true },
  { path: 'classics.text', label: 'Text', multiline: true },
  { path: 'classics.mussels', label: 'Heading above the mussels', help: 'The mussels themselves come from the Menu sheet.' },
  { path: 'classics.musselsNote', label: 'Note about the mussels', required: false },
  { path: 'classics.button', label: 'Text on the button to the menu' },

  { group: 'The bar' },
  { path: 'bar.claim', label: 'The very large words in the beer', help: 'From the chalkboard at your door. Keep it short.' },
  { path: 'bar.title', label: 'Heading', emphasis: true },
  { path: 'bar.text', label: 'Text', multiline: true },
  { path: 'bar.button', label: 'Text on the button to the drinks' },

  { group: 'The wine card' },
  { since: 2, path: 'wine.title', label: 'Heading', emphasis: true, help: 'The wines themselves come from the Menu sheet.' },
  { since: 2, path: 'wine.name', label: 'Short name', help: 'In the bar of the menu page and on the drinks card.' },
  { since: 2, path: 'wine.text', label: 'Line on the home page', help: '{glass} and {bottle} are the lowest prices, filled in by the site.' },
  { since: 2, path: 'wine.button', label: 'Text on the button to the wine card' },
  { since: 2, path: 'wine.glass', label: 'Word for a glass' },
  { since: 2, path: 'wine.bottle', label: 'Word for a bottle' },

  { group: 'Visit' },
  { path: 'visit.title', label: 'Heading', emphasis: true },
  { path: 'visit.text', label: 'How to find you', multiline: true },
  { path: 'visit.hours', label: 'Word above the opening hours' },
  { path: 'visit.address', label: 'Word above the address' },
  { path: 'visit.contact', label: 'Word above phone and email' },
  { path: 'visit.follow', label: 'Word above Instagram and TikTok' },
  { path: 'visit.booking', label: 'Note about reservations', required: false, multiline: true },
  { path: 'visit.openNow', label: 'When you are open', help: '{time} is filled in by the site.' },
  { path: 'visit.opensAt', label: 'When you open later today', help: '{time} is filled in by the site.' },
  { path: 'visit.opensOn', label: 'When you are closed', help: '{day} and {time} are filled in by the site.' },
  { path: 'visit.closed', label: 'Word for a closed day' },
  { path: 'visit.clock', label: 'Line under the cuckoo clock', help: '{time} is filled in by the site.' },
  { path: 'visit.mapButton', label: 'Text on the map button' },
  { path: 'visit.mapNote', label: 'Small print by the map button', required: false },
  { path: 'visit.mapsLink', label: 'Text on the link to Google Maps' },

  { group: 'Questions and answers' },
  { since: 2, path: 'faq.title', label: 'Heading', emphasis: true, help: 'The questions are on the Questions sheet.' },
  { since: 2, path: 'faq.book', label: 'Words of the booking link', help: 'Appear where an answer says {book}.' },
  { since: 2, path: 'faq.more', label: 'Line under the questions' },
  { since: 2, path: 'faq.button', label: 'Text on the button to the form' },

  { group: 'Contact form' },
  { since: 2, path: 'form.title', label: 'Heading', emphasis: true },
  { since: 2, path: 'form.text', label: 'Text beside the form', multiline: true },
  { since: 2, path: 'form.first', label: 'Field: name' },
  { since: 2, path: 'form.last', label: 'Field: surname' },
  { since: 2, path: 'form.phone', label: 'Field: phone number' },
  { since: 2, path: 'form.email', label: 'Field: email' },
  { since: 2, path: 'form.subject', label: 'Field: title' },
  { since: 2, path: 'form.message', label: 'Field: description' },
  { since: 2, path: 'form.optional', label: 'Word for a field that may stay empty' },
  { since: 2, path: 'form.send', label: 'Text on the button' },
  { since: 2, path: 'form.off', label: 'What it says while the form is not connected', multiline: true },
  { since: 2, path: 'form.mail', label: 'Link that opens the message as an email' },

  { group: 'Last screen: the closed doors' },
  { path: 'close.title', label: 'Heading', emphasis: true },
  { path: 'close.text', label: 'Line under it' },
  { path: 'footer.legal', label: 'Company name and VAT number', same: true, required: false, help: 'Belgian law asks for it on every business website. For example: Company BV · BE 0123.456.789' },
  { path: 'footer.credit', label: 'Small line at the bottom', required: false },

  { group: 'The menu page' },
  { path: 'menu.title', label: 'Heading', emphasis: true },
  { path: 'menu.food', label: 'Name of the food side' },
  { path: 'menu.drinks', label: 'Name of the drinks side' },
  { path: 'menu.filter', label: 'Allergen button' },
  { path: 'menu.filterHelp', label: 'Text inside the allergen panel', multiline: true },
  { path: 'menu.filterClear', label: 'Button that clears the allergens' },
  { path: 'menu.filterDone', label: 'Button that closes the allergen panel' },
  { path: 'menu.hidden', label: 'How many dishes are hidden', help: '{n} is filled in by the site.' },
  { path: 'menu.allergens', label: 'Heading above the allergen list' },
  { path: 'menu.advice', label: 'Advice under the allergen list', multiline: true },

  { group: 'For Google and for sharing' },
  { path: 'seo.homeTitle', label: 'Home: title in Google', help: 'Around 60 characters.' },
  { path: 'seo.homeText', label: 'Home: text in Google', multiline: true, help: 'Around 150 characters.' },
  { path: 'seo.menuTitle', label: 'Menu: title in Google' },
  { path: 'seo.menuText', label: 'Menu: text in Google', multiline: true },

  { group: 'Read aloud to blind visitors' },
  { path: 'a11y.skip', label: 'Skip link' },
  { path: 'a11y.home', label: 'Name of the logo link' },
  { path: 'a11y.nav', label: 'Name of the menu bar' },
  { path: 'a11y.openMenu', label: 'Open the menu on a phone' },
  { path: 'a11y.closeMenu', label: 'Close the menu on a phone' },
  { path: 'a11y.language', label: 'Name of the language switch' },
  { path: 'a11y.next', label: 'Next burger' },
  { path: 'a11y.previous', label: 'Previous burger' },
  { path: 'a11y.allergens', label: 'Word before allergen numbers' },
  { path: 'a11y.notFound', label: 'Page not found' },
  { path: 'a11y.notFoundButton', label: 'Back to the start' },
];

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const ICONS = ['', 'cocktails', 'mocktails', 'cider', 'wine', 'digestif', 'draft', 'bottled', 'spirits', 'soft', 'hot'];

export const SHEETS = [
  {
    key: 'hours', name: 'Opening hours', spare: 0,
    intro: 'One row per day. Write times as 13:00. Clear both times to show the day as closed. A closing time after midnight, such as 01:00, is fine.',
    columns: [
      { key: 'day', header: 'Day', required: true, width: 16, choices: DAYS },
      { key: 'open', header: 'Opens', width: 12, time: true },
      { key: 'close', header: 'Closes', width: 12, time: true },
    ],
  },
  {
    key: 'sections', name: 'Menu sections', spare: 6,
    intro: 'The headings of the menu, in the order they appear. The dishes are on the Menu sheet and use the English name to say where they belong.',
    columns: [
      ...each('', 'Section in {language}', { required: true, width: 24 }),
      { key: 'side', header: 'Food or drinks', required: true, width: 16, choices: ['food', 'drinks', 'wine'], help: 'wine = on the wine card.' },
      { key: 'icon', header: 'Drawing', width: 14, choices: ICONS.filter(Boolean), help: 'One of the drawings from your bar card. Drinks only.' },
      ...each('note', 'Note in {language}', { width: 52, wrap: true }),
    ],
  },
  {
    key: 'menu', name: 'Menu', spare: 25, freeze: 2,
    intro: 'One row is one dish or drink. Add a row for a new one, delete a row to remove one. If a name is the same in another language, leave that cell empty. Allergens are a legal statement: copy them from the kitchen, never guess.',
    columns: [
      { key: 'section', header: 'Section', required: true, width: 18, section: true, help: 'The English name from the Menu sections sheet.' },
      ...each('', 'Name in {language}', { required: true, width: 36, others: { required: false, help: 'Empty = the same as in English.' } }),
      ...each('text', 'Description in {language}', { width: 56, wrap: true }),
      { key: 'price', header: 'Price', required: true, width: 34, price: true, help: 'Just the number: 12.00. For sizes: 25cl 3.50 / 33cl 4.50. For wine: glass 5.00 / bottle 25.00. No € sign.' },
      { key: 'allergens', header: 'Allergens', width: 18, allergens: true, help: 'The numbers from the Allergens sheet, with commas: 1, 3, 7' },
      { key: 'picture', header: 'Picture', width: 24, image: true, help: 'A picture name, or the full link (https://…) of a picture you uploaded.' },
      { key: 'home', header: 'Home page', width: 12, choices: ['mussels', 'classic'], help: 'mussels = with the mussels on the home page. classic = with the large photo. Both need a picture.' },
    ],
  },
  {
    key: 'allergens', name: 'Allergens', spare: 0,
    intro: 'The numbers used behind the dishes, as on your printed menu.',
    columns: [
      { key: 'no', header: 'Number', required: true, width: 10 },
      ...each('', 'In {language}', { required: true, width: 52, wrap: true }),
    ],
  },
  {
    key: 'house', name: 'The house', spare: 6,
    intro: 'The photographs in the gold frames on the home page, from left to right. Between four and eight work best.',
    columns: [
      { key: 'picture', header: 'Picture', required: true, width: 24, image: true, help: 'A picture name, or the full link (https://…) of a picture you uploaded.' },
      { key: 'frame', header: 'Frame', required: true, width: 12, choices: ['gold', 'oval'] },
      ...each('', 'Title in {language}', { required: true, width: 28 }),
      ...each('text', 'Text in {language}', { width: 52, wrap: true }),
      ...each('alt', 'What the photo shows, in {language}', { required: true, width: 46, wrap: true }),
    ],
  },
];

SHEETS.push({
  key: 'faq', name: 'Questions', spare: 8, since: 2,
  intro: 'The questions and answers on the home page, in this order. In an answer, {book} becomes the booking link, {phone} the phone number and {whatsapp} a link to WhatsApp.',
  columns: [
    ...each('', 'Question in {language}', { required: true, width: 40, wrap: true }),
    ...each('text', 'Answer in {language}', { required: true, width: 64, wrap: true }),
  ],
});
/** What an answer may ask the site to fill in. */
export const FILL = ['{book}', '{phone}', '{whatsapp}'];

let group = '';
for (const row of TEXT) {
  if (row.group) group = row.group;
  else row.groupName = group;
}
export const FIELDS = TEXT.filter((r) => r.path);

/** "25cl 3.50 / 33cl 4.50" → [{size:'25cl',amount:3.5},…]. null when it cannot be read. */
export function parsePrice(raw) {
  const parts = String(raw ?? '').split('/').map((s) => s.trim()).filter(Boolean);
  if (!parts.length) return null;
  const out = parts.map((p) => p.match(/^(?:(.*\S)\s+)?(\d+(?:[.,]\d{1,2})?)$/));
  if (out.some((m) => !m) || (out.length > 1 && out.some((m) => !m[1]))) return null;
  return out.map((m) => ({ size: m[1] ?? '', amount: Number(m[2].replace(',', '.')) }));
}
export const parseAllergens = (raw) => String(raw ?? '').split(/[,;\s]+/).filter(Boolean);
