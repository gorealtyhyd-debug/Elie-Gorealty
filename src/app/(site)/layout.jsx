import '@/styles/site.css';
import { FontLinks } from '../fonts';
import { baseMetadata, baseViewport } from '../shared-metadata';
import JsonLd from '@/components/seo/JsonLd';
import SmoothScroll from '@/components/layout/SmoothScroll';
import { organizationLd } from '@/lib/seo';

export const metadata = baseMetadata;
export const viewport = baseViewport;

/* Root layout of the inner pages (About, FAQs, Apartments, Villas and every project page). */
export default function SiteLayout({ children }) {
  return (
    <html lang="en-IN">
      <head>
        <FontLinks />
        <JsonLd data={organizationLd()} />
      </head>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
