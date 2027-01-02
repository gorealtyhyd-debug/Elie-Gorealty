import { blogs } from '@/data/blogs';
import { faqTopics } from '@/data/faqs';
import { listings } from '@/data/listings';
import { projects } from '@/data/projects';
import { offices, seo, site } from '@/data/site';
import { allCollections } from '@/lib/collections';
import { stageOf } from '@/lib/launchStage';
import { projectAnswers } from '@/lib/projectAnswers';
import { projectPlace } from '@/lib/projectSeo';
import { absolute } from '@/lib/seo';

/**
 * llms.txt and llms-full.txt (https://llmstxt.org): a plain-text guide to the site for AI answer engines
 * (ChatGPT, Claude, Perplexity, Gemini, Copilot), so they can describe GoRealty and its projects accurately and
 * link to the right page. Built from the same data as the pages, so it never goes out of date.
 */

const text = (html = '') =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/* An article as text, one line per paragraph, heading, list item or table row. */
const article = (html) =>
  html
    .split(/<\/(?:p|h2|h3|li|tr|blockquote|figcaption)>/)
    .map((part) => text(part.replace(/<\/t[hd]>\s*<t[hd][^>]*>/g, ': ')))
    .filter(Boolean)
    .join('\n');

const listed = Object.fromEntries(
  [...listings.apartments, ...listings.villas].filter((l) => l.slug).map((l) => [l.slug, l])
);

function projectLine(p) {
  const { name, by, place } = projectPlace(p);
  const l = listed[p.slug] || {};
  const bits = [
    p.project?.cfg || l.config,
    l.size && `${l.size} sft`,
    by && `by ${by}`,
    place,
    (l.reraNo || l.rera) && `TS RERA ${l.reraNo || 'registered'}`,
    l.name && stageOf(l) === 'pre' && 'prelaunch, TS RERA number to be announced',
    l.name && stageOf(l) === 'new' && 'new launch',
    l.completion && `completion ${l.completion}`,
  ].filter(Boolean);
  return `- [${name}](${absolute(`/projects/${p.slug}`)}): ${bits.join(' · ')}`;
}

const header = () => `# ${site.name}

> ${site.description} Advisory office in ${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}, India. Call ${site.phoneLabel} or WhatsApp${site.email ? `; email ${site.email}` : ''}. Open ${site.hours}.

GoRealty Property Hub is a real estate advisory in Hyderabad, Telangana, India. It shortlists TS RERA registered luxury apartments, villas and (soon) open plots in West Hyderabad, mainly ${seo.localities.slice(0, 10).join(', ')}. Buyers, NRIs and investors get verified cost sheets, 2D and 3D floor plans, price and EMI calculators, 3D walkthroughs, site visits, home loan and legal help at no extra fee on primary bookings. Offices: ${offices.map(([a, b]) => `${a} (${b})`).join(', ')}.
`;

const mainPages = () => `## Main pages

- [Home](${absolute('/')}): featured projects, upcoming launches, how GoRealty works, client reviews and enquiry form
- [Apartments in Hyderabad](${absolute('/apartments')}): every shortlisted apartment project; filter by builder, locality, BHK and size
- [Villas in Hyderabad](${absolute('/villas')}): gated villa communities
- [Open plots in Hyderabad](${absolute('/open-plots')}): coming soon, early access list
- [Services](${absolute('/services')}): advisory, shortlisting, site visits, negotiation, legal checks, home loans, NRI desk, after-sales
- [Property Advisory](${absolute('/property-advisory')}): help finding a home to live in: a one-page brief, a shortlist of three, two visits and six checks before you pay
- [Investor Desk](${absolute('/investor-desk')}): help buying a property that earns: the return after costs, papers, tenants, property care and resale, for buyers in India and NRIs
- [Commercial Property Advisory](${absolute('/commercial-property-advisory')}): office advice for corporations, startups and small businesses in Hyderabad: location, space needed, lease or buy, managed offices and relocation; advisory only
- [HNI Connect](${absolute('/elite-hni-ultrahni-private-client-advisory')}): private advisory for owners and buyers of homes typically above ₹5 crore, by appointment only
- [NRI Connect](${absolute('/nri-connect')}): end-to-end help for buyers living abroad: video tours, documentation, Power of Attorney and webinars
- [About GoRealty](${absolute('/about')}): the team and its four promises
- [Contact Us](${absolute('/contact-us')}): phone numbers, email, WhatsApp, a call back form and the offices in Hyderabad, Bangalore and the USA
- [FAQs](${absolute('/faqs')}): buying, selling, RERA, legal, loans, taxes and GST, NRI investment, Vastu
- [Property in Hyderabad](${absolute('/hyderabad')}): every list below, by area, size, budget and builder
- [Blogs](${absolute('/blogs')}): articles on buying property in Hyderabad
`;

/* Projects on our lists whose full page is still being made. */
const comingSoon = () =>
  [...listings.apartments, ...listings.villas]
    .filter((l) => l.slug && !projects.some((p) => p.slug === l.slug))
    .map((l) => {
      const facts = [
        l.config,
        `${l.size} sft`,
        `by ${l.by}`,
        l.reraNo && `TS RERA ${l.reraNo}`,
        l.completion && `completion ${l.completion}`,
      ];
      return `- [${l.name}](${absolute(`/projects/${l.slug}`)}): ${facts.filter(Boolean).join(' · ')} · full page coming soon`;
    })
    .join('\n');

const articles = () => `## Articles

${blogs.map((b) => `- [${b.title}](${absolute(`/blogs/${b.slug}`)}): ${b.description}`).join('\n')}
`;

const searches = () => `## Lists by area, size, budget and builder

${allCollections.map((c) => `- [${c.label}](${absolute(c.href)}): ${c.count} projects. ${c.intro}`).join('\n')}
`;

export function llmsTxt() {
  return `${header()}
${mainPages()}
${searches()}
## Projects

${projects.map(projectLine).join('\n')}
${comingSoon()}

${articles()}
## Optional

- [Full text for AI assistants](${absolute('/llms-full.txt')}): every project's facts and every FAQ answer
- [Sitemap](${absolute('/sitemap.xml')})
- [Image sitemap](${absolute('/image-sitemap.xml')})
`;
}

export function llmsFullTxt() {
  const projectBlocks = projects.map((p) => {
    const { name } = projectPlace(p);
    const facts = [...(p.overview?.facts || []), ...(p.hero?.facts || [])]
      .map(([k, v]) => `- ${text(k)}: ${text(v)}`)
      .filter((l, i, a) => a.indexOf(l) === i);
    const about = text(p.overview?.p || '');
    const address = p.location?.p ? `\nAddress: ${text(p.location.p)}` : '';
    return `### ${name}\n\nPage: ${absolute(`/projects/${p.slug}`)}\n\n${text(p.description)}${about ? `\n\n${about}` : ''}${address}\n\n${facts.join('\n')}\n\n${projectAnswers(
      p
    )
      .map(([q, a]) => `**${q}**\n${a}`)
      .join('\n\n')}`;
  });
  const faqBlocks = faqTopics.map(
    (t) => `### ${t.title}\n\n${t.questions.map((q) => `**${text(q.q)}**\n${text(q.a)}`).join('\n\n')}`
  );
  const blogBlocks = blogs.map(
    (b) =>
      `### ${b.title}\n\nPage: ${absolute(`/blogs/${b.slug}`)}${b.date ? `\nPublished: ${b.date}` : ''}\n\n${article(b.body)}`
  );
  return `${header()}
${mainPages()}
${searches()}
## Projects in detail

${projectBlocks.join('\n\n')}

## More projects

${comingSoon()}

## Frequently asked questions

${faqBlocks.join('\n\n')}

## Articles in full

${blogBlocks.join('\n\n')}
`;
}
