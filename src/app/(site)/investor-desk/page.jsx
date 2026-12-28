import PageShell from '@/components/layout/PageShell';
import JsonLd from '@/components/seo/JsonLd';
import { breadcrumbLd, pageMeta, serviceLd } from '@/lib/seo';
import InvestorContent from '@/sections/investor-desk/InvestorContent';

export const metadata = pageMeta({
  title: 'Investor Desk: know what a Hyderabad property really earns',
  description:
    'Property investment help in Hyderabad for residents and NRIs: the real rental return after costs, papers checked, tenants, property care and resale.',
  path: '/investor-desk',
  keywords: [
    'property investment Hyderabad',
    'rental yield Hyderabad',
    'NRI property investment Hyderabad',
    'property management for NRIs Hyderabad',
    'invest in Hyderabad real estate',
    'rental return calculator',
  ],
  image: '/assets/img/gorealty-hyderabad-investor-meeting-above-new-york.webp',
});

/* "nri-pg" brings the shared section styles and the contact section from NRI Connect. */
export default function InvestorDeskPage() {
  return (
    <PageShell variant="svcs nri-pg" active="services">
      <InvestorContent />
      <JsonLd
        data={serviceLd({
          name: 'Property investment advisory',
          description: metadata.description,
          path: '/investor-desk',
          audience: 'Property investors and NRIs',
        })}
      />
      <JsonLd
        data={breadcrumbLd([
          ['Home', '/'],
          ['Services', '/services'],
          ['Investor Desk', '/investor-desk'],
        ])}
      />
    </PageShell>
  );
}
