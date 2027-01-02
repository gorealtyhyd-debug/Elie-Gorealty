# GoRealty site (Next.js + Tailwind, plain JavaScript)

The GoRealty Property Hub website: the main pages, 109 project pages and the search pages, built as a plain static site (HTML, CSS, JS and
images) with no server code, ready for Hostinger or any web host.

## Run it

```bash
npm install
cp .env.example .env.local   # fill in the values you have
npm run dev                  # http://localhost:3000
npm run build                # writes dist/, ready to upload
npm start                    # preview dist/ locally
```

Needs Node 20 or newer.

## Settings (.env.local)

| Name | What it is |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The live address, `https://gorealty.co.in` (the default). Used for canonical links, the sitemap and social cards. |
| `NEXT_PUBLIC_MEDIA_URL` | Where the background films (`*-hd.mp4`, `*-uhd.mp4`) are hosted. Leave empty to serve them from `public/assets/video`. |

The films were too large to copy into this codebase: upload them to a media store (for example Vercel Blob,
Cloudflare R2 or Bunny) and set `NEXT_PUBLIC_MEDIA_URL`. The posters are included, so pages still look right without them.

## Leads (Privyr CRM)

Every form (Enquire now popup, home page enquiry, open plots early access, coming-soon project alerts) opens
WhatsApp with the visitor's details and also posts the lead straight from the browser to the Privyr webhook set in
`src/data/site.js` (`leadWebhook`). Each lead carries:

- **Lead Source**: Google Ads, Meta Ads, Organic search (Google), Organic social (Instagram), Referral (site), Direct, ...
- **UTM Source / Medium / Campaign / Term / Content / ID**, **GCLID**, **FBCLID**, **Referrer** and **Landing Page**
- **Interested In**, **Message**, **Form**, **Page URL** and **Submitted At**

The source is remembered for 90 days (`src/lib/leads.js`), so a visitor who clicks an ad and enquires later is still
counted for that ad. Tag every ad link with UTM parameters; for Meta ads use for example
`utm_source=facebook&utm_medium=paid&utm_campaign={{campaign.name}}&utm_content={{ad.name}}`. Google Ads adds `gclid`
by itself when auto-tagging is on.

## Private meetings (HNI Connect)

Every Enquire now on HNI Connect leads to the booking section of the page (`src/sections/hni/PrivateMeeting.jsx`), not to
the popup: any time, day or night (`src/data/booking.js`). A time that is over or taken on the day chosen moves to the next day. Zoom is chosen at the start; Google Meet is the other choice. To close some hours, put an event in the GoRealty Google Calendar. The Gmail is required, because the
invite goes to it; name, number and property details are optional. A Google script in the GoRealty account
creates the meeting and sends the invite; the lead goes to Privyr with the meeting link. Setup:
`apps-script/private-meeting/README.md`. The section needs `bookingUrl` in
`src/data/site.js`.

## Deploy on Hostinger

1. `npm run build`. It writes `dist/`: one HTML file per page, `_next/` (scripts and styles), `assets/`,
   `sitemap.xml`, `robots.txt`, `404.html` and `.htaccess`.
2. Upload everything inside `dist/` (including the hidden `.htaccess`) to `public_html`.

The `.htaccess` (made by `scripts/hostinger.mjs`) serves clean addresses (`/about` from `about.html`), forwards every
old address in `src/data/redirects.mjs` with a 301, sends visitors to `https://` + the exact domain (`gorealty.co.in`, from
`NEXT_PUBLIC_SITE_URL`), shows `404.html` for missing pages and sets caching.

## Where things live

```
src/
  app/            pages; each folder is a web address (app/about -> /about)
    (home)/       the home page, with its own layout
    (site)/       every other page: apartments, villas, open-plots, services, property-advisory, commercial-property-advisory, investor-desk, nri-connect, elite-hni-ultrahni-private-client-advisory (HNI Connect), about, contact-us, faqs, projects/[slug]
    sitemap.js    sitemap.xml with every page and every photo and floor plan on it
    image-sitemap.xml/  every picture in WebP and AVIF with titles
    llms.txt/, llms-full.txt/  plain-text guides for AI answer engines
    robots.js     robots.txt
  components/     reusable pieces: header, menus, footer, buttons, cards, forms, JSON-LD
  sections/       the big blocks of each page, grouped by page
  features/       interactive parts: 3D walkthrough, floor plans, price calculator, listing filters
  data/           all the content: one file per project in data/projects, plus site, home, faqs, listings
  lib/            helpers: SEO, structured data, WhatsApp links, formatting
  hooks/          small React hooks
  styles/         Tailwind setup and the design styles
public/
  assets/projects/<project>/   gallery/, floor-plans/, master-plan/, walkthrough/
  assets/builders/             builder logos
  walkthrough/                 the 3D walkthrough engine (loaded only when someone opens it)
                               home3d-villa.js + villa-kit/ build the villa interiors; licences in villa-kit/CREDITS.txt
```

## Pictures (AVIF + WebP, SEO names)

The originals live in `media-src/` (same folders as `public/`). `npm run images` turns each one into responsive
AVIF and WebP files in `public/`: the full size (up to 2000 px) plus 480, 960 and (for large pictures) 1440 px copies.
A name ending in `-ultra-hd` keeps up to 3840 px and also gets a 1920 px copy.
Pictures that have not changed are skipped, so it is quick to re-run. Pages always point at the full-size `.webp`;
the `<Img>` / `<Picture>` components (`src/components/ui`) add the AVIF and the smaller sizes, so phones download
small files and modern browsers get AVIF.

Every file is named builder, then project, then home type, then locality, then what it shows:

- `urbanrise-the-lifescape-villas-rajendra-nagar-modern-villa-with-pool.webp`
- `raghava-cinq-apartments-financial-district-4-bhk-3575-sft-3d-floor-plan.webp`
- `western-marina-apartments-nanakramguda-master-plan.webp`

General photos start with `gorealty-hyderabad-`. When a project page shows a shared representative photo, a copy is
published under the project's own name (listed in `media-src/aliases.json`).

Alt text is built from the project's data (`withSeoAlts` in `src/lib/projectSeo.js`). Every picture on every page is
listed in `sitemap.xml`, and in `image-sitemap.xml` in both formats with a title.

## Search and AI answers (SEO and GEO)

- Each page has a title, description, keywords, canonical address, social card and geo tags (`src/lib/seo.js`).
  Project pages get their keywords from the project data: name, builder, locality, BHK, "luxury villas in ..." and so on.
- Descriptions are cut to whole sentences that fit in search results (`brief`), and long titles leave the brand name out.
- Structured data: the business as a local real estate agent with its location and hours (every page), each project
  as an apartment complex or gated villa community with floor plans, amenities and photos, breadcrumbs, services, articles, and every set of questions shown on a page.
- `robots.txt` welcomes search engines and AI crawlers (ChatGPT, Claude, Perplexity, Gemini, Apple, Bing) by name.
- `llms.txt` and `llms-full.txt` describe the business, every project, every article and every FAQ in plain text for AI assistants.
  They are built from the same data as the pages.

- Search pages (`/hyderabad/...`, listed in `src/data/collections.js`): one page for each real kind of search, such as
  apartments in Kokapet, 4 BHK, high-rise, under ₹5 crore or a builder's projects. Their projects, tables and answers
  come from the project data. Keep the list short: Google treats many near-identical keyword pages as spam.
- Every project page ends with questions and answers made from its own facts (`src/lib/projectAnswers.js`). They never
  quote a price from the sample rate.
- `sitemap.xml` takes each page's "last changed" date from git, so build from a full clone.
- `npm run indexnow` tells Bing and the other IndexNow engines which live pages changed. A GitHub Action runs it daily.
  Google does not use IndexNow: it reads the sitemap, which is submitted in Search Console.

## Add a new project

1. Put its pictures in `media-src/assets/projects/<slug>/` using the folders and names above, then run `npm run images`.
   In the data file, refer to each picture as `/assets/projects/<slug>/<folder>/<name>.webp`.
2. Copy a file in `src/data/projects/` to `<slug>.js` and change the content.
3. Add it to `src/data/projects/index.js`.
4. Add its line to `src/data/listings.js` and check its launch stage (below). This is required for every project.

Two optional sections need only data: `plans` shows the developer's floor plans with a viewer, and `amenityList` shows amenities
as a plain list. A `master` with no `pins` and `items` shows the plan at full width. Add the names to `order` where they belong.

The page, its listing card, its structured data and its sitemap entry all appear automatically.

## Launch stage

Every project is in one stage, worked out in `src/lib/launchStage.js` and nowhere else. The Status filter, the chips on
the cards, the search, the New launches page and `llms.txt` all follow it.

| Stage | When | Status filter |
| --- | --- | --- |
| Prelaunch | `rera: false`: no TS RERA number yet | Prelaunch |
| New launch | registered, completion in 2030 or later (`NEW_FROM_YEAR`) | New launch |
| Already launched | registered, completion before that | Under construction |
| Ready | "Ready to move", or the completion date has passed | Ready to move |

When you add a project:

1. Look up its TS RERA number and its completion date, and fill in `rera`, `reraNo` and `completion`.
2. If you know the real launch date and it does not match the table, add `launch: true` (launched in the last two years)
   or `launch: false`.
3. Without a completion date you must add `launch`. `npm run build` stops with the project's name until you do.
4. When a prelaunch project gets its number, set `rera: true`, `reraNo` and `completion`. It moves by itself.

## Add a blog article

Copy a file in `src/data/blogs/` to `<slug>.js`, change the content, and add it at the top of the list in
`src/data/blogs/index.js`. Its page, its card on `/blogs` and its sitemap entry appear automatically.

## Old links

Every old page address (`cinq-by-raghava.html`, `apartments.html` and so on) forwards to its new address through
the `.htaccess`. The list is in `src/data/redirects.mjs`.
