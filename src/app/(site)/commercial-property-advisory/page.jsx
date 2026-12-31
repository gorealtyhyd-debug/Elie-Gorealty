import PageShell from '@/components/layout/PageShell';
import JsonLd from '@/components/seo/JsonLd';
import { commercialPath, photos, questions, services } from '@/data/commercial';
import { breadcrumbLd, faqLd, pageMeta, serviceLd } from '@/lib/seo';
import CommercialContent from '@/sections/commercial/CommercialContent';

export const metadata = pageMeta({
  title: 'Commercial Property Advisory in Hyderabad',
  description:
    'Office space advice for corporations, startups and small businesses in Hyderabad: location, size, lease or buy, and managed offices, compared before you sign.',
  path: commercialPath,
  keywords: [
    'commercial property advisory Hyderabad',
    'office space advisory Hyderabad',
    'office space consultants Hyderabad',
    'managed office advisory',
    'lease or buy office space',
    'startup office space Hyderabad',
    'corporate office advisory',
    'office space in Financial District',
    'office space in HITEC City',
  ],
  image: photos.hero,
  imageAlt: 'Glass office towers seen from the street',
});

export default function CommercialPage() {
  return (
    <PageShell variant="cm-pg" active="services">
      <CommercialContent />
      <JsonLd
        data={serviceLd({
          name: 'Commercial property advisory',
          description: metadata.description,
          path: commercialPath,
          audience: 'Corporations, startups and small businesses',
          offers: services.map((s) => s.title),
        })}
      />
      <JsonLd data={faqLd(commercialPath, questions)} />
      <JsonLd
        data={breadcrumbLd([
          ['Home', '/'],
          ['Services', '/services'],
          ['Commercial Advisory', commercialPath],
        ])}
      />
    </PageShell>
  );
}
