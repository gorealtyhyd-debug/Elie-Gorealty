import { absolute } from '@/lib/seo';

/** robots.txt: everything may be crawled; points crawlers at the sitemap. */
export const dynamic = 'force-static';

export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: absolute('/sitemap.xml'),
  };
}
