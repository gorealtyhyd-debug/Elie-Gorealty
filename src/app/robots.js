import { absolute } from '@/lib/seo';

/** robots.txt: everything may be crawled except the enquiry endpoint; points crawlers at the sitemap. */
export const dynamic = 'force-static';

export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: '/api/' }],
    sitemap: absolute('/sitemap.xml'),
  };
}
