import { site } from '@/data/site';
import { absolute } from '@/lib/seo';

export const blogPath = (b) => `/blogs/${b.slug}`;

/** "18 December 2026" */
export const blogDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

/** Minutes to read, at 200 words a minute. */
export const readingTime = (b) =>
  Math.max(
    1,
    Math.round(
      b.body
        .replace(/<[^>]+>/g, ' ')
        .trim()
        .split(/\s+/).length / 200
    )
  );

/** One article as structured data. */
export const blogLd = (b) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: b.title,
  description: b.description,
  image: absolute(b.img),
  ...(b.date ? { datePublished: b.date } : {}),
  author: { '@type': 'Organization', '@id': absolute('/#organization'), name: site.name },
  publisher: { '@id': absolute('/#organization') },
  mainEntityOfPage: absolute(blogPath(b)),
  inLanguage: 'en-IN',
});
