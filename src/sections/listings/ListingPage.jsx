import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import Film from '@/components/ui/Film';
import ListingExplorer from '@/features/listings/ListingExplorer';
import { poster } from '@/lib/media';
import { site } from '@/data/site';
import Img from '@/components/ui/Img';

/** Copy for the two listing pages. */
export const LISTING_COPY = {
  apartments: {
    film: 'towers',
    crumb: 'Apartments',
    h1: (
      <>
        Apartments, <em>above</em> the city.
      </>
    ),
    p: 'Our elite collection: twenty-nine high-rise residences from Hyderabad’s most respected developers, each one checked before it reaches this page.',
  },
  villas: {
    film: 'villa',
    crumb: 'Villas',
    h1: (
      <>
        Villas, <em>gated</em> and green.
      </>
    ),
    p: 'Triplex homes and gated communities across West Hyderabad, shortlisted for builder record, approvals and long-term value.',
  },
};

/** Apartments or Villas: film hero with the search, the project cards and a call to action. */
export default function ListingPage({ type }) {
  const c = LISTING_COPY[type];
  return (
    <PageShell variant="listing" active="projects">
      <ListingExplorer type={type}>
        <div className="media" aria-hidden="true">
          <Img src={poster(c.film)} alt="" fetchPriority="high" />
          <Film film={c.film} />
        </div>
        <nav className="crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link> · <Link href="/#projects">Projects</Link> · <b>{c.crumb}</b>
        </nav>
        <h1>{c.h1}</h1>
        <p>{c.p}</p>
      </ListingExplorer>
      <p className="lnote">
        Configurations, sizes and possession dates are as published by the developers and may change; please confirm
        with our team before you decide. Photographs marked “Representative image” are illustrative and do not show the
        named project.
      </p>
      <section className="lcta" data-dark>
        <div>
          <h2>
            Not sure where to <em>start?</em>
          </h2>
          <p>
            Tell us the budget and the part of the city you like. We will send back a shortlist of three, with the
            reasons for each.
          </p>
        </div>
        <div className="acts">
          <Link className="pill pill-paper" href="/#enquire">
            Get a shortlist
          </Link>
          <a className="pill pill-line" href={`tel:${site.phone}`}>
            {site.phoneLabel}
          </a>
        </div>
      </section>
    </PageShell>
  );
}
