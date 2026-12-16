---
name: Broc'n Broll
description: An evening at someone's house. Burgundy, brass lettering, warm paper and real photographs, with one short opening and then quiet.
colors:
  night: "#1a0c0c"
  oxblood: "#4b1213"
  oxblood-deep: "#341012"
  oxblood-hover: "#64191b"
  damask-light: "#481819"
  paper: "#f8eee3"
  paper-2: "#efe0d0"
  ink: "#32130f"
  ink-2: "#6a473e"
  cream: "#f6e7d8"
  cream-2: "#d6bfae"
  brass: "#d3ab6d"
  brass-hover: "#e2c08a"
  crimson: "#8c2330"
  open-green: "#7fae6d"
typography:
  h1:
    fontFamily: "'Viaoda Libre', 'Bodoni 72', Didot, Georgia, serif"
    fontSize: "clamp(2.5rem, 1.6rem + 3.7vw, 5rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.005em"
    fontFeature: "font-variant-ligatures: none"
  h2:
    fontFamily: "'Viaoda Libre', 'Bodoni 72', Didot, Georgia, serif"
    fontSize: "clamp(2.35rem, 1.6rem + 2.9vw, 4.3rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.005em"
    fontFeature: "font-variant-ligatures: none"
  h2-menu:
    fontFamily: "'Viaoda Libre', 'Bodoni 72', Didot, Georgia, serif"
    fontSize: "clamp(2.1rem, 1.6rem + 1.6vw, 3rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.005em"
    fontFeature: "font-variant-ligatures: none"
  h3:
    fontFamily: "'Viaoda Libre', 'Bodoni 72', Didot, Georgia, serif"
    fontSize: "1.6rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "normal"
    fontFeature: "font-variant-ligatures: none"
  lead:
    fontFamily: "Jost, Futura, 'Century Gothic', system-ui, sans-serif"
    fontSize: "clamp(1.2rem, 1.1rem + 0.45vw, 1.45rem)"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "normal"
  body:
    fontFamily: "Jost, Futura, 'Century Gothic', system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  dish-name:
    fontFamily: "Jost, Futura, 'Century Gothic', system-ui, sans-serif"
    fontSize: "1.16rem"
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: "normal"
  fact-label:
    fontFamily: "Jost, Futura, 'Century Gothic', system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "normal"
  button:
    fontFamily: "Jost, Futura, 'Century Gothic', system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.02em"
rounded:
  round: "clamp(12px, 1.4vw, 18px)"
  round-s: "8px"
spacing:
  gutter: "clamp(20px, 5vw, 72px)"
  gap: "clamp(72px, 10vw, 150px)"
  bar: "76px"
  bar-phone: "66px"
components:
  button-brass:
    backgroundColor: "{colors.brass}"
    textColor: "{colors.night}"
    typography: "{typography.button}"
    rounded: "{rounded.round-s}"
    padding: "0.5em 1.7em"
    height: "56px"
  button-brass-hover:
    backgroundColor: "{colors.brass-hover}"
    textColor: "{colors.night}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.cream}"
    typography: "{typography.button}"
    rounded: "{rounded.round-s}"
    padding: "0.5em 1.7em"
    height: "56px"
  button-line-hover:
    backgroundColor: "rgb(246 231 216 / 0.12)"
  button-ink:
    backgroundColor: "{colors.oxblood}"
    textColor: "{colors.cream}"
    typography: "{typography.button}"
    rounded: "{rounded.round-s}"
    padding: "0.5em 1.7em"
    height: "56px"
  button-ink-hover:
    backgroundColor: "{colors.oxblood-hover}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.round-s}"
    padding: "0.5em 1.7em"
    height: "56px"
  button-ghost-hover:
    backgroundColor: "rgb(50 19 15 / 0.07)"
  button-small:
    padding: "0.5em 1.3em"
    height: "46px"
  header:
    backgroundColor: "{colors.night}"
    textColor: "{colors.cream}"
    height: "{spacing.bar}"
  slide-arrow:
    backgroundColor: "transparent"
    rounded: "{rounded.round-s}"
    size: "56px"
  picture:
    rounded: "{rounded.round}"
  map-card:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.round}"
    padding: "26px 20px"
  filter-panel:
    backgroundColor: "{colors.oxblood}"
    textColor: "{colors.cream}"
    width: "min(100vw, 580px)"
---

# Broc'n Broll design system

## Overview

**Creative North Star: "An evening at someone's house"**

You are let in once, through the doors, and after that nobody performs for you.
The world is burgundy lacquer, brass lettering, warm paper and the client's own
photographs of the room. The photographs do the persuading. Everything around
them stays quiet so that they can.

The guests are mostly 30 to 50 and older, and many are on a phone in the street
outside. So the type is large, controls look like controls, and things are where
people look for them.

This is the second version. The first was rejected as too much, and none of its
look was kept. When in doubt, take something away.

**Key Characteristics:**

- Four grounds that alternate: night, burgundy wallpaper, paper, photographs.
- One metal. Brass marks what can be pressed and the one phrase that matters, on
  dark grounds only.
- High-contrast roman headings over a plain 1920s sans at 18px.
- Photographs shown whole, in one rounded corner and one grade.
- One thing performs: the doors, once. Two short films play and rest, and
  everything else only eases into place.

## Colors

Everything is tinted from the same burgundy. There is no pure black, no pure
white and no neutral grey.

**The four grounds.** Each section sets a ground class, and the class sets
`--accent`, `--quiet` and `--line` with it. Components read those three, so they
work on any ground without a variant.

| Ground | Colour | Where | Accent | Quiet text |
| --- | --- | --- | --- | --- |
| Night `.night` | `#1a0c0c` | The bar, header, phone menu, footer, the page itself | brass | `cream-2` |
| Burgundy `.damask` | `#341012` under the wallpaper | Burgers, the head of the menu page | brass | `cream-2` |
| Paper `.paper` | `#f8eee3` | The house, favourite dishes, visit, the food menu | crimson | `ink-2` |
| Photographs | none | The first screen, and the doors in the closing section | brass | none |

The closing section is `oxblood-deep` with no wallpaper, because the doors beside
the text already carry roses. One flowered surface at a time is the limit.

On the home page they run photograph, paper, burgundy, paper, night, paper,
burgundy, night. No two neighbours share a ground, and that change is what
separates the sections. There are no dividers between them.

**The colours.**

| Token | Role |
| --- | --- |
| `night` `#1a0c0c` | The hall before the lamps are lit. Also the text on brass. 8.9:1. |
| `oxblood` `#4b1213` | The client's bar card. Filled buttons on paper, the current tab, the filter panel. |
| `oxblood-deep` `#341012` | The burgundy ground, and the flat ground of the drinks list and the closing section. |
| `damask-light` `#481819` | The lighter of the two shades in the wallpaper. Nowhere else. |
| `paper` `#f8eee3` | The client's food menu, a shade calmer. |
| `paper-2` `#efe0d0` | A small panel on paper: the map, and a film before it loads. |
| `ink` `#32130f` | Text on paper. 14.8:1. |
| `ink-2` `#6a473e` | Quiet text on paper. 7.1:1, and 6.3:1 on `paper-2`. |
| `cream` `#f6e7d8` | Text on dark. 15.7:1 on night, 14.1:1 on `oxblood-deep`. |
| `cream-2` `#d6bfae` | Quiet text on dark. 10.8:1 on night, 9.7:1 on `oxblood-deep`, 8.4:1 on `damask-light`. |
| `brass` `#d3ab6d` | The lettering on the doors. 8.9:1 on night, 8.0:1 on `oxblood-deep`. |
| `crimson` `#8c2330` | The accent on paper. 7.6:1. |
| `brass-hover` `#e2c08a`, `oxblood-hover` `#64191b` | The two filled buttons under a pointer. Nowhere else. |
| `open-green` `#7fae6d` | The dot beside "Open now". Never text, and the words always say the same. |

`crimson`, the hover shades, the wallpaper shade and the green are literal values
in the code, not custom properties.

**The Brass Rule.** Brass means "press this" or it is the one accented phrase.
It belongs on dark grounds only, because on paper it reads 1.9:1. Pressing covers
the main button, the chosen burger, the current language, the telephone icon and
the line under a hovered link. The phrase is the words between `*stars*` in a
heading, and the claim in the bar section. Two quiet uses sit beside the rule: the
hairline under the header and above the footer, at 38%, and the section names in
the drinks list.

**The Paper Rule.** On paper the job is split, because one colour cannot do both
quietly. Crimson takes the accented phrase and the small headings in the visit
section. The main button is filled with `oxblood` and has cream text.

Brass as a button fill departs from the Damla house style, where gold is never a
fill. Here brass is the colour of the client's own lettering, and this file
outranks the house style on this project.

**The wallpaper.** It is the paper on the client's own wall. It appears only as
the tile redrawn between `#341012` and `#481819`, 460px wide. The contrast between
the two shades is low on purpose, so that text can sit straight on it. The original
colours were part of what was rejected.

The real wall shows on the first screen. There it is softened inside the photograph
(`scripts/masters/quiet.py`: 40% of its colour, 68% of its brightness, a little
warmer), so that the lamps and the gold frames lead. The film uses the same picture.

**Lines** are 1px in the text colour of their ground: 20% on paper and night, 22%
on the wallpaper.

## Typography

**Viaoda Libre** carries the headings. It has the thick and thin strokes of the
client's wordmark, and it has one weight, so size makes the difference and nothing
is ever bold.

**Jost** carries everything that is read: text, names of dishes, prices, labels,
buttons. Only 400 and 500 are loaded.

| Role | Size | Where |
| --- | --- | --- |
| `h1` | `clamp(2.5rem, 1.6rem + 3.7vw, 5rem)` / 1.1 | One per page. `2.3rem` on a phone held sideways, `2.15rem` below 350px |
| `h2` | `clamp(2.35rem, 1.6rem + 2.9vw, 4.3rem)` / 1.1 | One per section |
| `h2-menu` | `clamp(2.1rem, 1.6rem + 1.6vw, 3rem)` / 1.1 | Courses on the menu page. In the drinks list `2rem` |
| `h3` | `1.6rem` / 1.2 | Rooms and mussels. `1.9rem` under a dish picture, up to `2.9rem` for a burger |
| `lead` | `clamp(1.2rem, 1.1rem + 0.45vw, 1.45rem)` / 1.55 | The sentence after a heading. At most 34em wide |
| `body` | `1.125rem` (18px) / 1.6 | Everything else |
| `dish-name` | `1.16rem`, 500 | A dish on the menu page. 400 in the drinks list |
| `fact-label` | `1.125rem`, 500, crimson | Hours, address, contact |
| `button` | `1.0625rem`, 500, `0.02em` | Buttons |

Body text is 18px because many readers are over 50. Supporting text is 16px, and
that is the floor for anything new. `dish-name` and `fact-label` are `h3` elements
set in Jost, because they are looked up and not looked at.

**The Ligature Rule.** Ligatures are off in `h1`, `h2` and `h3`. Viaoda Libre joins
c and t, and at heading size the join reads as a mistake in the word, not as
decoration.

Headings use `text-wrap: balance` and paragraphs `pretty`. A word with a hyphen,
such as "ice-cold", never breaks at the hyphen (`Rich.tsx`). Prices, hours, the
telephone number and slide counts use tabular figures.

## Layout

One column, `--gutter` (`clamp(20px, 5vw, 72px)`) at the sides, at most 1240px wide.
The menu page is 1160px. Sections have `--gap` (`clamp(72px, 10vw, 150px)`) above and
below, and the same measure separates two subjects inside one section.

Most sections are two columns, text beside a picture, in nearly equal parts
(`1fr / 1.05fr`) with `clamp(30px, 6vw, 96px)` between them. The side of the
picture changes from section to section.

**The first screen** fills the window under the header: `100svh` minus the bar, with
`100vh` before it for browsers that do not know `svh`, and at least 540px. The text
sits at the lower left over a gradient of night that rises from 14% to 93%.

**The rooms** are the one row that runs off the edge. It starts on the line of the
text column and continues past the right side, so it is clear that there is more.

| Below | What changes |
| --- | --- |
| 1140px | The telephone number becomes its icon |
| 980px | Navigation and languages move into the full-screen menu. The list of burger names goes, the arrows stay |
| 800px | One column. The header is 66px high instead of 76px and uses the short booking label |
| 420px | The header button and the wordmark get narrower |

**The Short Label Rule.** On phones the header button says "Book" or "Reserveer".
"Reserveer een tafel" does not fit beside the wordmark, the telephone and the menu
button. The full words stay in the `aria-label`. Check every change to the header
in Dutch first, at 375px.

## Elevation & Depth

The page is flat. Depth comes from the photographs and from one ground meeting the
next. Cards, buttons, pictures and the header have no shadow.

There are two shadows, and each belongs to something that really lies on top:

- **Under a burger** in the carousel: `drop-shadow(0 22px 20px rgb(12 3 3 / 0.5))`. A
  cut-out without a shadow floats.
- **Under the allergen filter**: `0 24px 40px -18px rgb(26 12 12 / 0.6)`. It opens over
  the menu.

There is no `backdrop-filter` and no blur, because an older phone pays for both on
every frame.

## Shapes

**The One Corner Rule.** Every picture that stands free has the same corner,
`--round` (`clamp(12px, 1.4vw, 18px)`): the rooms, dishes, films, the visit picture
and the map. Buttons and the arrows of a carousel have `--round-s` (8px), because the
large corner would turn a 56px button into a pill.

The first screen and the closing doors stay square. They touch the edge of the
page, and a rounded corner there would show a sliver of the ground behind it. The
filter panel is square for the same reason: it hangs from the bar above it.

**Photographs are shown whole.** They are cut to a rectangle, 3:4 for rooms and 4:5
for dishes, and never cut out of their background. A room loses its point without
the room.

**The only cut-outs are the ten burgers.** They come from the client's printed menu
that way.

**One grade.** Every picture listed with `photo()` in `scripts/images.config.mjs` gets
the same treatment: saturation 0.88, red times 1.02, blue times 0.965. The pictures
were taken on phones under different lamps, and this makes them one series. The room
on the first screen and the last frames of the two food films do not get it, because
they have to match the film they replace.

Icons are 24px with a 1.7px stroke and round ends. There are only those a control
needs: arrow, back, menu, close, telephone, filter. The wordmark is the client's own artwork,
taken from their bar card, and takes the colour of the text around it.

## Components

- **Buttons.** 56px high, Jost 500, 8px corner, label on one line. Only the colour
  changes on hover, in 0.2s. Nothing lifts.
  - `.btn` is brass with night text. The main action on dark grounds and photographs.
  - `.btn--line` is a 1px outline. The second action beside it.
  - `.btn--ink` is oxblood with cream text. The main action on paper.
  - `.btn--ghost` is an ink outline on paper. It loads the map.
  - `.btn--small` is 46px high. The header only.
- **Focus** is a 3px ring, 3px away from the control, brass on dark grounds.
- **Header** (`.lintel`). Sticky, night, with a brass hairline. The wordmark, the
  links, the languages, the telephone, the booking button. It is always the same and
  never hides. Below 980px the links open as a full-screen `<dialog>`, with the
  booking button and the telephone under them.
- **First screen** (`Hero.tsx`). The room is an ordinary photograph. The doors are a
  still and a film on top of it, and both are invisible unless `.arrive` is set.
- **Film** (`Film.tsx`). A silent film over the photograph of its own last frame. If it
  cannot play, the photograph is there and nothing looks missing.
- **Slides** (`Slides.tsx`). A row that the browser scrolls and snaps, so it can be
  swiped without JavaScript. The script adds 56px arrows, and for the burgers a count
  and a list of names. Arrows fade to 32% at the ends.
- **Price** (`Prices.tsx`). Jost 500 in the colour of the text, one per size. A price
  never takes the accent.
- **Hours and status.** "Open now, until 23:00" with a dot. The browser fills it in,
  and the line keeps its height while it is empty. The dot sits on the first line.
- **Map.** A panel with a button. Nothing is sent to Google until it is pressed.
- **Menu page** (`MenuBoard.tsx`). Food on paper in two columns with a line under each
  dish, drinks on flat burgundy, as the two menus are printed. A sticky row of courses
  marks the one being read with a 3px oxblood line, and fades out over 56px (28px on a phone) on the
  side where more courses wait. The allergen filter has its own icon, so it does not
  read as one more course. It removes dishes from the list and says how many. A line
  under the heading explains the small numbers and links to the allergen list.

**Motion.** It is small, and it is all listed here.

| What | How |
| --- | --- |
| The doors | Once per visit, on the home page, unless the address points to a section. They wait 0.5s and open. From 2.2s the film dissolves into the photograph of the room in 1.1s, and the words follow in 0.9s. If the film has not started after 3.2s, the room appears without it. |
| Short films | The stew and the beer. Each loads and plays when 45% of it is on screen, once, and rests on its photograph. |
| `data-in` | Rises 16px and fades in over 0.8s, once, with `cubic-bezier(0.2, 0.7, 0.2, 1)`. |
| Links to a section | On the home page the content dips out in 0.15s, the page jumps, and it returns in 0.3s. Nobody is dragged past what lies between. On the menu page the browser jumps by itself. |
| Carousel arrows | Slide to a neighbour. A name more than two places away is a jump. |

**The Finished Page Rule.** The stylesheet renders the page finished. Only two
classes on `<html>` may hide anything: `.motion`, and `.arrive` on a first visit. A
script in the head sets them before the first paint, and only when the visitor has not
asked for reduced motion. It takes both away after four seconds if the rest of the
code never comes.

No animation is tied to the scroll. The two scroll listeners only report where the
visitor is, to mark the current slide and the current course. There is no WebGL and no
animation library: the doors were rendered beforehand, and a phone only plays a film.
The target is an iPhone X on iOS 16.

## Do's and Don'ts

### Do:

- **Do** give a new section one of the four grounds, and not the ground of its
  neighbour.
- **Do** take `--accent`, `--quiet` and `--line` from the ground. Don't write a colour
  into a component.
- **Do** use `.btn` on dark and `.btn--ink` on paper for the main action.
- **Do** accent at most one phrase in a heading, with `*stars*` in the content.
- **Do** let `--focus` follow the ground: brass on dark, crimson on paper. Brass on
  paper is 1.9:1, and a keyboard user would not see where they are.
- **Do** keep anything that is pressed at least 44px tall and anything that is read at
  16px or more. Many visitors are over 50.
- **Do** list a new photograph with `photo()`, so that it gets the shared grade, and
  give it `--round` if it stands free.
- **Do** put a photograph of the last frame under every film.
- **Do** try every change at 375 by 812, in Dutch, where the words are longer.

### Don't:

- **Don't** bring back collage cut-outs. The goat, the squirrel, the chandelier and
  the clock belong in photographs of the room. The ten burgers are the only exception.
- **Don't** let anything swing or hang: no frames on strings, no lampshade fringe, no
  curtains. The doors open once, and that is all that turns on a hinge.
- **Don't** add drawn illustrations. The wordmark and the icons of the controls are
  the only drawings on the page.
- **Don't** add cartoon liquids. Beer is poured in the client's own film.
- **Don't** use saturated pink or ochre fields. The large colours are night, burgundy
  and paper.
- **Don't** pin a scene to the scroll, and don't set `scroll-behavior: smooth`. Both
  drag people past things they did not ask for.
- **Don't** add a second show. The first version had many, and was rejected for it.
- **Don't** show a recognisable face. Nobody has confirmed that the people in the
  photographs agreed.
- **Don't** put brass on paper, or use the wallpaper in its original colours.
- **Don't** put two flowered surfaces side by side.
- **Don't** turn ligatures back on in headings.
- **Don't** hide anything outside `.motion` and `.arrive`.
- **Don't** add WebGL, an animation library, a large blur or a looping video. Each of
  them can make an iPhone X stutter.
