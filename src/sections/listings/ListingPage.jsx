import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import Film from '@/components/ui/Film';
import ListingExplorer from '@/features/listings/ListingExplorer';
import { poster } from '@/lib/media';
import Img from '@/components/ui/Img';
import CollectionLinks from '@/sections/collections/CollectionLinks';
import ProjectIndex from '@/sections/collections/ProjectIndex';
import ShortlistBand from './ShortlistBand';

/** Copy for the two listing pages. */
export const LISTING_COPY = {
  apartments: {
    photo: '/assets/projects/msn-one/gallery/msn-one-apartments-neopolis-the-sky-park-on-top-of-the-towers.webp',
    crumb: 'Apartments',
    h1: (
      <>
        Apartments, <em>above</em> the city.
      </>
    ),
    p: 'Our elite collection: seventy high-rise residences from Hyderabad’s most respected developers.',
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

/** Apartments or Villas: photo or film hero with the search, the project cards and a call to action. */
export default function ListingPage({ type }) {
  const c = LISTING_COPY[type];
  return (
    <PageShell variant="listing" active="projects">
      <ListingExplorer type={type}>
        <div className={c.photo ? 'media still' : 'media'} aria-hidden="true">
          <Img src={c.photo || poster(c.film)} alt="" sizes="100vw" fetchPriority="high" />
          {c.film && <Film film={c.film} />}
        </div>
        <nav className="crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link> · <Link href="/#projects">Projects</Link> · <b>{c.crumb}</b>
        </nav>
        <h1>{c.h1}</h1>
        <p>{c.p}</p>
      </ListingExplorer>
      <p className="lnote">
        Configurations, sizes and possession dates are as published by the developers and may change; please confirm
        with our team before you decide. Some photographs are illustrative and do not show the named
        project.
      </p>
      <ProjectIndex type={type} />
      <CollectionLinks />
      <ShortlistBand />
    </PageShell>
  );
}
