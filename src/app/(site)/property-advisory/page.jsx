import PageShell from '@/components/layout/PageShell';
import JsonLd from '@/components/seo/JsonLd';
import { breadcrumbLd, pageMeta, serviceLd } from '@/lib/seo';
import AdvisoryContent from '@/sections/property-advisory/AdvisoryContent';

export const metadata = pageMeta({
  title: 'Property Advisory: find the right home in Hyderabad',
  description:
    'A property advisor in Hyderabad who starts with your family, budget and commute: a one-page brief, three shortlisted homes and six checks before you pay.',
  path: '/property-advisory',
  keywords: [
    'property advisory Hyderabad',
    'property advisor Hyderabad',
    'home buying help Hyderabad',
    'buy a flat in Hyderabad checklist',
    'property legal check Hyderabad',
  ],
  image: '/assets/img/gorealty-hyderabad-property-advisory-family-walking-home.webp',
});

/* "nri-pg" brings the shared section styles and the contact section from NRI Connect. */
export default function PropertyAdvisoryPage() {
  return (
    <PageShell variant="svcs nri-pg" active="services">
      <AdvisoryContent />
      <JsonLd
        data={serviceLd({
          name: 'Property advisory',
          description: metadata.description,
          path: '/property-advisory',
          audience: 'Home buyers',
        })}
      />
      <JsonLd
        data={breadcrumbLd([
          ['Home', '/'],
          ['Services', '/services'],
          ['Property Advisory', '/property-advisory'],
        ])}
      />
    </PageShell>
  );
}
