import Link from 'next/link';
import { footerLinks, offices, seo, site } from '@/data/site';
import Img from '@/components/ui/Img';

const SOCIAL = [
  [
    'Instagram',
    site.social.instagram,
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r=".6" />
    </>,
  ],
  [
    'YouTube',
    site.social.youtube,
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="m10 9 5 3-5 3z" />
    </>,
  ],
  [
    'Facebook',
    site.social.facebook,
    <path
      key="f"
      d="M14 21v-8h3l.5-3.5H14V7.5c0-1 .4-1.7 1.8-1.7h1.8V2.7c-.5-.1-1.5-.2-2.7-.2-2.7 0-4.3 1.6-4.3 4.5v2.5h-3V13h3v8"
    />,
  ],
  [
    'WhatsApp',
    `https://wa.me/${site.whatsapp}`,
    <>
      <path d="M4 20l1.3-4A8 8 0 1 1 8 19z" />
      <path d="M9 9.5c.3 2 2.3 4.2 4.8 4.8l1.2-1.3 2 1-.6 1.7c-4 .3-8.3-3.8-8-8l1.7-.6 1 2z" />
    </>,
  ],
];

export default function Footer({ home = false }) {
  const h = (href) => (home && href.startsWith('/#') ? href.slice(1) : href);
  return (
    <footer className="gft">
      <div className="gft-in px">
        <div className="gft-brand">
          <Link href={h('/#top')} className="gft-logo">
            <Img sizes="200px" src={site.logo.navy} alt="GoRealty" />
          </Link>
          <p>
            Connecting buyers, NRIs and investors with premium projects through data-driven insight, transparent
            guidance and personal consultation.
          </p>
          <div className="gft-soc">
            {SOCIAL.map(([label, url, icon]) => (
              <a key={label} href={url} target="_blank" rel="noopener" aria-label={label}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {icon}
                </svg>
              </a>
            ))}
          </div>
        </div>
        <div className="gft-cols">
          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map(([label, href]) => (
                  <li key={label + href}>
                    <Link href={h(href)}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h4>Offices</h4>
            <ul>
              {offices.map(([city, place]) => (
                <li key={city}>
                  <b>{city}</b> · {place}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <div className="gft-con">
              <a className="gft-ph" href={`tel:${site.phone}`}>
                <span className="nf">{site.phoneLabel}</span>
              </a>
              <a href={`tel:${site.phone2}`}>
                <span className="nf">{site.phone2Label}</span>
              </a>
              {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
              <a href={seo.mapUrl} target="_blank" rel="noopener" title="Open our office on Google Maps">
                {site.address.street}, {site.address.city}, {site.address.region}{' '}
                <span className="nf">{site.address.postalCode}</span>
              </a>
              <span>
                Mon – Sun, <span className="nf">9</span> am – <span className="nf">10:30</span> pm
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="gft-word" aria-hidden="true">
        GoRealty
      </div>
      <div className="gft-bot px">
        <span>
          Copyright © {site.legalName.toUpperCase()} <span className="nf">{new Date().getFullYear()}</span>
        </span>
      </div>
    </footer>
  );
}
