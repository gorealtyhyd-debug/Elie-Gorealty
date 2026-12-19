import ListingPage from '@/sections/listings/ListingPage';
import JsonLd from '@/components/seo/JsonLd';
import { breadcrumbLd, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Apartments in Hyderabad',
  description:
    "Sky homes and high-rise apartments in Hyderabad from the city's most respected developers, shortlisted by GoRealty Property Hub. Search by project, builder, size or BHK.",
  path: '/apartments',
  keywords: ['apartments in Hyderabad', 'luxury apartments in Hyderabad', '3 BHK apartments in Hyderabad', '4 BHK apartments in Hyderabad', 'high-rise apartments Hyderabad', 'gated community apartments Hyderabad', 'apartments in Kokapet', 'apartments in Financial District', 'apartments in Neopolis', 'apartments in Narsingi', 'apartments in Puppalaguda', 'new launch apartments Hyderabad', 'RERA approved apartments Hyderabad'],
  image: '/assets/video/gorealty-hyderabad-apartment-towers.webp',
});

export default function ApartmentsPage() {
  return (
    <>
      <ListingPage type="apartments" />
      <JsonLd data={breadcrumbLd([['Home', '/'], ['Apartments', '/apartments']])} />
    </>
  );
}
