import '@/styles/home.css';
import { FontLinks } from '../fonts';
import { baseMetadata, baseViewport } from '../shared-metadata';
import JsonLd from '@/components/seo/JsonLd';
import { organizationLd } from '@/lib/seo';

export const metadata = baseMetadata;
export const viewport = baseViewport;

/* Root layout of the home page. It has its own stylesheet (the home page design), separate from the inner pages. */
export default function HomeLayout({ children }) {
  return (
    <html lang="en-IN">
      <head>
        <FontLinks />
        <JsonLd data={organizationLd()} />
      </head>
      <body>{children}</body>
    </html>
  );
}
