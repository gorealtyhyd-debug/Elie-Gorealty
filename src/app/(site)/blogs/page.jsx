import PageShell from '@/components/layout/PageShell';
import BlogsComingSoon from '@/sections/blogs/BlogsComingSoon';
import { pageMeta } from '@/lib/seo';

/* Coming soon: kept out of search results (and the sitemap) until there are articles to read. When the first one
   is published, remove `robots` here and add '/blogs' to STATIC_PAGES in src/lib/pageImages.js. */
export const metadata = {
  ...pageMeta({
    title: 'Blogs — coming soon',
    description: 'The GoRealty blog is coming soon: clear, simple reads on buying property in Hyderabad.',
    path: '/blogs',
  }),
  robots: { index: false, follow: true },
};

export default function BlogsPage() {
  return (
    <PageShell variant="plots" active="blogs">
      <BlogsComingSoon />
    </PageShell>
  );
}
