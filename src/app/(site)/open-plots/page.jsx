import PageShell from '@/components/layout/PageShell';
import OpenPlotsContent from '@/sections/open-plots/OpenPlotsContent';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Open plots in Hyderabad — coming soon',
  description:
    'GoRealty is verifying approved open plot layouts around Hyderabad. Join the early access list and be the first to see verified plots.',
  path: '/open-plots',
  image: '/assets/img/stock/28054849.jpg',
});

export default function OpenPlotsPage() {
  return (
    <PageShell variant="plots" active="projects">
      <OpenPlotsContent />
    </PageShell>
  );
}
