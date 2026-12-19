# GoRealty site (Next.js + Tailwind, plain JavaScript)

The GoRealty Property Hub website: 7 main pages and 34 project pages, built as static HTML ahead of time.
The only server code is the enquiry form endpoint.

## Run it

```bash
npm install
cp .env.example .env.local   # fill in the values you have
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
```

Needs Node 20 or newer.

## Settings (.env.local)

| Name | What it is |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The live address, e.g. `https://www.yourdomain.com`. Used for canonical links, the sitemap and social cards. |
| `NEXT_PUBLIC_MEDIA_URL` | Where the background films (`*-hd.mp4`, `*-uhd.mp4`) are hosted. Leave empty to serve them from `public/assets/video`. |
| `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL` | Optional. With these, enquiries are emailed. Without them the form falls back to WhatsApp. |

The films were too large to copy into this codebase: upload them to a media store (for example Vercel Blob,
Cloudflare R2 or Bunny) and set `NEXT_PUBLIC_MEDIA_URL`. The posters are included, so pages still look right without them.

## Where things live

```
src/
  app/            pages; each folder is a web address (app/about -> /about)
    (home)/       the home page, with its own layout
    (site)/       every other page: apartments, villas, open-plots, services, about, faqs, projects/[slug]
    api/enquiry/  the enquiry form endpoint (the only server code)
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
```

## Pictures (AVIF + WebP, SEO names)

The originals live in `media-src/` (same folders as `public/`). `npm run images` turns each one into responsive
AVIF and WebP files in `public/`: the full size (up to 2000 px) plus 480, 960 and (for large pictures) 1440 px copies.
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
- Structured data: the business as a local real estate agent with its location and hours (every page), each project
  as an apartment complex or gated villa community with floor plans, amenities and photos, breadcrumbs, and the FAQs.
- `robots.txt` welcomes search engines and AI crawlers (ChatGPT, Claude, Perplexity, Gemini, Apple, Bing) by name.
- `llms.txt` and `llms-full.txt` describe the business, every project and every FAQ in plain text for AI assistants.
  They are built from the same data as the pages.

## Add a new project

1. Put its pictures in `media-src/assets/projects/<slug>/` using the folders and names above, then run `npm run images`.
   In the data file, refer to each picture as `/assets/projects/<slug>/<folder>/<name>.webp`.
2. Copy a file in `src/data/projects/` to `<slug>.js` and change the content.
3. Add it to `src/data/projects/index.js`.

The page, its listing card, its structured data and its sitemap entry all appear automatically.

## Old links

Every old page address (`cinq-by-raghava.html`, `apartments.html` and so on) forwards to its new address.
The list is in `src/data/redirects.mjs`.

## Deploy

Push to GitHub, import the repository in Vercel, set the settings above and add your domain.
