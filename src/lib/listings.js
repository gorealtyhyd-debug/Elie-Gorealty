import { interiors, listings, ownPhotos, stock } from '@/data/listings';
import { projectEnquiry } from './whatsapp';

export const projectHref = (slug) => `/projects/${slug}`;
const stockPhoto = (id) => `/assets/img/stock/${id}.jpg`;

/** Stand-in photos for a card: an exterior from the type's pool, an interior, then another exterior. */
function standIns(type, n) {
  const pool = stock[type] || [];
  return [pool[n % pool.length], interiors[n % interiors.length], pool[(n + 3) % pool.length]].map(stockPhoto);
}

/** Everything a project card shows. `n` is the project's place in its list (picks the stand-in photos). */
export function cardItem(p, type, n) {
  const own = ownPhotos[p.name];
  const dated = /\d{4}/.test(p.completion);
  return {
    name: p.name,
    by: p.by,
    config: p.config || 'Configuration on request',
    chips: [p.size && `${p.size} sq ft`, p.completion && (dated ? `Completion ${p.completion}` : p.completion)].filter(Boolean),
    reg: p.reraNo ? `RERA ${p.reraNo}` : p.rera ? 'RERA registered' : 'RERA on request',
    href: p.slug ? projectHref(p.slug) : null,
    ask: projectEnquiry(p.name),
    own: !!own,
    photos: own || (p.photo ? [p.photo] : standIns(type, n)),
  };
}

/** Every BHK a configuration covers, so "3 bhk" finds "2 to 4 BHK" and "2, 2.5 & 3 BHK". */
export function bhks(cfg) {
  const out = new Set();
  for (const part of cfg.match(/([\d.,\s&–-]|to)+(?=\s*BHK)/gi) || []) {
    const nums = (part.match(/\d+(?:\.\d)?/g) || []).map(Number);
    if (!nums.length) continue;
    if (/to|–|-/.test(part) && nums.length === 2) {
      for (let k = Math.ceil(nums[0]); k <= nums[1]; k++) out.add(k);
      out.add(nums[0]);
      out.add(nums[1]);
    } else nums.forEach((k) => out.add(k));
  }
  return [...out];
}

/** The listing rows of one type, ready for search: card data plus a lower-case haystack and the locality. */
export function searchable(type) {
  const rows = listings[type] || [];
  const places = {};
  rows.forEach((r) => {
    const l = (r.by || '').split(' · ')[1];
    if (l) places[l] = 0;
  });
  const items = rows.map((p, k) => {
    const card = cardItem(p, type, k);
    const place = Object.keys(places).find((l) => p.by === l || p.by.endsWith('· ' + l)) || '';
    if (place) places[place]++;
    return {
      key: p.name,
      card,
      place,
      bhk: bhks(p.config),
      hay: `${p.name} ${p.by} ${p.config} ${p.size} ${p.size.replace(/,/g, '')} ${p.completion} ${p.rera ? 'rera approved' : ''} hyderabad`.toLowerCase(),
    };
  });
  return { items, places };
}

/** Filter search items by a typed query such as "3 bhk kokapet 2027". */
export function matchQuery(items, q) {
  q = q.toLowerCase().trim();
  if (!q) return items;
  const want = [];
  q = q.replace(/(\d+(?:\.\d)?)\s*bhk/g, (m, n) => {
    want.push(+n);
    return ' ';
  });
  const toks = q.split(/\s+/).filter(Boolean);
  return items.filter((o) => want.every((n) => o.bhk.includes(n)) && toks.every((t) => o.hay.includes(t)));
}

/** Up to four other projects for a project page: same locality first, then the rest of its type. */
export function similarProjects({ me, loc, type }) {
  const pool = listings[type].map((p, k) => [p, type, k]);
  if (type === 'villas') listings.apartments.forEach((p, k) => pool.push([p, 'apartments', k]));
  const others = pool.filter(([p]) => p.name !== me);
  const near = others.filter(([p]) => loc && (p.by || '').endsWith(loc));
  return near
    .concat(others.filter((x) => !near.includes(x)))
    .slice(0, 4)
    .map(([p, t, k]) => cardItem(p, t, k));
}
