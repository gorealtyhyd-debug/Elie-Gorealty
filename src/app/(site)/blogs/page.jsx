import PageShell from '@/components/layout/PageShell';
import JsonLd from '@/components/seo/JsonLd';
import BlogsContent from '@/sections/blogs/BlogsContent';
import { blogs } from '@/data/blogs';
import { blogLd } from '@/lib/blogs';
import { absolute, breadcrumbLd, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Hyderabad Property Blog: Areas, Projects & Advice',
  description:
    'Clear, simple reads on buying property in Hyderabad, from GoRealty Property Hub: areas, projects, prices and what to check before you buy.',
  path: '/blogs',
  image: '/assets/img/gorealty-hyderabad-luxury-wood-panelled-living-room.webp',
  keywords: ['Hyderabad real estate blog', 'buying property in Hyderabad', 'Hyderabad property guide'],
});

export default function BlogsPage() {
  return (
    <PageShell variant="listing" active="blogs">
      <BlogsContent />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Blog',
          '@id': absolute('/blogs#blog'),
          url: absolute('/blogs'),
          name: metadata.openGraph.title,
          description: metadata.description,
          inLanguage: 'en-IN',
          publisher: { '@id': absolute('/#organization') },
          blogPost: blogs.map(blogLd).map(({ '@context': _, ...post }) => post),
        }}
      />
      <JsonLd
        data={breadcrumbLd([
          ['Home', '/'],
          ['Blogs', '/blogs'],
        ])}
      />
    </PageShell>
  );
}
