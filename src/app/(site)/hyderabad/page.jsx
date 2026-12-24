import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import CollectionLinks from '@/sections/collections/CollectionLinks';
import ProjectIndex from '@/sections/collections/ProjectIndex';
import ShortlistBand from '@/sections/listings/ShortlistBand';
import Img from '@/components/ui/Img';
import JsonLd from '@/components/seo/JsonLd';
import { poster } from '@/lib/media';
import { breadcrumbLd, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Property in Hyderabad by Area, Budget, BHK & Builder',
  description:
    'Find property in Hyderabad by area, budget, BHK or builder: high-rise and luxury apartments, villas, homes under ₹5 crore, new launches and ready to move projects.',
  path: '/hyderabad',
  keywords: ['property in Hyderabad', 'flats for sale in Hyderabad', 'luxury properties in Hyderabad', 'elite properties Hyderabad'],
  image: poster('skyline'),
});

/** The way in to every search page, and to every project by name. */
export default function HyderabadPage() {
  return (
    <PageShell variant="listing" active="projects">
      <section className="lhero col-hero" data-dark>
        <div className="media" aria-hidden="true">
          <Img src={poster('skyline')} alt="" fetchPriority="high" />
        </div>
        <nav className="crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link> · <b>Hyderabad</b>
        </nav>
        <h1>
          Property in <em>Hyderabad.</em>
        </h1>
        <p>Start from what you know: the area, the budget, the number of bedrooms or the builder.</p>
      </section>
      <CollectionLinks />
      <ProjectIndex type="apartments" />
      <ProjectIndex type="villas" />
      <ShortlistBand />
      <JsonLd data={breadcrumbLd([['Home', '/'], ['Hyderabad', '/hyderabad']])} />
    </PageShell>
  );
}
