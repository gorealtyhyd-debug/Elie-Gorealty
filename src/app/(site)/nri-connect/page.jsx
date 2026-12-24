import PageShell from '@/components/layout/PageShell';
import NriContent from '@/sections/nri/NriContent';
import JsonLd from '@/components/seo/JsonLd';
import { breadcrumbLd, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'NRI Connect: buy a home in Hyderabad from abroad',
  description:
    'End-to-end help for NRIs buying property in Hyderabad: one advisor, live video tours, documentation and Power of Attorney support, home loans, registration and live webinars in your time zone.',
  path: '/nri-connect',
  keywords: ['NRI property investment Hyderabad', 'buy property in Hyderabad from USA', 'buy property in Hyderabad from Dubai', 'NRI home buying assistance', 'Power of Attorney property India NRI', 'virtual property tour Hyderabad', 'NRI real estate webinar', 'NRI property documentation'],
  image: '/assets/video/gorealty-hyderabad-city-skyline-at-sunset.webp',
});

/* The wrapper is "nri-pg", not "nri": the Enquire now popup already uses "nri" for its own webinar layout. */
export default function NriConnectPage() {
  return (
    <PageShell variant="svcs nri-pg" active="nri">
      <NriContent />
      <JsonLd data={breadcrumbLd([['Home', '/'], ['NRI Connect', '/nri-connect']])} />
    </PageShell>
  );
}
