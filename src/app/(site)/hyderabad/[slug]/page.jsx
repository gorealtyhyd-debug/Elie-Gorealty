import { notFound } from 'next/navigation';
import CollectionPage from '@/sections/collections/CollectionPage';
import JsonLd from '@/components/seo/JsonLd';
import { ownPhotos } from '@/data/listings';
import { allCollections, collectionBySlug } from '@/lib/collections';
import { absolute, breadcrumbLd, faqLd, pageMeta } from '@/lib/seo';

/* The search pages ("apartments in Kokapet", "property under ₹5 crore"): see data/collections.js. */
export const dynamicParams = false;
export function generateStaticParams() {
  return allCollections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = collectionBySlug[slug];
  if (!c) return {};
  return pageMeta({
    title: c.title,
    description: c.description,
    path: c.href,
    image: ownPhotos[c.rows.find((r) => ownPhotos[r.name])?.name]?.[0],
    imageAlt: `${c.label}, Hyderabad`,
    keywords: [c.label, `${c.label} Hyderabad`, ...c.rows.slice(0, 12).map((r) => r.name)],
  });
}

export default async function Page({ params }) {
  const { slug } = await params;
  const c = collectionBySlug[slug];
  if (!c) notFound();
  const list = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': absolute(c.href),
    url: absolute(c.href),
    name: c.title,
    description: c.description,
    isPartOf: { '@id': absolute('/#website') },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: c.count,
      itemListElement: c.rows.map((r, i) => ({ '@type': 'ListItem', position: i + 1, name: r.name, url: absolute(r.href) })),
    },
  };
  return (
    <>
      <CollectionPage c={c} />
      <JsonLd data={list} />
      <JsonLd data={faqLd(c.href, c.answers)} />
      <JsonLd data={breadcrumbLd([['Home', '/'], ['Hyderabad', '/hyderabad'], [c.label, c.href]])} />
    </>
  );
}
