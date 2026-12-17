# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router) + TypeScript, static export, no animation library. The user asked
for Next.js, and for every word to be editable from an Excel workbook the client
fills in, as on KERA. No CMS, no backend. Pictures will move to an object store,
either RustFS on the Damla server or Cloudflare R2, so their address has to be one
setting.

## Users

Mostly people of 30 to 50 and older: couples, elderly couples, middle-aged friends.
They want a pleasant evening, not a show. They read before they click, they expect
things to be where they look for them, and some of them carry an older phone (the
user named the iPhone X and XS).

They are people deciding where to eat or drink in the old centre of Antwerp, mostly on a
phone, often while already standing near the Cathedral or Grote Markt:

1. **Visitors to the city**, reading English. They want to know what it is, what it
   looks like inside, what it costs, and whether it is open now.
2. **People from Antwerp and Flanders**, reading Dutch. They want the menu, the
   hours and a table.
3. **Guests of Hotel Mezonvin**, who are sleeping upstairs. The restaurant is on the
   hotel's ground floor.

## Product Purpose

Broc'n Broll is a restaurant and bar serving Belgian comfort food in a room
furnished like a flea market. The site has to make someone want to walk through
that door, and then let them book, call or find it in one tap. Success is a booked
table or a walk-in.

It replaces a Webflow template that shows a fifth of the menu and none of the
character of the place.

## Positioning

"Broc" is read here as *brocante*, the flea market (to be confirmed by the client).
What no neighbour can copy is the room itself: painted rose doors, flower
wallpaper, a glass roof hung with plants, fringed lamps, gold frames, a cuckoo
clock and an open fire, in a narrow street beside the Cathedral. The food is
familiar on purpose. Burgers have the house initials branded on the bun.

## Operating Context

- Blauwmoezelstraat 7, 2000 Antwerp, beside the Cathedral of Our Lady and a few
  minutes' walk from Grote Markt, on the ground floor of Hotel Mezonvin, which
  Damla Group also runs.
- Tables are booked through Lightspeed, up to 12 people. A table is held for 15
  minutes.
- The printed menus were redesigned in December 2026: eight food pages on peach, a
  two-sided bar card on oxblood. Guests will hold those in their hands while the
  site is on their phone.
- The menu changes. The client edits a spreadsheet and a developer runs one
  command.

## Capabilities and Constraints

**Two languages.** English at `/`, Dutch at `/nl-be/`. Both addresses exist today
and must keep working.

**Confirmed facts**

- Phone: `+32 470 94 46 67` on the English site, `+32 470 68 88 41` on the Dutch
  site. Different people answer, so the two numbers stay different.
- Email `brocnbrollbe@gmail.com`. Instagram and TikTok `@brocnbroll`.
- Booking: Lightspeed restaurant `3b1a8bab-43d0-4874-be60-0a5669f03938`.
- The menu, prices and allergens come from the two PDFs dated 1 and 3 December
  2026. They outrank the old website.
- All burgers come on a homemade bun with a 180 g patty. Beef is served medium
  unless the guest asks otherwise. The ice cream is homemade.

**Taken from the current site, still to confirm**

- Opening hours. The English and Dutch pages disagree. The English hours are used
  for both languages, because their closed Wednesday matches the booking system.
  Lightspeed offers no table before 13:00 on any day, while the English page opens
  at 12:00 from Friday to Sunday.

**Not known, must not be invented:** who founded the place and when, the chef, team
names, reviews, ratings, awards, how many seats there are, whether there is
takeaway, whether dogs are welcome, and who painted the doors.

**Allergens are a legal statement.** They are copied from the printed menu exactly,
never completed or corrected by guesswork.

## Brand Commitments

- The burgundy brand of the new printed menus replaces the green burger logo. The
  user confirmed this.
- Assets taken from the client's own print files: the wordmark (BROC'N in capitals,
  Broll in roundhand), the oval BB monogram, the scroll-cornered double frame, the
  category ovals, the drink drawings, and typewriter lists on the bar card.
- "Belgian Cuisine | Vintage Bar" is the line under the wordmark.
- The user's reference for ambition is KERA: a site with its own unmistakable
  aesthetic. It should match that level and look nothing like it.
- **Restraint.** The first draft (11 December 2026) was rejected as too much: too
  pink, too flowery, too many moving things, "childish" and "cheap". Gone for good:
  swinging frames, the lampshade fringe, cut-out objects (goat, squirrel,
  chandelier, clock, stew, ribs), drawn mussels, cartoon beer, scroll scenes.
- A link to a section goes to that section, without playing what lies between.

## Evidence on Hand

- `media/originals/photos` (185 photographs, August to November 2026) and
  `media/originals/videos` (5 films). Not in git.
- `media/originals/menus`: the food menu and the bar card, December 2026. The full menu, cut-out pictures
  of all ten burgers and ten sauces, and the brand's vector artwork. Not in git.
- The text of the current site in both languages.
- **No photographs exist** of mussels, steak, cocktails, or the rose
  doors closed.
- **Nobody has confirmed** that the staff and guests in the photos agreed to appear
  on a website. Until someone does, no recognisable face goes on the page.
- No reviews, press or awards were supplied. None may be made up.

## Product Principles

1. **Show the room.** The place is the argument; the food is the reason to stay.
2. **The real thing, always.** Every object on the page hangs on their wall or comes
   out of their kitchen.
3. **Booking, calling and finding it are never more than one tap away.**
4. **The client owns every word.** If it is on the page, it is in the workbook.
5. **Both languages are first-class.** Dutch is written, not translated back.

## Accessibility & Inclusion

Phone first, one-handed, often outdoors. It has to run without a stutter on an
iPhone X. Body text is 18 px and buttons are at least 44 px tall, because many
readers are over 50. Allergens must be findable and filterable.
Motion has a complete, still equivalent for visitors who ask for reduced motion or
have no JavaScript. Contrast meets WCAG 2.2 AA in both
languages.
