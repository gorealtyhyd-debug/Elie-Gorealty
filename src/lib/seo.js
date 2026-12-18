import { site } from '@/data/site';

export const absolute = (path = '/') => new URL(path, site.url).toString();

/** Page metadata in one call: title, description, canonical address and social cards. */
export function pageMeta({ title, description, path = '/', image }) {
  const images = image ? [{ url: image }] : undefined;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, type: 'website', locale: 'en_IN', images },
    twitter: { card: image ? 'summary_large_image' : 'summary', title, description, images: image ? [image] : undefined },
  };
}

/** The business as structured data (shown on every page). */
export const organizationLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: site.name,
  url: site.url,
  logo: absolute(site.logo.navy),
  telephone: site.phone,
  email: site.email,
  address: { '@type': 'PostalAddress', streetAddress: site.address.street, addressLocality: site.address.city, addressRegion: site.address.region, postalCode: site.address.postalCode, addressCountry: site.address.country },
  sameAs: Object.values(site.social),
});
