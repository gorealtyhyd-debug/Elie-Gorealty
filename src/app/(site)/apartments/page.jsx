import ListingPage from '@/sections/listings/ListingPage';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Apartments in Hyderabad',
  description:
    "Sky homes and high-rise apartments in Hyderabad from the city's most respected developers, shortlisted by GoRealty Property Hub. Search by project, builder, size or BHK.",
  path: '/apartments',
  image: '/assets/video/towers-poster.jpg',
});

export default function ApartmentsPage() {
  return <ListingPage type="apartments" />;
}
