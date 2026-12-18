import PageShell from '@/components/layout/PageShell';
import AboutContent from '@/sections/about/AboutContent';
import CountUp from '@/features/shared/CountUp';
import { pageMeta } from '@/lib/seo';

export const metadata = {
  ...pageMeta({
    title: 'About GoRealty — Four promises, kept every time',
    description:
      'GoRealty Property Hub is a Hyderabad real estate advisory founded by FinTech professionals. Four promises: verified projects only, numbers before adjectives, fewer better options, and support after the sale.',
    path: '/about',
  }),
  title: { absolute: 'About GoRealty — Four promises, kept every time' },
};

export default function AboutPage() {
  return (
    <PageShell variant="about" active="about">
      <AboutContent />
      <CountUp />
    </PageShell>
  );
}
