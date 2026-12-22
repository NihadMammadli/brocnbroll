# Broc'n Broll

The website of Broc'n Broll, a Belgian restaurant and vintage bar at
Blauwmoezelstraat 7, Antwerp. Dutch, English, French and Spanish.
Live at https://brocnbroll.be/ since 21 December 2026, in place of the old Webflow site.

Next.js (App Router) + TypeScript, exported as plain files. GSAP for motion. No CMS and no backend: the client edits an Excel workbook.

**Status: version 1, with the client's first round of changes** (December 2026). The
untouched version 1 is at `/v1/` of the preview, version 2 on the branch `v2`. Preview: https://nihadmammadli.github.io/brocnbroll/
(hidden from search engines).

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # checks the content, exports to out/, audits the pages
npm start          # serves out/ on :3000
npm run preview    # publishes to GitHub Pages from the gh-pages branch
```

## Pages

| Address | Page |
|---|---|
| `/` · `/en/` · `/fr/` · `/es/` | Home: the doors, the house, burgers, favourite dishes and mussels, the bar, the wine card in short, visit, questions, contact form |
| `/menu/` · `/en/menu/` · `/fr/menu/` · `/es/menu/` | The whole menu with prices, the wine card, and a filter that hides allergens |

**Dutch is the language of `/`** (since 21 December 2026). The old site had English there and
Dutch at `/nl-be`, which now leads to `/`.

The languages are one list, `LANGUAGES` in `content/registry.mjs`. The workbook, the
checks, the language switch, the sitemap and the links between languages all read it.
A new one is a line there, its texts, and a folder in `app/`.

## Changing the words, the menu and the prices

```bash
npm run content:export                                       # → media/client/brocnbroll-content.xlsx, send this
npm run content:update -- ~/Downloads/brocnbroll-content.xlsx   # ← when it comes back
```

Every word lives in `content/site.json`, in four languages. Nobody edits that by
hand: the workbook has a tab for texts (the languages side by side), opening hours,
menu sections, the menu, allergens, the photographs in the gold frames, and the
questions and answers. A workbook from before 21 December 2026 still comes back safely:
the questions, the form and the wine card stay as they are on the site.

`content:update` writes nothing until the workbook passes `content:check`, so a
mistake leaves the site as it was and is explained in plain language:

```
✗ Menu › row 4 (Chicken nuggets): the price "twelve" cannot be read. Write 12.00, or 25cl 3.50 / 33cl 4.50.
```

| The client writes | The site does |
|---|---|
| `Our *menu*` | Sets the words between stars in the handwriting of the logo |
| An empty cell | Leaves that part out. An empty Dutch name falls back to English |
| `25cl 3.50 / 33cl 4.50` | Shows a price per size |
| `glass 5.00 / bottle 25.00` | A wine by the glass and by the bottle. A section marked `wine` is on the wine card |
| `{book}`, `{phone}`, `{whatsapp}` in an answer | Become links |
| `mussels` or `classic` under "Home page" | Puts the dish on the home page |
| A picture name, or an `https://` link | Shows that picture |

To add a field, add it to `content/registry.mjs`. The workbook, the import and the
check all follow. No text a visitor can see belongs in `app/` or `components/`.

## Pictures, and where they live

`npm run images` cuts every picture listed in `scripts/images.config.mjs` from its
master in `media/masters/` (not in git) to `public/img/`. Give a changed picture a new
name, because servers and browsers keep the old one.

The film in `public/film/` is the stew (`stew-s` for phones). It plays once and rests on a
picture.

They travel with the site until `NEXT_PUBLIC_MEDIA_URL` is set:

1. Upload `public/img` and `public/film` to the bucket as `img/` and `film/`. RustFS
   and Cloudflare R2 both speak S3, so one command fits either:
   `aws s3 sync public/img s3://BUCKET/img --endpoint-url https://…`
2. Build with `NEXT_PUBLIC_MEDIA_URL=https://…` (the address above `img/`).

Once a bucket exists, the client can also paste the link of an uploaded photo
straight into the workbook.

## Settings

| Variable | For |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | The address in canonicals and share cards. Default `https://brocnbroll.be` |
| `NEXT_PUBLIC_MEDIA_URL` | Where the pictures are, if not with the site |
| `NEXT_PUBLIC_BASE_PATH` | `/brocnbroll` on GitHub Pages. Empty on a domain |
| `NEXT_PUBLIC_NOINDEX` | `true` on previews |

## Design

[PRODUCT.md](PRODUCT.md) has the facts. Four things are easy to break by accident:

1. **The page is finished without motion.** A script in `<head>` adds `.motion` to
   `<html>` only when the visitor welcomes it, and removes it after four seconds if
   the code never arrives. Only `.motion` may hide or pin anything.
2. **Nothing is half way.** The doors open once by themselves when somebody arrives, and
   close once at the bottom. A scroll may start them, never steer them. Full-screen
   scenes are `--tall`, their words stay within `--short` (see `globals.css`): phones
   hide their address bar, and a scene of `100svh` then shows a strip under it.
3. **Links jump.** A link to a section goes straight there, and what is on the screen on
   arrival has finished moving (`land` and `settle` in `Motion.tsx`). Do not set
   `scroll-behavior: smooth`: it would crawl through every scene on the way.
4. **The client's drawings are theirs.** The wordmark, the monogram, the frame and
   the glasses in `lib/art.ts` come from their printed bar card. Do not redraw them.

## Going live

The site runs on its own Hetzner server, 168.119.154.50 (ARM), and **`brocnbroll.be` points
there since 21 December 2026**.

| What happens | How |
|---|---|
| Publish | Every push to `main` runs `deploy.yml`: check, build, upload, confirm. Under a minute |
| Publish again by hand | `gh workflow run deploy.yml` |
| Go back a version | Open an older run of Deploy on GitHub and press "Re-run all jobs" |
| Check a pull request | `ci.yml` does the same without publishing |
| Change the container or nginx | By hand, see the top of `deploy/docker-compose.yml` |

The bare domain is the main address and `www` redirects to it, as today.

### The domain

The DNS is at behostings.net: `brocnbroll.be` and `www` are both A records to
`168.119.154.50`. The certificate came by itself and renews by itself. `MX` and `TXT` belong
to the e-mail (the `MX` names `mail.brocnbroll.be`, which does not exist, so no address at
`@brocnbroll.be` can receive anything today).

To go back to the old site: A `198.202.211.1` for the bare domain, CNAME `cdn.webflow.com`
for `www`. Keep the Webflow site until at least 28 December 2026.

### Another website on the same server

`deploy/server/` is the server itself: one Traefik in front of every site, at
`/opt/proxy`. For a new site:

1. `ssh root@168.119.154.50 "/opt/proxy/add-site.sh NAME 'ssh-ed25519 …'"` with the public
   half of a new key. It makes `/opt/NAME` and a user that can only write there.
2. Copy `deploy/docker-compose.yml`, `deploy/nginx.conf` and `deploy.yml` from here, and
   change `brocnbroll` and the domain everywhere.
3. Put the private key and the server's host key in that repository's secrets.

Updating Traefik: change its version, copy `deploy/server/` to `/opt/proxy/` and run
`/opt/proxy/setup.sh` again. The sites are away for a few seconds.

### Still to do

- [ ] **Google Ads.** The old site loads Tag Manager `GTM-TRF7K83T` and Ads tag
      `AW-18518499973`. This draft loads neither. If a campaign is running, add them
      back behind a cookie consent. Since the switch it measures nothing.
- [ ] **Company name and VAT number** for the foot of the page (`footer.legal`, empty
      now, so the line does not show). A Belgian business must show them on its site.
- [ ] **The contact form is not connected.** It checks what is typed, then says that nothing
      was sent and offers the message as an email. Decide who receives the messages, connect
      it in `components/ContactForm.tsx`, and change the text `form.off`.
- [ ] **A privacy note.** Lightspeed's booking bar (below) loads Google reCAPTCHA, which sets
      a Google cookie on every visit, also for people who do not book.
- [ ] Settle the content notes below, the opening hours first: Google reads them too.
- [x] Server, deploy workflow, key (20 December 2026).
- [x] The domain (21 December 2026).
- [ ] **Now:** send `https://brocnbroll.be/sitemap.xml` to Google Search Console.
- [ ] Later, if wanted: RustFS or R2 for the pictures. The site can open without it.

### Booking

Every "Book a table" opens Lightspeed's own booking window on the site, from their script
(`components/Booking.tsx`, asked for by the restaurant on 22 December 2026). It also puts a
bar in the bottom right corner of every page. It loads 2.5 seconds after the page, so the
doors open first; until then, or if it never comes, the buttons open the booking page in
a new tab. Two of its faults are worked around there: on a phone it would stay narrow when
our buttons open it, and when it closes it leaves `overflow: auto` on `<body>`, which stops
the house wall and the beer from standing still. Check both after Lightspeed changes it.

### What search engines get

`lib/seo.ts` writes it all from the content: title, description, canonical, the other
languages (`hreflang`) and a share card per page, plus structured data (restaurant,
hours, place, booking, the questions and answers, and every dish and wine with its price). `app/sitemap.ts` lists the pages
with their pictures. The old site had only `/` and `/nl-be`, and `deploy/nginx.conf`
sends `/nl-be` and `/nl` to `/`. Titles and descriptions are in the
workbook. Never add review scores from Google or Booking.com to the structured data.

## Content notes: to confirm with the client

- **Opening hours.** The old English and Dutch pages disagree. The English hours are
  used in both languages. Lightspeed offers no table before 13:00 on any day, while
  the page opens at 12:00 from Friday to Sunday.
- **"Broc".** Read as *brocante*. Nothing on the page says so yet.
- **New lines written for this draft:** the captions "Under the glass roof", "The
  bar", "The quiet corner" and "Make yourself at home", the headings "Burgers with
  our name on them" and "Look for the roses", and the short text about the bar.
- **"20+ Belgian beers"** comes from the chalkboard at the door. The bar card lists 21.
- **The bar has no seats** (20 December), so no text may promise one.
- **Allergens.** Copied from the print. The stray 7 beside the heading "Side dishes"
  was left out: does it apply to every side dish?
- **Spelling corrected from the print:** "geïnspireer de", "van chef", "gegaard
  Ribbetjes", and two dishes typed with a Cyrillic С.
- **Not on the new menu, so not here:** the shrimp Caesar salad and the scampi burger.
- **French and Spanish** are our translations, the menu and the allergens included. Please
  let somebody who speaks them read the Excel file before launch.
- **The place on the map** (`address.geo`) comes from OpenStreetMap.
- **The clock's weight** was cut off in the photograph. `scripts/masters/weight.mjs`
  completes it by mirroring its own upper half.
- **Phone.** +32 470 94 46 67 is the restaurant's number (22 December): at the bottom of every
  page and for Google. At the top and under Visit, the Dutch page still shows
  +32 470 68 88 41, which the questions give for phone and WhatsApp. Should the Dutch top
  show the restaurant's number too?
- **Questions** (21 December) are the client's own text, translated by us. Two of them do
  not quite agree: the entrance is shared with Hotel Mezonvin, and the hotel plaque at the
  door belongs to the building next door. The note about groups now says 12 or more
  everywhere, as in the answers (it was "more than 12").
- **Wine card** (21 December) replaces the ten wines of the bar card. The sparkling
  Chardonnay 0.0% went from €5 to €6. The card names no allergens. Wine nearly always
  contains sulphites (12), so the filter does not hide it: ask the client.
- **Mussel photographs** (17 December) are matched by what is on the table: lemon and
  celery = natural, wine glass = wine, cream and garlic = garlic cream, curry = Tom Kha.
  None shows beer, so the Antwerp mussels have a close-up of the pot. Right?
  Two more show mussels with cheese and with tomatoes, which are not on the menu.
- **Grimbergen (X-MAS)** is seasonal. Take it off in January.
- **Photographs.** No recognisable faces are used, because nobody has confirmed that
  staff and guests agreed. Still missing: cocktails and the
  doors closed. The fish burger picture in the menu PDF is small (353 px).
- **The doors.** Who painted them, and do they want to be named?

## Where things are

| Path | What |
|---|---|
| `app/` | Routes, styles, sitemap, icons |
| `components/` | One file per scene. `Motion.tsx` moves them |
| `content/` | The registry, the content, the picture list |
| `lib/` | Addresses, opening hours, SEO, the client's drawings |
| `media/` | Photographs, films, menus, logo, and the Excel workbook. [media/README.md](media/README.md) says what is where |
| `public/` | What the site serves. `public/img` is written by `npm run images`, never by hand |
| `scripts/` | Excel, pictures, checks, preview. `masters/` records how the cut-outs were made |
