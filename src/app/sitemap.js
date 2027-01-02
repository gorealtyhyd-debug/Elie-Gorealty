import { allCollections } from '@/lib/collections';
import { lastModified } from '@/lib/lastModified';
import { pagesWithImages } from '@/lib/pageImages';
import { absolute } from '@/lib/seo';

/**
 * sitemap.xml: every page, with every photo, floor plan and master plan on it, so Google Images can find them by
 * their descriptive names. image-sitemap.xml lists the same pictures with titles and in both formats (AVIF and
 * WebP). Built once at build time.
 */
export const dynamic = 'force-static';

const LISTS = ['src/data/listings.js', 'src/data/collections.js', 'src/lib/collections.js', 'src/sections/collections'];

/* The files whose changes change a page. */
const SOURCES = {
  '/': ['src/app/(home)', 'src/sections/home', 'src/data/home.js', 'src/data/listings.js'],
  '/apartments': [...LISTS, 'src/app/(site)/apartments', 'src/sections/listings'],
  '/villas': [...LISTS, 'src/app/(site)/villas', 'src/sections/listings'],
  '/open-plots': ['src/app/(site)/open-plots', 'src/sections/open-plots'],
  '/services': ['src/app/(site)/services', 'src/sections/services'],
  '/property-advisory': [
    'src/app/(site)/property-advisory',
    'src/sections/property-advisory',
    'src/data/propertyAdvisory.js',
  ],
  '/investor-desk': ['src/app/(site)/investor-desk', 'src/sections/investor-desk', 'src/data/investorDesk.js'],
  '/commercial-property-advisory': [
    'src/app/(site)/commercial-property-advisory',
    'src/sections/commercial',
    'src/data/commercial.js',
  ],
  '/elite-hni-ultrahni-private-client-advisory': ['src/app/(site)/elite-hni-ultrahni-private-client-advisory', 'src/sections/hni', 'src/data/hni.js'],
  '/about': ['src/app/(site)/about', 'src/sections/about', 'src/data/about.js'],
  '/contact-us': ['src/app/(site)/contact-us', 'src/sections/contact', 'src/data/contact.js'],
  '/faqs': ['src/app/(site)/faqs', 'src/data/faqs.js'],
  '/blogs': ['src/app/(site)/blogs/page.jsx', 'src/sections/blogs', 'src/data/blogs'],
  '/projects/eka-one': ['src/app/(site)/projects/eka-one'],
};
const sourcesOf = (path) => {
  if (path.startsWith('/blogs/')) return [`src/data/blogs/${path.split('/blogs/')[1]}.js`];
  const slug = path.split('/projects/')[1];
  return (
    SOURCES[path] || [
      `src/data/projects/${slug}.js`,
      `src/data/plans/${slug}.js`,
      'src/lib/projectAnswers.js',
      'src/sections/project/ProjectQuestions.jsx',
    ]
  );
};

export default function sitemap() {
  const pages = pagesWithImages().map(({ path, images }) => ({
    url: absolute(path),
    lastModified: lastModified(sourcesOf(path)),
    images: images.map((i) => absolute(i.src)),
  }));
  const lists = lastModified(LISTS);
  const searches = ['/hyderabad', ...allCollections.map((c) => c.href)].map((path) => ({
    url: absolute(path),
    lastModified: lists,
  }));
  return [...pages, ...searches];
}
