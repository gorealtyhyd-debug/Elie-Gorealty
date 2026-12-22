import '@/styles/site.css';
import Link from 'next/link';
import { FontLinks } from './fonts';
import { icons } from './shared-metadata';
import PageShell from '@/components/layout/PageShell';

export const metadata = { title: 'Page not found — GoRealty Property Hub', robots: { index: false }, icons };

/* Shown for any address that has no page. */
export default function GlobalNotFound() {
  return (
    <html lang="en-IN">
      <head>
        <FontLinks />
      </head>
      <body>
        <PageShell variant="listing">
          <section className="lhero" data-dark style={{ minHeight: '70vh' }}>
            <h1>
              This page has <em>moved.</em>
            </h1>
            <p>The address may be old or mistyped. Every project is one click away from the lists below.</p>
            <p className="mt-6 flex flex-wrap gap-3">
              <Link className="pill pill-paper" href="/apartments">
                Apartments
              </Link>
              <Link className="pill pill-line" href="/villas">
                Villas
              </Link>
              <Link className="pill pill-line" href="/">
                Home
              </Link>
            </p>
          </section>
        </PageShell>
      </body>
    </html>
  );
}
