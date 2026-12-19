import { pagesWithImages } from '@/lib/pageImages';
import { absolute } from '@/lib/seo';

/**
 * sitemap.xml: every page, with every photo, floor plan and master plan on it, so Google Images can find them by
 * their descriptive names. image-sitemap.xml lists the same pictures with titles and in both formats (AVIF and
 * WebP). Built once at build time.
 */
export const dynamic = 'force-static';

const priority = (path) => (path === '/' ? 1 : path.startsWith('/projects/') ? 0.9 : 0.8);

export default function sitemap() {
  const now = new Date();
  return pagesWithImages().map(({ path, images }) => ({
    url: absolute(path),
    lastModified: now,
    changeFrequency: 'weekly',
    priority: priority(path),
    images: images.map((i) => absolute(i.src)),
  }));
}
