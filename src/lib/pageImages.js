import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { blogs } from '@/data/blogs';
import { projects } from '@/data/projects';
import { site } from '@/data/site';
import { poster } from '@/lib/media';
import { projectPlace, withSeoAlts } from '@/lib/projectSeo';
import { isResponsive } from '@/lib/picture';

/**
 * Every picture on every page, with a title for each, for sitemap.xml and image-sitemap.xml. Build time only
 * (it reads the page source files to find the pictures on the fixed pages).
 */

const ASSET = /\/assets\/[A-Za-z0-9_./-]+\.webp/g;
const POSTER = /poster\('(\w+)'\)|film:\s*'(\w+)'/g;

/** Pictures named in some source files (sections and data), in the order they appear. */
function fromSources(files) {
  const out = [];
  for (const f of files) {
    let text = '';
    try {
      text = readFileSync(path.join(/*turbopackIgnore: true*/ process.cwd(), f), 'utf8');
    } catch {
      continue;
    }
    out.push(...(text.match(ASSET) || []));
    for (const m of text.matchAll(POSTER)) out.push(poster(m[1] || m[2]));
  }
  return out;
}

/** A readable title from a file name: "gorealty-hyderabad-luxury-sky-garden-towers" -> "Luxury sky garden towers, Hyderabad". */
function titleFromName(src) {
  const words = src
    .split('/')
    .pop()
    .replace(/\.webp$/, '')
    .replace(/^gorealty-hyderabad-/, '')
    .replace(/-/g, ' ');
  return `${words.charAt(0).toUpperCase()}${words.slice(1)}, Hyderabad`;
}

/** Strings anywhere in a project's data that are pictures, with the alt text given next to them. */
function walk(value, found, alt) {
  if (typeof value === 'string') {
    if (isResponsive(value)) found.push([value, alt]);
  } else if (Array.isArray(value)) value.forEach((v) => walk(v, found, alt));
  else if (value && typeof value === 'object') {
    const here = value.alt || value.cap || alt;
    for (const v of Object.values(value)) walk(v, found, here);
  }
}

const STATIC_PAGES = {
  '/': ['src/sections/home', 'src/data/home.js', 'src/data/listings.js'],
  '/apartments': ['src/sections/listings/ListingPage.jsx', 'src/data/listings.js'],
  '/villas': ['src/sections/listings/ListingPage.jsx', 'src/data/listings.js'],
  '/open-plots': ['src/sections/open-plots/OpenPlotsContent.jsx'],
  '/services': ['src/sections/services/ServicesContent.jsx'],
  '/property-advisory': ['src/sections/property-advisory/AdvisoryContent.jsx', 'src/data/propertyAdvisory.js'],
  '/investor-desk': ['src/sections/investor-desk/InvestorContent.jsx', 'src/data/investorDesk.js'],
  '/commercial-property-advisory': ['src/data/commercial.js'],
  '/elite-hni-ultrahni-private-client-advisory': ['src/data/hni.js'],
  '/nri-connect': ['src/sections/nri/NriContent.jsx', 'src/data/nri.js'],
  '/about': ['src/sections/about/AboutContent.jsx', 'src/data/about.js'],
  '/contact-us': ['src/sections/contact/ContactContent.jsx'],
  '/faqs': ['src/app/(site)/faqs/page.jsx', 'src/data/faqs.js'],
  '/blogs': ['src/sections/blogs/BlogsContent.jsx'],
  '/projects/eka-one': ['src/app/(site)/projects/eka-one/page.jsx'],
};

function expand(entries) {
  const files = [];
  for (const e of entries) {
    if (e.endsWith('.js') || e.endsWith('.jsx')) files.push(e);
    else {
      try {
        for (const f of readdirSync(path.join(/*turbopackIgnore: true*/ process.cwd(), e))) files.push(`${e}/${f}`);
      } catch {
        /* folder missing */
      }
    }
  }
  return files;
}

const dedupe = (list) => {
  const seen = new Map();
  for (const [src, title] of list) if (!seen.has(src)) seen.set(src, title);
  return [...seen].map(([src, title]) => ({ src, title }));
};

/** [{ path, images: [{ src, title }] }] for every page of the site. */
export function pagesWithImages() {
  const fixed = Object.entries(STATIC_PAGES).map(([p, entries]) => {
    let list = fromSources(expand(entries)).filter(isResponsive);
    // The listing pages show only their own film still plus the cards
    if (p === '/apartments') list = list.filter((s) => !/villa-aerial-view/.test(s));
    if (p === '/villas') list = list.filter((s) => !/apartment-towers/.test(s));
    return { path: p, images: dedupe(list.map((s) => [s, titleFromName(s)])) };
  });
  const projectPages = projects.map((raw) => {
    const p = withSeoAlts(raw);
    const { name, place } = projectPlace(p);
    const found = [];
    walk(p, found, `${name}, ${place}`);
    return { path: `/projects/${p.slug}`, images: dedupe(found.map(([s, alt]) => [s, alt || `${name}, ${place}`])) };
  });
  const articles = blogs.map((b) => ({
    path: `/blogs/${b.slug}`,
    images: dedupe([[b.img, b.alt], ...(b.body.match(ASSET) || []).map((s) => [s, titleFromName(s)])]),
  }));
  return [...fixed, ...projectPages, ...articles];
}

export const brandImages = () => [site.logo.navy, site.logo.white];
