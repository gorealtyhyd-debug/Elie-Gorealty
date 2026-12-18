'use client';
import { useRouter } from 'next/navigation';
import { setEnquiryMessage } from '@/lib/enquiry';

/** An upcoming-launch card: a click anywhere opens the project; "Get details" fills in the enquiry message. */
export default function UpcomingCard({ href, className, children }) {
  const router = useRouter();
  const click = (e) => {
    const up = e.target.closest('[data-up]');
    if (up) setEnquiryMessage(`I would like details and launch pricing for ${up.dataset.up}.`);
    if (e.target.closest('a,button')) return;
    router.push(href);
  };
  return (
    <article data-href={href} className={className} onClick={click}>
      {children}
    </article>
  );
}
