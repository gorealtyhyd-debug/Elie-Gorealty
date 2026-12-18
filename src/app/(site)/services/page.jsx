import PageShell from '@/components/layout/PageShell';
import ServicesContent from '@/sections/services/ServicesContent';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Services',
  description:
    'GoRealty services for homebuyers, NRIs and investors in Hyderabad: property advisory, research and shortlisting, site visits, negotiation, legal checks, home loans, NRI desk and after-sales care.',
  path: '/services',
  image: '/assets/img/stock/39135603.jpg',
});

export default function ServicesPage() {
  return (
    <PageShell variant="svcs" active="services">
      <ServicesContent />
    </PageShell>
  );
}
