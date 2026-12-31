import PageShell from '@/components/layout/PageShell';
import JsonLd from '@/components/seo/JsonLd';
import { hniPath, hniTitle, photos } from '@/data/hni';
import { breadcrumbLd, pageMeta, serviceLd } from '@/lib/seo';
import HniContent from '@/sections/hni/HniContent';

export const metadata = pageMeta({
  title: hniTitle,
  description:
    'Luxury residential advisory in Hyderabad for HNIs, UHNIs, family offices, NRIs and global investors seeking exclusive villas, penthouses and apartments.',
  path: hniPath,
  keywords: [
    'HNI real estate advisory Hyderabad',
    'ultra HNI property advisory',
    'private property sale Hyderabad',
    'luxury homes above 5 crore Hyderabad',
    'confidential property advisory',
    'off market luxury properties Hyderabad',
  ],
  image: photos.sale,
});

export default function HniConnectPage() {
  return (
    <PageShell variant="hn-pg" active="hni">
      <HniContent />
      <JsonLd
        data={serviceLd({
          name: 'Private real estate advisory',
          description: metadata.description,
          path: hniPath,
          audience: 'Owners and buyers of homes typically ₹5 crore and above',
        })}
      />
      <JsonLd
        data={breadcrumbLd([
          ['Home', '/'],
          ['HNI Connect', hniPath],
        ])}
      />
    </PageShell>
  );
}
