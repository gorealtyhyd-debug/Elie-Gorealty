import { listingOf } from './collections';
import { matchPossession, readyOn } from './listings';
import { projectPlace } from './projectSeo';

const plain = (html = '') => html.replace(/<[^>]+>/g, '').trim();
const lower = (t) => t.charAt(0).toLowerCase() + t.slice(1);

/** What the page says about the area, without repeating the place names the answer has already given. */
function around(p, name, place) {
  const text = p.location?.variant === 'soon' ? '' : plain(p.location?.p);
  if (!text || text.startsWith(name)) return '';
  if (/\d{6}$/.test(text)) return `The address is ${text}.`;
  let rest = text.replace(/^The (?=Financial District,)/, '');
  let mark = '';
  for (let hit = true; hit;) {
    hit = false;
    for (const word of [...place.split(', '), 'Financial District', 'Telangana 500033', 'Telangana'])
      if (!mark.startsWith('.') && (rest.startsWith(`${word}, `) || rest.startsWith(`${word}. `))) {
        mark = rest.charAt(word.length);
        rest = rest.slice(word.length + 2);
        hit = true;
      }
  }
  return mark === ',' ? `It is ${lower(rest)}` : rest;
}

/**
 * The questions people search for about a project ("DSR Valar RERA number", "Moonglade possession date"), answered from
 * the facts on its page. Prices are never quoted here: most pages still show a sample rate, not a real one.
 */
export function projectAnswers(p) {
  const { name, by, place } = projectPlace(p);
  const l = listingOf(p.slug) || {};
  const facts = [...(p.overview?.facts || []), ...(p.hero?.facts || [])].map(([k, v]) => [k, plain(v)]);
  const fact = (...keys) => facts.find(([k, v]) => keys.includes(k) && v && !/^on request$/i.test(v))?.[1];
  const villas = projectPlace(p).typology === 'villas';
  const out = [];

  out.push([
    `Where is ${name}?`,
    [
      `${name}${by && !/ by /.test(name) ? ` by ${by}` : ''} is in ${place.replace(/^Financial/, 'the Financial')}.`,
      around(p, name, place),
    ]
      .filter(Boolean)
      .join(' '),
  ]);

  const homes = p.hero?.facts?.find(([k]) => k === 'Homes')?.[1];
  const size = fact('Size');
  if (size)
    out.push([
      `What sizes are the homes at ${name}?`,
      `${homes && !/request/i.test(homes) ? `${plain(homes)}, from` : 'From'} ${size.replace(' – ', ' to ')}.`.replace(
        /from (?=[\d,]+ sft\.$)/i,
        (m) => (m[0] === 'F' ? 'About ' : 'of ')
      ),
    ]);

  const when = fact('Possession', 'Completion', 'Handover', 'Phase 2 completion') || l.completion;
  const status = fact('Status');
  const month = readyOn(when);
  const past = month && !/ and |phase/i.test(when) && matchPossession({ ready: month + 1 }, 'now');
  if (when && !/request/i.test(when))
    out.push([
      `When will ${name} be ready?`,
      /ready/i.test(when)
        ? `${name} is ready: ${lower(when)}.`
            .replace(/: ready to move\./i, ' to move into.')
            .replace(/: ready, /, ', since ')
        : past
          ? `The published completion date was ${when.replace(/, per RERA$/, '')}. Ask us which homes are available now, and to see the occupancy certificate.`
          : `Published completion: ${when}. Dates can move, so ask us for the latest one before you decide.`,
    ]);
  else if (/completed/i.test(status || ''))
    out.push([`Is ${name} completed?`, `Yes, ${name} is completed. Ask us which homes are available now.`]);

  const numbers = facts
    .filter(([k]) => /RERA/.test(k))
    .map(([, v]) => v)
    .filter((v) => /P0\d{9}/.test(v));
  const rera = numbers.length ? [...new Set(numbers)].join(' and ') : l.reraNo;
  if (rera)
    out.push([
      `What is the RERA number of ${name}?`,
      `${name} is registered with TS RERA under ${rera}. Search for it on the Telangana RERA website to see the approved plans and the progress reports.`,
    ]);

  const scale = [
    ['Towers', 'Towers'],
    ['Villas', 'Villas'],
    ['Land', 'Land'],
    ['Homes', 'Homes'],
    ['Clubhouse', 'Clubhouse'],
  ]
    .map(([k, label]) => {
      const v = p.overview?.facts?.find(([x]) => x === k)?.[1];
      return v && (k !== 'Homes' || /\d{2,}/.test(v)) && `${label}: ${plain(v)}`;
    })
    .filter(Boolean);
  if (scale.length > 1) out.push([`How big is ${name}?`, `${scale.join('. ')}.`]);

  const price = p.hero?.facts?.find(([k]) => k === 'Price')?.[1];
  out.push([
    `What is the price of ${name}?`,
    `${price && /₹/.test(price) ? `The developer’s opening price is ${price.replace(' onwards', ' and above')}. ` : ''}Prices change with the floor, the facing and the size of the ${villas ? 'villa' : 'home'}. Call or WhatsApp GoRealty for the current price list and a full cost sheet, with taxes and charges.`,
  ]);
  return out;
}
