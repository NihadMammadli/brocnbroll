/**
 * The content registry: the one place that knows what the client's workbook
 * contains. `content:export` builds the spreadsheet from it, `content:update`
 * reads the spreadsheet back through it, and `content:check` validates
 * content/site.json against it. Add a field here and all three follow.
 *
 * Every text has an English and a Dutch version. `same: true` marks a value
 * that is identical in both languages (an email, a link): it has one cell.
 * `help` is what the client reads while editing, so write it for a restaurant
 * owner, not for a developer.
 */

const STARS = 'Words between *stars* get the accent colour.';

export const TEXT = [
  { group: 'The restaurant' },
  { path: 'brand.name', label: 'Restaurant name', same: true, help: 'Used by Google and in the browser tab. The logo itself is a drawing.' },
  { path: 'brand.line', label: 'Line under the logo', help: 'As on your printed menu.' },

  { group: 'How people reach you' },
  { path: 'contact.phone', label: 'Phone number', help: 'The English and the Dutch site each show their own number.' },
  { path: 'contact.email', label: 'Email address', same: true },
  { path: 'contact.bookingUrl', label: 'Online booking link', same: true, help: 'Every "Book a table" button opens this page.' },
  { path: 'contact.instagram', label: 'Instagram username', same: true, help: 'Without the @.' },
  { path: 'contact.tiktok', label: 'TikTok username', same: true, required: false, help: 'Without the @.' },
  { path: 'address.street', label: 'Street and number', same: true },
  { path: 'address.postcode', label: 'Postcode', same: true },
  { path: 'address.city', label: 'City' },
  { path: 'address.mapsUrl', label: 'Google Maps link', same: true, help: 'Open your restaurant in Google Maps, press Share and paste the link here.' },

  { group: 'The bar at the top of every page' },
  { path: 'nav.house', label: 'Link: the house' },
  { path: 'nav.burgers', label: 'Link: burgers' },
  { path: 'nav.bar', label: 'Link: the bar' },
  { path: 'nav.visit', label: 'Link: visit' },
  { path: 'nav.menu', label: 'Link: menu' },
  { path: 'nav.book', label: 'Text on the booking button' },
  { path: 'nav.bookShort', label: 'The same, for a phone', help: 'One word. It has to fit beside the logo on a small screen.' },

  { group: 'First screen' },
  { path: 'hero.title', label: 'Main sentence', multiline: true, emphasis: true, help: `Appears once the doors have opened. Google reads this first. ${STARS}` },

  { group: 'The house' },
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
  { path: 'bar.claim', label: 'First line under the heading', help: 'From the chalkboard at your door. Keep it short.' },
  { path: 'bar.title', label: 'Heading', emphasis: true },
  { path: 'bar.text', label: 'Text', multiline: true },
  { path: 'bar.button', label: 'Text on the button to the drinks' },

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
  { path: 'visit.mapButton', label: 'Text on the map button' },
  { path: 'visit.mapNote', label: 'Small print by the map button', required: false },
  { path: 'visit.mapsLink', label: 'Text on the link to Google Maps' },

  { group: 'Last screen' },
  { path: 'close.title', label: 'Heading', emphasis: true },
  { path: 'close.text', label: 'Line under it' },
  { path: 'footer.credit', label: 'Small line at the bottom', required: false },

  { group: 'The menu page' },
  { path: 'menu.title', label: 'Heading', emphasis: true },
  { path: 'menu.key', label: 'Line under the heading, about the numbers', help: 'It links to the allergen list at the bottom.' },
  { path: 'menu.food', label: 'Name of the food side' },
  { path: 'menu.drinks', label: 'Name of the drinks side' },
  { path: 'menu.filter', label: 'Allergen button' },
  { path: 'menu.filterHelp', label: 'Text inside the allergen panel', multiline: true },
  { path: 'menu.filterClear', label: 'Button that clears the allergens' },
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
  { path: 'a11y.next', label: 'Next picture' },
  { path: 'a11y.previous', label: 'Previous picture' },
  { path: 'a11y.allergens', label: 'Word before allergen numbers' },
  { path: 'a11y.notFound', label: 'Page not found' },
  { path: 'a11y.notFoundButton', label: 'Back to the start' },
];

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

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
      { key: 'en', header: 'Section in English', required: true, width: 24 },
      { key: 'nl', header: 'Section in Dutch', required: true, width: 24 },
      { key: 'side', header: 'Food or drinks', required: true, width: 16, choices: ['food', 'drinks'] },
      { key: 'noteEn', header: 'Note in English', width: 52, wrap: true },
      { key: 'noteNl', header: 'Note in Dutch', width: 52, wrap: true },
    ],
  },
  {
    key: 'menu', name: 'Menu', spare: 25,
    intro: 'One row is one dish or drink. Add a row for a new one, delete a row to remove one. If a name or text is the same in Dutch, leave the Dutch cell empty. Allergens are a legal statement: copy them from the kitchen, never guess.',
    columns: [
      { key: 'section', header: 'Section', required: true, width: 18, section: true, help: 'The English name from the Menu sections sheet.' },
      { key: 'en', header: 'Name in English', required: true, width: 36 },
      { key: 'nl', header: 'Name in Dutch', width: 36, help: 'Empty = the same as in English.' },
      { key: 'textEn', header: 'Description in English', width: 56, wrap: true },
      { key: 'textNl', header: 'Description in Dutch', width: 56, wrap: true },
      { key: 'price', header: 'Price', required: true, width: 34, price: true, help: 'Just the number: 12.00. For sizes: 25cl 3.50 / 33cl 4.50. No € sign.' },
      { key: 'allergens', header: 'Allergens', width: 18, allergens: true, help: 'The numbers from the Allergens sheet, with commas: 1, 3, 7' },
      { key: 'picture', header: 'Picture', width: 24, image: true, help: 'A picture name, or the full link (https://…) of a picture you uploaded.' },
      { key: 'home', header: 'Home page', width: 12, choices: ['mussels', 'classic'], help: 'mussels = in the mussels list on the home page. classic = with a large photo, needs a picture.' },
    ],
  },
  {
    key: 'photos', name: 'Photographs', spare: 0, fixed: 'place',
    intro: 'The single photographs on the home page. To change one, type the name of another picture or paste the full link (https://…) of a picture you uploaded. Empty the picture cell to show none.',
    columns: [
      { key: 'place', header: 'Where', required: true, width: 22, choices: ['mission', 'mussels', 'visit', 'close'], help: 'mission = beside "Our place & mission". mussels = beside the mussels. visit = beside the address. close = the last screen.' },
      { key: 'picture', header: 'Picture', width: 28, image: true },
      { key: 'altEn', header: 'What the photo shows, in English', width: 60, wrap: true },
      { key: 'altNl', header: 'What the photo shows, in Dutch', width: 60, wrap: true },
    ],
  },
  {
    key: 'allergens', name: 'Allergens', spare: 0,
    intro: 'The numbers used behind the dishes, as on your printed menu.',
    columns: [
      { key: 'no', header: 'Number', required: true, width: 10 },
      { key: 'en', header: 'In English', required: true, width: 52, wrap: true },
      { key: 'nl', header: 'In Dutch', required: true, width: 52, wrap: true },
    ],
  },
  {
    key: 'house', name: 'The house', spare: 6,
    intro: 'The photographs people can swipe through on the home page, from left to right. Between four and eight work best. Pictures that stand up (taller than wide) fit best.',
    columns: [
      { key: 'picture', header: 'Picture', required: true, width: 24, image: true, help: 'A picture name, or the full link (https://…) of a picture you uploaded.' },
      { key: 'en', header: 'Title in English', required: true, width: 28 },
      { key: 'nl', header: 'Title in Dutch', required: true, width: 28 },
      { key: 'textEn', header: 'Text in English', width: 52, wrap: true },
      { key: 'textNl', header: 'Text in Dutch', width: 52, wrap: true },
      { key: 'altEn', header: 'What the photo shows, in English', required: true, width: 46, wrap: true },
      { key: 'altNl', header: 'What the photo shows, in Dutch', required: true, width: 46, wrap: true },
    ],
  },
];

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
