import { notFound } from 'next/navigation';
import PageShell from '@/components/layout/PageShell';
import JsonLd from '@/components/seo/JsonLd';
import BlogArticle from '@/sections/blogs/BlogArticle';
import { blogBySlug, blogs } from '@/data/blogs';
import { blogLd, blogPath } from '@/lib/blogs';
import { breadcrumbLd, pageMeta } from '@/lib/seo';

export const dynamicParams = false;
export function generateStaticParams() {
  return blogs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }) {
  const b = blogBySlug[(await params).slug];
  if (!b) return {};
  const meta = pageMeta({
    title: b.title,
    description: b.description,
    path: blogPath(b),
    image: b.img,
    imageAlt: b.alt,
  });
  return {
    ...meta,
    openGraph: { ...meta.openGraph, type: 'article', ...(b.date ? { publishedTime: b.date } : {}) },
  };
}

export default async function BlogPage({ params }) {
  const { slug } = await params;
  const b = blogBySlug[slug];
  if (!b) notFound();
  const i = blogs.indexOf(b);
  const more = [...blogs.slice(i + 1), ...blogs.slice(0, i)].slice(0, 3);
  return (
    <PageShell variant="listing blog" active="blogs">
      <BlogArticle b={b} more={more} />
      <JsonLd data={blogLd(b)} />
      <JsonLd
        data={breadcrumbLd([
          ['Home', '/'],
          ['Blogs', '/blogs'],
          [b.title, blogPath(b)],
        ])}
      />
    </PageShell>
  );
}
