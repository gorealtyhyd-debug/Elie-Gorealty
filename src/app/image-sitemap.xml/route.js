import { pagesWithImages } from '@/lib/pageImages';
import { absolute } from '@/lib/seo';

/**
 * image-sitemap.xml: for every page, each picture on it in WebP and AVIF, with a title and caption that name the
 * project and its area. Picture files are named builder-project-type-locality-subject
 * (e.g. urbanrise-the-lifescape-villas-rajendra-nagar-modern-villa-with-pool.webp). Built once at build time.
 */
export const dynamic = 'force-static';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function GET() {
  const urls = pagesWithImages()
    .filter((p) => p.images.length)
    .map(({ path, images }) => {
      const pics = images
        .flatMap(({ src, title }) =>
          [src, src.replace(/\.webp$/, '.avif')].map(
            (u) => `    <image:image>\n      <image:loc>${esc(absolute(u))}</image:loc>\n      <image:title>${esc(title)}</image:title>\n      <image:caption>${esc(title)}</image:caption>\n    </image:image>`
          )
        )
        .join('\n');
      return `  <url>\n    <loc>${esc(absolute(path))}</loc>\n${pics}\n  </url>`;
    })
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
