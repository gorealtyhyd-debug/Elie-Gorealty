import PageShell from '@/components/layout/PageShell';
import ServicesContent from '@/sections/services/ServicesContent';
import JsonLd from '@/components/seo/JsonLd';
import { breadcrumbLd, pageMeta, serviceLd } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Property Advisory Services in Hyderabad',
  description:
    'Property services in Hyderabad for homebuyers, NRIs and investors: shortlisting, site visits, negotiation, legal checks, home loans and after-sales care.',
  path: '/services',
  keywords: [
    'real estate advisory Hyderabad',
    'property consultant Hyderabad',
    'NRI property services Hyderabad',
    'home loan assistance Hyderabad',
    'property legal verification Hyderabad',
    'site visit Hyderabad projects',
    'real estate agent Nanakramguda',
  ],
  image: '/assets/img/gorealty-hyderabad-luxury-residential-towers-at-dusk.webp',
});

export default function ServicesPage() {
  return (
    <PageShell variant="svcs" active="services">
      <ServicesContent />
      <JsonLd
        data={serviceLd({
          name: 'Property advisory services',
          description: metadata.description,
          path: '/services',
          offers: [
            'Property advisory',
            'Research and shortlisting',
            'Site visits',
            'Pricing and negotiation',
            'Legal and document checks',
            'Home loan assistance',
            'NRI desk',
            'After-sales care',
          ],
        })}
      />
      <JsonLd
        data={breadcrumbLd([
          ['Home', '/'],
          ['Services', '/services'],
        ])}
      />
    </PageShell>
  );
}
