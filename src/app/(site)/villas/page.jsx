import ListingPage from '@/sections/listings/ListingPage';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Villas in Hyderabad',
  description:
    'Gated villa communities and triplex homes across West Hyderabad, shortlisted by GoRealty Property Hub. Search by community, builder, size or BHK.',
  path: '/villas',
  image: '/assets/video/villa-poster.jpg',
});

export default function VillasPage() {
  return <ListingPage type="villas" />;
}
