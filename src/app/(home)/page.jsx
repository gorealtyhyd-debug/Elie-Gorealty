import SiteChrome from '@/components/layout/SiteChrome';
import Footer from '@/components/layout/Footer';
import Hero from '@/sections/home/Hero';
import Ribbon from '@/sections/home/Ribbon';
import Upcoming from '@/sections/home/Upcoming';
import ProjectRows from '@/sections/home/ProjectRows';
import Journey from '@/sections/home/Journey';
import Partners from '@/sections/home/Partners';
import Reviews from '@/sections/home/Reviews';
import Enquire from '@/sections/home/Enquire';
import HomeMotion from '@/features/home/HomeMotion';
import { pageMeta } from '@/lib/seo';

export const metadata = {
  ...pageMeta({
    title: 'GoRealty Property Hub — Premium Real Estate Advisory, Hyderabad',
    description:
      "GoRealty Property Hub — Hyderabad's leading real estate investment destination. Curated premium apartments, villas and land parcels for families, NRIs and investors.",
    path: '/',
    keywords: ['real estate in Hyderabad', 'luxury homes in Hyderabad', 'new launch projects in Hyderabad', 'apartments in Kokapet', 'apartments in Financial District Hyderabad', 'villas in Hyderabad', 'NRI investment Hyderabad', 'best real estate advisor Hyderabad'],
    image: '/assets/video/gorealty-hyderabad-high-rise-skyline-at-dusk.webp',
  }),
  title: { absolute: 'GoRealty Property Hub — Premium Real Estate Advisory, Hyderabad' },
};

export default function HomePage() {
  return (
    <>
      <SiteChrome home />
      <main id="top">
        <Hero />
        <Ribbon />
        <Upcoming />
        <ProjectRows />
        <Journey />
        <Partners />
        <Reviews />
        <Enquire />
      </main>
      <Footer home />
      <HomeMotion />
    </>
  );
}
