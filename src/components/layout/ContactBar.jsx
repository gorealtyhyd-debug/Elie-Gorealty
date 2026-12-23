import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import { site } from '@/data/site';
import { projectEnquiry, whatsapp } from '@/lib/whatsapp';

/** Phones: Call, WhatsApp and Enquire now, always at the bottom of the screen. `project` fills in the project's name. */
export default function ContactBar({ project }) {
  const chat = project
    ? projectEnquiry(project)
    : whatsapp('Hello GoRealty, I would like to know more about your properties.');
  return (
    <nav className="cbar" aria-label="Contact">
      <a href={`tel:${site.phone}`} aria-label={`Call ${site.phoneLabel}`}>
        <Icon name="phone" />
      </a>
      <a className="wa" href={chat} target="_blank" rel="noopener" aria-label="WhatsApp">
        <Icon name="whatsapp" />
      </a>
      <Link href="/#enquire" data-project={project}>
        <Icon name="mail" />
        Enquire now
      </Link>
    </nav>
  );
}
