import { site, seo } from '@/data/site';

export const absolute = (path = '/') => new URL(path, site.url).toString();

/**
 * A description short enough for search results, which cut it at about 160 characters: as many whole sentences as
 * fit, then the first extra that still fits. The full text stays in the structured data and in llms-full.txt.
 */
const LIMIT = 165;
export function brief(text = '', extras = []) {
  const sentences = text.match(/.+?(?<!\bNo)[.?!](?=\s|$)/g) || [text];
  let out = sentences[0];
  if (out.length > LIMIT) {
    const cut = out.slice(0, LIMIT);
    const comma = Math.max(cut.lastIndexOf(', '), cut.lastIndexOf(': '));
    out = `${cut.slice(0, comma > 60 ? comma : cut.lastIndexOf(' '))}.`;
  }
  for (const s of sentences.slice(1)) {
    if (`${out} ${s.trim()}`.length > LIMIT) break;
    out += ` ${s.trim()}`;
  }
  const extra = extras.find((e) => `${out} ${e}`.length <= LIMIT && !out.includes(e));
  return extra ? `${out} ${extra}` : out;
}

/** The brand is added after a title only when the whole line still fits in search results. */
const TITLE = 65;
const fitTitle = (title) => (`${title} | ${site.shortName}`.length > TITLE ? { absolute: title } : title);

/** A service GoRealty offers, as structured data. */
export const serviceLd = ({ name, description, path, audience, offers = [] }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': absolute(`${path}#service`),
  name,
  description,
  url: absolute(path),
  serviceType: name,
  provider: { '@id': absolute('/#organization') },
  areaServed: { '@type': 'City', name: 'Hyderabad' },
  ...(audience ? { audience: { '@type': 'Audience', audienceType: audience } } : {}),
  ...(offers.length
    ? {
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name,
          itemListElement: offers.map((o) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: o } })),
        },
      }
    : {}),
});

/** Questions and answers that are shown on the page, as structured data. */
export const faqLd = (path, items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': absolute(`${path}#faq`),
  mainEntity: items.map(([q, a]) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
});

const uniq = (list) => [...new Set(list.filter(Boolean).map((k) => k.trim().toLowerCase()))];

/**
 * Page metadata in one call: title, description, keywords, canonical address, social cards, crawler directives
 * and the place the page is about (geo tags), so search engines and AI answer engines can match the page to
 * searches like "4 BHK apartments in Kokapet".
 */
export function pageMeta({ title, description, path = '/', image, imageAlt, keywords = [], place }) {
  const images = image
    ? [{ url: image, width: 2000, alt: imageAlt || title }]
    : [{ url: seo.defaultImage, alt: site.name }];
  const geo = place || seo.geo;
  return {
    title: fitTitle(title),
    description,
    keywords: uniq([...keywords, ...seo.keywords]).slice(0, 30),
    alternates: { canonical: path, languages: { 'en-IN': path, 'x-default': path } },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: { title, description, url: path, siteName: site.legalName, type: 'website', locale: 'en_IN', images },
    twitter: { card: 'summary_large_image', title, description, images: images.map((i) => i.url) },
    other: {
      'geo.region': geo.region,
      'geo.placename': geo.placename,
      ...(geo.lat ? { 'geo.position': `${geo.lat};${geo.lng}`, ICBM: `${geo.lat}, ${geo.lng}` } : {}),
    },
  };
}

/** Breadcrumb trail as structured data: [['Home', '/'], ['Apartments', '/apartments'], ...]. */
export const breadcrumbLd = (trail) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: absolute(path),
  })),
});

/** The business as structured data (shown on every page): a local real estate agency in Hyderabad. */
export const organizationLd = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['RealEstateAgent', 'LocalBusiness'],
      '@id': absolute('/#organization'),
      name: site.name,
      legalName: site.legalName,
      alternateName: [site.shortName, 'GoRealty Hyderabad', 'GoRealty Property Hub Hyderabad'],
      description: site.description,
      url: site.url,
      logo: absolute(site.logo.navy),
      image: absolute(seo.defaultImage),
      telephone: site.phone,
      ...(site.email ? { email: site.email } : {}),
      priceRange: '₹₹₹₹',
      currenciesAccepted: 'INR',
      address: {
        '@type': 'PostalAddress',
        streetAddress: site.address.street,
        addressLocality: site.address.city,
        addressRegion: site.address.region,
        postalCode: site.address.postalCode,
        addressCountry: site.address.country,
      },
      geo: { '@type': 'GeoCoordinates', latitude: seo.geo.lat, longitude: seo.geo.lng },
      hasMap: seo.mapUrl,
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '09:00',
          closes: '22:30',
        },
      ],
      areaServed: [
        { '@type': 'City', name: 'Hyderabad', containedInPlace: { '@type': 'State', name: 'Telangana' } },
        ...seo.localities.map((name) => ({ '@type': 'Place', name: `${name}, Hyderabad` })),
      ],
      knowsAbout: seo.topics,
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: site.phone,
          contactType: 'sales',
          areaServed: 'IN',
          availableLanguage: ['English', 'Telugu', 'Hindi'],
        },
        {
          '@type': 'ContactPoint',
          telephone: site.phone2,
          contactType: 'customer support',
          areaServed: ['IN', 'AE', 'US', 'GB'],
          availableLanguage: ['English', 'Telugu', 'Hindi'],
        },
      ],
      sameAs: Object.values(site.social),
    },
    {
      '@type': 'WebSite',
      '@id': absolute('/#website'),
      url: absolute('/'),
      // the site name Google shows above the address; the alternatives are in order of preference
      name: site.legalName,
      alternateName: [site.name, site.shortName, new URL(site.url).hostname],
      inLanguage: 'en-IN',
      publisher: { '@id': absolute('/#organization') },
    },
  ],
});
