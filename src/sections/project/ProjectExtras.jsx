import Link from 'next/link';
import Ico from '@/components/ui/Ico';
import { site } from '@/data/site';
import { projectEnquiry } from '@/lib/whatsapp';

/** After the page: the full-screen plan viewer and, on phones, a bar to call, WhatsApp or book a visit. */
export default function ProjectExtras({ name }) {
  return (
    <>
      <dialog className="pz" aria-label="Floor plan">
        <div className="pz-in" data-lenis-prevent></div>
        <button type="button" className="pz-x" aria-label="Close">
          ×
        </button>
      </dialog>
      <nav className="mbar" aria-label="Contact">
        <a href={`tel:${site.phone}`} aria-label="Call">
          <Ico d="M5 4.500h3.200l1.600 4-2 1.300a10.500 10.500 0 0 0 6.400 6.400l1.300-2 4 1.600V19a1.600 1.600 0 0 1-1.700 1.500C10.500 20 4 13.500 3.500 6.200A1.600 1.600 0 0 1 5 4.500z" />
        </a>
        <a href={projectEnquiry(name)} target="_blank" rel="noopener" aria-label="WhatsApp">
          <Ico d="M4 20l1.200-4A8.200 8.200 0 1 1 8 18.900zM9 8.600c.2 2.600 3.600 6 6.300 6.400l1-1.400-1.900-1-.9.800a5 5 0 0 1-2.400-2.400l.8-.9-1-1.900z" />
        </a>
        <Link href="/#enquire" data-project={name}>
          Book a visit
        </Link>
      </nav>
    </>
  );
}
