import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import Img from '@/components/ui/Img';
import { contactEmail } from '@/data/contact';
import { site } from '@/data/site';
import { whatsapp } from '@/lib/whatsapp';
import ContactForm from './ContactForm';
import Offices from './Offices';

/* Contact Us: ways to reach us, a call back form and the offices with a map.
   The offices are in data/contact.js, the styles in styles/site/contact.css. */

const chat = whatsapp('Hello GoRealty, I would like to know more about your properties.');

const ways = [
  { icon: 'phone', label: 'Call us', text: site.phoneLabel, href: `tel:${site.phone}` },
  { icon: 'whatsapp', label: 'WhatsApp', text: 'Chat with an advisor', href: chat, blank: true },
  { icon: 'mail', label: 'Email', text: contactEmail, href: `mailto:${contactEmail}` },
  { icon: 'clock', label: 'Open', text: site.hours },
];

export default function ContactContent() {
  return (
    <div className="ct">
      <section className="ct-hero" data-dark="">
        <div className="bg">
          <Img
            src="/assets/img/gorealty-hyderabad-hni-consultation-lounge-ultra-hd.webp"
            alt="The GoRealty office lounge in Nanakramguda, with the GoRealty logo on the wall"
            fetchPriority="high"
            sizes="100vw"
          />
        </div>
        <i className="tint" />
        <i className="shade" />
        <div className="w">
          <nav className="crumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            {' · Contact Us'}
          </nav>
          <h1>
            {'Come in, '}
            <em>sit with us.</em>
          </h1>
          <p className="lead">
            This is our office in Nanakramguda. Call first, or come by, and we will plan your site visit together.
          </p>
          <div className="acts">
            <a className="btn" href="#call-back">
              Request a call back
            </a>
            <a className="tel" href={`tel:${site.phone}`}>
              {site.phoneLabel}
            </a>
          </div>
        </div>
      </section>

      <section className="w" aria-label="Ways to reach us">
        <ul className="ct-ways">
          {ways.map(({ icon, label, text, href, blank }) => {
            const inner = (
              <>
                <Icon name={icon} />
                <span>
                  <small>{label}</small>
                  <b>{text}</b>
                </span>
              </>
            );
            return (
              <li key={label}>
                {href ? (
                  <a href={href} {...(blank && { target: '_blank', rel: 'noopener' })}>
                    {inner}
                  </a>
                ) : (
                  <div>{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section className="ct-call w" id="call-back">
        <div className="tx">
          <h2>
            {'Schedule '}
            <em>a site visit.</em>
          </h2>
          <p>
            Leave your details and we will call you back to fix a day. Tell us the area, the budget or the project you
            have in mind, and we will come prepared.
          </p>
        </div>
        <ContactForm />
      </section>

      <section className="ct-off">
        <div className="w">
          <h2>
            {'Our offices. '}
            <em>Come and see us.</em>
          </h2>
          <Offices />
          <p className="soon">We also have an NRI desk in Dubai. Pune and Chennai are coming soon.</p>
        </div>
      </section>
    </div>
  );
}
