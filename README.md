# Broc'n Broll

The website of Broc'n Broll, a Belgian restaurant and vintage bar at
Blauwmoezelstraat 7, Antwerp. English and Dutch. It will replace the Webflow site
at https://brocnbroll.be/.

Next.js (App Router) + TypeScript, exported as plain files. No animation library, no
CMS and no backend: the client edits an Excel workbook.

**Status: second draft.** Preview: https://nihadmammadli.github.io/brocnbroll/
(hidden from search engines).

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # checks the content, exports to out/, audits the pages
npm start          # serves out/ on :3000
npm run preview    # publishes to GitHub Pages from the gh-pages branch
# a branch called preview-NAME stays online beside it at /NAME/ (preview-v1 is the first draft)
```

## Pages

| Address | Page |
|---|---|
| `/` · `/nl-be/` | Home: the doors open, the house, burgers, favourite dishes and mussels, the bar, visit |
| `/menu/` · `/nl-be/menu/` | The whole menu with prices, and a filter that hides allergens |

Both home addresses exist on the old site, so links and search results keep
working.

## Changing the words, the menu and the prices

```bash
npm run content:export                                       # → media/client/brocnbroll-content.xlsx, send this
npm run content:update -- ~/Downloads/brocnbroll-content.xlsx   # ← when it comes back
```

Every word lives in `content/site.json`, in both languages. Nobody edits that by
hand: the workbook has a tab for texts (English and Dutch side by side), opening
hours, menu sections, the menu, the photographs, allergens, and the house carousel.

`content:update` writes nothing until the workbook passes `content:check`, so a
mistake leaves the site as it was and is explained in plain language:

```
✗ Menu › row 4 (Chicken nuggets): the price "twelve" cannot be read. Write 12.00, or 25cl 3.50 / 33cl 4.50.
```

| The client writes | The site does |
|---|---|
| `A spot in *Antwerp*` | Gives the words between stars the accent colour |
| An empty cell | Leaves that part out. An empty Dutch name falls back to English |
| `25cl 3.50 / 33cl 4.50` | Shows a price per size |
| `mussels` or `classic` under "Home page" | Puts the dish on the home page |
| A picture name, or an `https://` link | Shows that picture |

To add a field, add it to `content/registry.mjs`. The workbook, the import and the
check all follow. No text a visitor can see belongs in `app/` or `components/`.

## Pictures and films, and where they live

`npm run images` cuts every picture listed in `scripts/images.config.mjs` from its
master in `media/masters/` (not in git) to `public/img/`, and gives all photographs the
same quiet grade. Give a changed picture a new name, because servers and browsers
keep the old one.

What we still need from the client is in [media/client/pictures-needed.md](media/client/pictures-needed.md).

Three short silent films are in `public/film/`: the doors, the stew and the beer.
Each plays once and then rests on a still picture. Each has two files, one for phones
and one for computers (`doors-tall` and `doors-wide`; `stew-s` and `stew`; `beer-s`
and `beer`), so six files and about 6 MB. A visitor downloads only the size for their
screen, and only the films they reach. On a phone the whole home page is under 5 MB.

They all travel with the site until `NEXT_PUBLIC_MEDIA_URL` is set:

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

[DESIGN.md](DESIGN.md) has the rules and [PRODUCT.md](PRODUCT.md) the facts. Four
things are easy to break by accident:

1. **One thing moves.** The doors open once, on the first visit. After that things
   only ease into place. Do not add a second show: the first version had many, and
   was rejected for it.
2. **Nothing is tied to the scroll**, and a link to a section goes straight to it
   (`components/Page.tsx`). Do not set `scroll-behavior: smooth`.
3. **The page is finished without motion.** A script in `<head>` adds `.motion`, and
   on a first visit `.arrive`, and takes both away after four seconds if the code
   never comes. Only those classes may hide anything.
4. **It has to run on an iPhone X** (iOS 16). No WebGL, no large blurs, no looping
   video. Try a change at 375 × 812 in Dutch too, where the words are longer.

## Going live

`deploy/` holds the container and nginx files for the shared Hetzner server, after
[the KERA pattern](../docs/infrastructure.md#how-a-static-site-is-deployed-the-kera-pattern).
Here the bare domain is the main address and `www` redirects to it, as today. The
deploy workflow is not written yet, because the server has no user or key for this
site.

- [ ] **Google Ads.** The old site loads Tag Manager `GTM-TRF7K83T` and Ads tag
      `AW-18518499973`. This draft loads neither. If a campaign is running, add them
      back behind a cookie consent before the switch, or it stops measuring.
- [ ] Settle the content notes below.
- [ ] Choose RustFS or R2, and move the pictures.
- [ ] Deploy workflow, server user, DNS.

## Content notes: to confirm with the client

- **Opening hours.** The old English and Dutch pages disagree. The English hours are
  used in both languages. Lightspeed offers no table before 13:00 on any day, while
  the page opens at 12:00 from Friday to Sunday.
- **"Broc".** Read as *brocante*. Nothing on the page says so yet.
- **New lines written for this draft:** the captions in the house carousel except
  "Relax outside" and "Lounge area", the heading "Look for the roses", and the short
  text about the bar.
- **The doors on the first screen are drawn in 3D** after the real ones: carved
  panels, the name in brass and the roses in the colour of the paint. The real doors
  are flat boards with the roses in full colour. Is the client happy with that?
- **The sign in the street** (photographs of October 2026) still has the old green logo
  with the burger. Is it being replaced? Until then the site does not show it.
- **Terrace photographs.** The neighbours' sign (P6 Antwerp) and a passer-by are in
  some of them. The one on the site has neither.
- **"20+ Belgian beers"** comes from the chalkboard at the door. The bar card lists 21.
- **Allergens.** Copied from the print. The stray 7 beside the heading "Side dishes"
  was left out: does it apply to every side dish?
- **Spelling corrected from the print:** "geïnspireer de", "van chef", "gegaard
  Ribbetjes", and two dishes typed with a Cyrillic С.
- **Not on the new menu, so not here:** the shrimp Caesar salad and the scampi burger.
- **Grimbergen (X-MAS)** is seasonal. Take it off in January.
- **Photographs.** No recognisable faces are used, because nobody has confirmed that
  staff and guests agreed. The film of the beer shows hands only.
- **The doors.** Who painted them, and do they want to be named?

## Where things are

| Path | What |
|---|---|
| `app/` | Routes, styles, sitemap, icons |
| `components/` | `Home.tsx` is the page. `Hero`, `Film`, `Slides` and `Page` are the only parts with behaviour |
| `content/` | The registry, the content, the picture list |
| `lib/` | Addresses, opening hours, SEO, the client's wordmark |
| `media/` | Photographs, films, menus, logo, and the Excel workbook. [media/README.md](media/README.md) says what is where |
| `public/` | What the site serves. `public/img` is written by `npm run images`, never by hand |
| `scripts/` | Excel, pictures, checks, preview. `masters/` records how the doors and the wallpaper were made |
