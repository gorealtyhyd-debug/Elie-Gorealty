import PageShell from '@/components/layout/PageShell';
import ServicesContent from '@/sections/services/ServicesContent';
import JsonLd from '@/components/seo/JsonLd';
import { breadcrumbLd, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Services',
  description:
    'GoRealty services for homebuyers, NRIs and investors in Hyderabad: property advisory, research and shortlisting, site visits, negotiation, legal checks, home loans, NRI desk and after-sales care.',
  path: '/services',
  keywords: ['real estate advisory Hyderabad', 'property consultant Hyderabad', 'NRI property services Hyderabad', 'home loan assistance Hyderabad', 'property legal verification Hyderabad', 'site visit Hyderabad projects', 'real estate agent Nanakramguda'],
  image: '/assets/img/gorealty-hyderabad-luxury-residential-towers-at-dusk.webp',
});

export default function ServicesPage() {
  return (
    <PageShell variant="svcs" active="services">
      <ServicesContent />
      <JsonLd data={breadcrumbLd([['Home', '/'], ['Services', '/services']])} />
    </PageShell>
  );
}
