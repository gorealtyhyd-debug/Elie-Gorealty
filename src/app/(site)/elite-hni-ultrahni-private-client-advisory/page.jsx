import PageShell from '@/components/layout/PageShell';
import JsonLd from '@/components/seo/JsonLd';
import { hniPath, hniTitle, photos } from '@/data/hni';
import { breadcrumbLd, pageMeta, serviceLd } from '@/lib/seo';
import HniContent from '@/sections/hni/HniContent';

export const metadata = pageMeta({
  title: hniTitle,
  description:
    'Private advisory for HNI and ultra HNI families buying or selling luxury villas, penthouses and apartments of ₹5 crore and above in Hyderabad. By appointment only.',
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
