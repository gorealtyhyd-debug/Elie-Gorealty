import PageShell from '@/components/layout/PageShell';
import ComingSoonProject from '@/sections/coming-soon/ComingSoonProject';
import JsonLd from '@/components/seo/JsonLd';
import { breadcrumbLd, pageMeta } from '@/lib/seo';

/* Eka One by Raichandanis: its full page (plans, prices, walkthrough) is coming soon. */
const eka = {
  name: 'Eka One by Raichandanis',
  path: '/projects/eka-one',
  img: '/assets/projects/eka-one/gallery/eka-one-apartments-kokapet-raichandanis-tower.webp',
  alt: 'Eka One by Raichandanis tower, Kokapet, Hyderabad',
  lead: '4 and 5 BHK sky homes in Kokapet by Raichandani Constructions. We are putting together the full page with floor plans, prices and a walkthrough. Until then our team can share the brochure, plans and prices with you directly.',
  homes: ['4 BHK', '5 BHK', 'Either'],
  facts: [
    ['Homes', '4 & 5 BHK apartments'],
    ['Sizes', '3,536 – 15,825 sft'],
    ['Location', 'Kokapet, Hyderabad'],
    ['RERA', 'P02400005161 · completion Aug 2028'],

  ],
};

export const metadata = pageMeta({
  title: 'Eka One by Raichandanis, Kokapet: 4 & 5 BHK apartments, coming soon',
  description:
    'Eka One by Raichandanis in Kokapet, Hyderabad: 4 and 5 BHK apartments of 3,536 to 15,825 sft, RERA P02400005161. Plans, prices and walkthrough coming soon. Join the early access list.',
  path: eka.path,
  keywords: ['Eka One', 'Eka One Kokapet', 'Eka One by Raichandanis', 'Raichandani Constructions Kokapet', 'Eka One price', 'Eka One floor plans', '4 BHK apartments in Kokapet', '5 BHK apartments in Kokapet', 'luxury apartments in Kokapet'],
  imageAlt: eka.alt,
  image: eka.img,
});

export default function EkaOnePage() {
  return (
    <PageShell variant="plots" active="projects" project="Eka One">
      <ComingSoonProject c={eka} />
      <JsonLd data={breadcrumbLd([['Home', '/'], ['Apartments', '/apartments'], ['Eka One by Raichandanis', '/projects/eka-one']])} />
    </PageShell>
  );
}
