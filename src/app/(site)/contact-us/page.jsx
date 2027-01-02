import PageShell from '@/components/layout/PageShell';
import JsonLd from '@/components/seo/JsonLd';
import ContactContent from '@/sections/contact/ContactContent';
import { breadcrumbLd, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Contact Us',
  description:
    'Call, WhatsApp or email GoRealty Property Hub, or ask for a call back. Find our offices in Nanakramguda, Hyderabad, in Bangalore and in Cumming, USA.',
  path: '/contact-us',
  keywords: ['contact GoRealty', 'GoRealty phone number', 'GoRealty office address', 'real estate office Nanakramguda'],
});

export default function ContactPage() {
  return (
    <PageShell variant="ct-pg" active="contact">
      <ContactContent />
      <JsonLd
        data={breadcrumbLd([
          ['Home', '/'],
          ['Contact Us', '/contact-us'],
        ])}
      />
    </PageShell>
  );
}
