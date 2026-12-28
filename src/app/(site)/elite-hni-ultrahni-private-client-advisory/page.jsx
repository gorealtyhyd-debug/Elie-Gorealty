import PageShell from '@/components/layout/PageShell';
import JsonLd from '@/components/seo/JsonLd';
import { hniPath, hniTitle, photos } from '@/data/hni';
import { breadcrumbLd, pageMeta } from '@/lib/seo';
import HniContent from '@/sections/hni/HniContent';

export const metadata = pageMeta({
  title: hniTitle,
  description:
    'A private real estate advisory in Hyderabad for owners and buyers of exceptional residences, typically ₹5 crore and above. Confidential enquiries and consultations by appointment only.',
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
        data={breadcrumbLd([
          ['Home', '/'],
          ['HNI Connect', hniPath],
        ])}
      />
    </PageShell>
  );
}
