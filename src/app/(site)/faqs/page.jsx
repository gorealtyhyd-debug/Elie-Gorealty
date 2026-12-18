import PageShell from '@/components/layout/PageShell';
import JsonLd from '@/components/seo/JsonLd';
import FaqExplorer from '@/features/shared/FaqExplorer';
import { faqTopics } from '@/data/faqs';
import { poster } from '@/lib/media';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'FAQs',
  description:
    'Answers to common questions on buying, selling, RERA, legal checks, home loans, taxes, NRI investment and Vastu, from GoRealty Property Hub, Hyderabad.',
  path: '/faqs',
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
      <FaqExplorer hero={<img src={poster('project')} alt="" aria-hidden="true" />} />
      <JsonLd data={faqLd} />
    </PageShell>
  );
}
