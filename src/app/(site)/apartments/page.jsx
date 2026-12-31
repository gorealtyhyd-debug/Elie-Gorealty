import ListingPage from '@/sections/listings/ListingPage';
import JsonLd from '@/components/seo/JsonLd';
import { breadcrumbLd, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Luxury & High-Rise Apartments in Hyderabad',
  description:
    'Compare 70 luxury and high-rise apartment projects in Hyderabad: Kokapet, Neopolis, Financial District, Kondapur and more. Search by builder, BHK, size or budget.',
  path: '/apartments',
  keywords: ['apartments in Hyderabad', 'luxury apartments in Hyderabad', '3 BHK apartments in Hyderabad', '4 BHK apartments in Hyderabad', 'high-rise apartments Hyderabad', 'gated community apartments Hyderabad', 'apartments in Kokapet', 'apartments in Financial District', 'apartments in Neopolis', 'apartments in Narsingi', 'apartments in Puppalaguda', 'new launch apartments Hyderabad', 'RERA approved apartments Hyderabad'],
  image: '/assets/projects/msn-one/gallery/msn-one-apartments-neopolis-the-sky-park-on-top-of-the-towers.webp',
});

export default function ApartmentsPage() {
  return (
    <>
      <ListingPage type="apartments" />
      <JsonLd data={breadcrumbLd([['Home', '/'], ['Apartments', '/apartments']])} />
    </>
  );
}
