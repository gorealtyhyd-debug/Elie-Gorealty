import PageShell from '@/components/layout/PageShell';
import OpenPlotsContent from '@/sections/open-plots/OpenPlotsContent';
import JsonLd from '@/components/seo/JsonLd';
import { breadcrumbLd, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Open plots in Hyderabad — coming soon',
  description:
    'GoRealty is verifying approved open plot layouts around Hyderabad. Join the early access list and be the first to see verified plots.',
  path: '/open-plots',
  keywords: ['open plots in Hyderabad', 'HMDA approved plots Hyderabad', 'DTCP plots Hyderabad', 'villa plots Hyderabad', 'plots near Kokapet', 'gated community plots Hyderabad'],
  image: '/assets/img/gorealty-hyderabad-luxury-villa-infinity-pool-at-dusk.webp',
});

export default function OpenPlotsPage() {
  return (
    <PageShell variant="plots" active="projects">
      <OpenPlotsContent />
      <JsonLd data={breadcrumbLd([['Home', '/'], ['Open plots', '/open-plots']])} />
    </PageShell>
  );
}
