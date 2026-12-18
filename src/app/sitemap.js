import { projects } from '@/data/projects';
import { absolute } from '@/lib/seo';

/**
 * sitemap.xml: every page, and for each project page every photo and floor plan on it, so Google Images can find
 * them by their descriptive names. Built once at build time.
 */
export const dynamic = 'force-static';

const pages = ['/', '/apartments', '/villas', '/open-plots', '/services', '/about', '/faqs', '/projects/eka-one'];

function projectImages(p) {
  const P = p.project || {};
  const list = [
    p.hero?.img,
    p.overview?.tower?.src,
    p.overview?.plan3d?.src,
    P.plan2d,
    ...(P.units || []).map((u) => u.img3d),
    p.master?.img,
    p.amenities?.img,
    ...(p.gallery || []).map((g) => g.src),
  ];
  return [...new Set(list.filter((s) => s && s.startsWith('/assets/')))].map((s) => absolute(s));
}

export default function sitemap() {
  const now = new Date();
  return [
    ...pages.map((path) => ({ url: absolute(path), lastModified: now, changeFrequency: 'weekly', priority: path === '/' ? 1 : 0.8 })),
    ...projects.map((p) => ({
      url: absolute(`/projects/${p.slug}`),
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
      images: projectImages(p),
    })),
  ];
}
