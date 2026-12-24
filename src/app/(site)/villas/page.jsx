import ListingPage from '@/sections/listings/ListingPage';
import JsonLd from '@/components/seo/JsonLd';
import { breadcrumbLd, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Luxury Villas in Hyderabad: Gated Communities',
  description:
    'Gated villa communities and triplex homes across West Hyderabad, shortlisted by GoRealty Property Hub. Search by community, builder, size or BHK.',
  path: '/villas',
  keywords: ['villas in Hyderabad', 'luxury villas in Hyderabad', 'gated community villas Hyderabad', '4 BHK villas in Hyderabad', 'triplex villas Hyderabad', 'villas in Kollur', 'villas in Rajendra Nagar', 'villas in Tellapur', 'new launch villas Hyderabad', 'RERA approved villas Hyderabad'],
  image: '/assets/video/gorealty-hyderabad-luxury-villa-aerial-view.webp',
});

export default function VillasPage() {
  return (
    <>
      <ListingPage type="villas" />
      <JsonLd data={breadcrumbLd([['Home', '/'], ['Villas', '/villas']])} />
    </>
  );
}
