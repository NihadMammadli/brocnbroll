/**
 * Every picture the site ships, and how it is cut from its master.
 *
 * The masters live in media/masters/ and are not in git. The cut-out objects
 * and the door roses were made from the client's photographs
 * and menu PDF with the scripts in scripts/masters/.
 *
 * widths  which sizes to write. Never wider than the master.
 * crop    [left, top, width, height] as parts of the whole, instead of aspect.
 * grade   the quiet colours that phone photographs from different lamps share.
 * aspect  width ÷ height to cut to. Leave out to keep the master's shape.
 * focus   [x, y] from 0 to 1: which part to keep when cutting.
 * origin  where the picture came from, written into the file itself.
 */
const photo = (name, focus = [0.5, 0.5], aspect = 0.75) => ({
  name, src: `photos/${name}.jpg`, widths: [480, 800, 1200], aspect, focus, origin: "Client's own photograph, November 2026",
});
const object = (name, widths = [360, 720]) => ({
  name, src: `cutouts/${name}.png`, widths, origin: "Cut out of the client's own photograph, November 2026",
});
const fromMenu = (dir, widths) => (name) => ({
  name, src: `${dir}/${name}.png`, widths, origin: "Client's printed menu, 3 December 2026",
});

const mussels = (name, file, rest) => ({ name, src: `mussels/mussels-${file}.jpg`, widths: [480, 800, 1200, 1600], aspect: 1.5, quality: 78, origin: "Client's own photograph, December 2026", ...rest });

export const RECIPES = [
  { name: 'roses', src: 'textures/door-roses.png', widths: [600, 1100], quality: 78, origin: "The client's own painted doors, straightened from a photograph, November 2026" },

  /* the roses of the wine card, left and right of its label. Between them it is one colour, that of .wine */
  { name: 'wine-roses-left', src: 'textures/wine-roses-cut.png', widths: [492], crop: [0, 0.135, 0.467, 0.865], quality: 72, origin: "Client's wine card, 21 December 2026" },
  { name: 'wine-roses-right', src: 'textures/wine-roses-cut.png', widths: [561], crop: [0.467, 0.135, 0.533, 0.865], quality: 72, origin: "Client's wine card, 21 December 2026" },

  { name: 'boards', src: 'textures/door-boards.png', widths: [238], quality: 70, origin: "The client's own doors, November 2026" },

  /* the dining room behind the doors, on the first and the last screen */
  { name: 'room-tall', src: 'photos/room-tall.jpg', widths: [720, 1080, 1440], crop: [0.225, 0.16, 0.6, 0.8], quality: 66, origin: "Client's own photograph, October 2026" },
  { name: 'room-wide', src: 'photos/room-wide.jpg', widths: [1280, 1920, 2560], crop: [0.065, 0.16, 0.87, 0.7341], quality: 74, origin: "Client's own photograph, October 2026" },

  /* favourite dishes: whole photographs. The stew is the last frame of its film */
  { name: 'stew-pour', src: 'film-frames/stew-last-frame.png', widths: [480, 800, 1080], quality: 82, origin: "Frame of the client's own film, November 2026" },
  { ...photo('ribs-tray', [0.5, 0.5], 0.8), src: 'photos/ribs.jpg', widths: [480, 800, 1200, 1600], grade: true, quality: 80 },
  mussels('mussels-natural', 'from-above', { crop: [0, 0.4, 1, 0.517] }),
  mussels('mussels-white-wine', 'white-wine'),
  mussels('mussels-garlic-cream', 'garlic-cream'),
  mussels('mussels-antwerp', 'cheese', { crop: [0.065, 0, 0.52, 0.5073] }),   // only the pot: no photograph shows the beer
  mussels('mussels-tom-kha', 'curry'),

  photo('street', [0.45, 0.55]),
  { ...photo('terrace'), crop: [0.36, 0, 0.5, 1], origin: "Client's own photograph, August 2026" },
  photo('dining-room', [0.5, 0.45]),
  photo('fireplace', [0.5, 0.6]),
  photo('bar', [0.5, 0.5]),
  photo('armchair', [0.45, 0.6]),
  photo('glass-roof', [0.5, 0.4]),
  photo('sofa', [0.4, 0.55]),
  { ...photo('lounge'), widths: [480, 800], crop: [0.45, 0.02, 0.36, 0.72] },   // the fire and the chairs around it, for the questions
  { name: 'wallpaper', src: 'textures/wallpaper-tile.png', widths: [760], quality: 48, origin: "The wallpaper on the client's own wall, made to repeat, November 2026" },

  object('frame', [420, 840]),
  object('clock', [420, 840]),
  { ...object('clock-weight', [110, 220]), src: 'cutouts/clock-weight-whole.png' },
  object('goat', [480, 960]),
  object('chandelier', [480, 960]),
  object('lamp', [360, 720]),
  object('squirrel', [320]),
  object('burger-pan', [560, 1100]),

  ...['ardennes', 'black-angus-tennessee', 'chilli', 'smash', 'roquefort', 'pulled-pork', 'cheesy-melt', 'chicken-avocado', 'veggie', 'fish-burger'].map(fromMenu('burgers', [320, 480, 720])),
  ...['mayonnaise', 'ketchup', 'truffle-mayonnaise', 'barbecue', 'tartare', 'blue-cheese', 'burger-sauce', 'sriracha', 'sriracha-mayo', 'vegan-mayonnaise'].map(fromMenu('sauces', [160])),
];
