import PageShell from '@/components/layout/PageShell';
import JsonLd from '@/components/seo/JsonLd';
import FaqExplorer from '@/features/shared/FaqExplorer';
import { faqTopics } from '@/data/faqs';
import { poster } from '@/lib/media';
import { breadcrumbLd, pageMeta } from '@/lib/seo';
import Img from '@/components/ui/Img';

export const metadata = pageMeta({
  title: 'Home Buying FAQs: RERA, Loans, Taxes & NRI',
  description:
    'Answers to common questions on buying, selling, RERA, legal checks, home loans, taxes, NRI investment and Vastu, from GoRealty Property Hub, Hyderabad.',
  path: '/faqs',
  keywords: ['buying property in Hyderabad FAQ', 'TS RERA rules', 'home loan FAQ India', 'NRI property investment India', 'stamp duty Telangana', 'GST on flats', 'Vastu for apartments'],
});

/* Every question and answer as FAQPage structured data, so they can show up in Google's results. */
const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqTopics.flatMap((t) =>
    t.questions.map((x) => ({
      '@type': 'Question',
      name: x.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: x.a
          .replace(/<[^>]+>/g, ' ')
          .replace(/\s+/g, ' ')
          .trim(),
      },
    }))
  ),
};

export default function FaqsPage() {
  return (
    <PageShell variant="faqs" active="faqs">
      <FaqExplorer hero={<Img src={poster('project')} alt="" aria-hidden="true" />} />
      <JsonLd data={faqLd} />
      <JsonLd data={breadcrumbLd([['Home', '/'], ['FAQs', '/faqs']])} />
    </PageShell>
  );
}
