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
    sitemap.js    sitemap.xml with every page and every project photo and floor plan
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

## Naming rules (SEO)

Files are named builder, then project, then what the picture shows, in lowercase with hyphens:

- `raghava-cinq/floor-plans/raghava-cinq-4-bhk-3584-sft-3d-floor-plan.webp`
- `western-marina/master-plan/western-marina-master-plan-nanakramguda-hyderabad.jpg`
- `dsr-w/gallery/dsr-w-towers-on-the-kondapur-main-road.webp`

Alt text is built from the project's data (`withSeoAlts` in `src/lib/projectSeo.js`), for example
"Western Marina: by the lake, Nanakramguda, Hyderabad". Every project photo and plan is listed in `sitemap.xml`.

## Add a new project

1. Put its pictures in `public/assets/projects/<slug>/` using the folders and names above.
2. Copy a file in `src/data/projects/` to `<slug>.js` and change the content.
3. Add it to `src/data/projects/index.js`.

The page, its listing card, its structured data and its sitemap entry all appear automatically.

## Old links

Every old page address (`cinq-by-raghava.html`, `apartments.html` and so on) forwards to its new address.
The list is in `src/data/redirects.mjs`.

## Deploy

Push to GitHub, import the repository in Vercel, set the settings above and add your domain.
