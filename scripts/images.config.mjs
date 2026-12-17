/**
 * Every picture the site ships, and how it is cut from its master.
 *
 * The masters live in media/masters/ and are not in git.
 *
 * widths  which sizes to write. Never wider than the master.
 * aspect  width ÷ height to cut to. Leave out to keep the master's shape.
 * crop    [left, top, width, height] as parts of the whole, instead of aspect.
 * focus   [x, y] from 0 to 1: which part to keep when cutting.
 * tone    two colours: the picture is redrawn between them, dark to light.
 * origin  where the picture came from, written into the file itself.
 */
const OWN = "Client's own photograph, November 2026";
const INSIDE = "Client's own photograph, October 2026";
/* one quiet grade for every photograph, so that phone pictures taken under
   different lamps look like one series */
const photo = (name, focus = [0.5, 0.5], aspect = 0.75, widths = [480, 800, 1200, 1600]) => ({ name, src: `photos/${name}.jpg`, widths, aspect, focus, grade: true, quality: 80, origin: OWN });
const burger = (name) => ({ name, src: `burgers/${name}.png`, widths: [360, 720, 960], quality: 82, origin: "Client's printed menu, 3 December 2026" });
const door = (name, src, widths) => ({ name, src: `doors/${src}.png`, widths, quality: 90, origin: 'Rendered in 3D for this site, after the client\'s own rose-painted doors' });

export const RECIPES = [
  door('door-tall', 'door-tall', [720, 1080, 1440]),
  door('door-wide', 'door-wide', [1280, 1920, 2560]),
  { ...door('door-close', 'door-close', [900, 1400, 2100]), crop: [0.127, 0, 0.75, 1] },   // the doors alone, without the stone beside them
  /* exactly what the last frame of each door film shows, so one becomes the other unseen */
  { name: 'room-tall', src: 'photos/room-tall.jpg', widths: [720, 1080, 1440], crop: [0.225, 0.16, 0.6, 0.8], quality: 66, origin: INSIDE },
  { name: 'room-wide', src: 'photos/room-wide.jpg', widths: [1280, 1920, 2560], crop: [0.065, 0.16, 0.87, 0.7341], quality: 74, origin: INSIDE },
  { name: 'paper', src: 'textures/wallpaper-tile.png', widths: [940], tone: ['#341012', '#481819'], quality: 93, origin: "The wallpaper on the client's own wall, redrawn in two shades of burgundy" },

  photo('dining-room', [0.5, 0.45]),
  { ...photo('lounge'), crop: [0.33, 0.1, 0.45, 0.9], origin: INSIDE },
  photo('armchair', [0.45, 0.6]),
  photo('bar', [0.5, 0.5]),
  { ...photo('long-table'), crop: [0.13, 0, 0.5, 1], origin: INSIDE },
  { ...photo('terrace'), crop: [0.36, 0, 0.5, 1], origin: "Client's own photograph, August 2026" },
  photo('glass-roof', [0.5, 0.4]),
  photo('paintings', [0.5, 0.5]),
  photo('sofa', [0.4, 0.55]),
  photo('street', [0.45, 0.55], 0.8),
  photo('fire-table', [0.5, 0.95], 0.8),
  photo('ribs', [0.5, 0.5], 0.8),
  photo('stew', [0.5, 0.5], 0.8),
  { name: 'stew-pour', src: 'film-frames/stew-last-frame.png', widths: [480, 800, 1080], quality: 82, origin: "Frame of the client's own film, November 2026" },
  { name: 'beer-pour', src: 'film-frames/beer-last-frame.png', widths: [480, 800, 1080], quality: 82, origin: "Frame of the client's own film, November 2026" },

  ...['ardennes', 'black-angus-tennessee', 'chilli', 'smash', 'roquefort', 'pulled-pork', 'cheesy-melt', 'chicken-avocado', 'veggie', 'fish-burger'].map(burger),
];
