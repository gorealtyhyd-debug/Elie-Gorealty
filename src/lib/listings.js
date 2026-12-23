import { interiors, listings, ownPhotos, standInPhotos, stock } from '@/data/listings';
import { projectEnquiry } from './whatsapp';

export const projectHref = (slug) => `/projects/${slug}`;
const stockPhoto = (name) => `/assets/img/${name}.webp`;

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
    chips: [p.tag, p.soon && 'Launching soon', p.size && `${p.size} sq ft`, p.completion && (dated ? `Completion ${p.completion}` : p.completion)].filter(Boolean),
    reg: p.soon && !p.rera ? 'RERA to be announced' : p.reraNo ? `RERA ${p.reraNo}` : p.rera ? 'RERA registered' : 'RERA on request',
    href: p.slug ? projectHref(p.slug) : null,
    ask: projectEnquiry(p.name),
    photos: own || (p.photo ? [p.photo] : standInPhotos[p.name] || standIns(type, n)),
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

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const monthNo = (y, m) => y * 12 + m;

/** The completion month as a running number, 0 when ready to move, null when it is not published. */
function readyOn(completion) {
  if (/ready/i.test(completion)) return 0;
  const m = /([a-z]{3})[a-z]*\s+(\d{4})/i.exec(completion || '');
  return m ? monthNo(+m[2], MONTHS.indexOf(m[1].toLowerCase())) : null;
}

/** Possession filter. Projects without a published date only show under "Any time". */
export function matchPossession(o, poss, today = new Date()) {
  if (poss === 'all') return true;
  if (o.ready === null) return false;
  const left = o.ready - monthNo(today.getFullYear(), today.getMonth());
  if (poss === 'now') return left <= 0;
  if (poss === '1y') return left > 0 && left <= 12;
  if (poss === '3y') return left > 12 && left <= 36;
  return left > 36;
}

/** Status filter. "New launch" needs `launch: true` on the listing. */
export function matchStatus(o, status, today) {
  if (status === 'all') return true;
  if (status === 'new') return o.launch;
  const ready = matchPossession(o, 'now', today);
  return status === 'ready' ? ready : !ready && !o.soon && o.ready !== null;
}

/** Unit type filter: "2", "3", "4" BHK, and "5" for five or more. */
export function matchUnit(o, unit) {
  if (unit === 'all') return true;
  return unit === '5' ? o.bhk.some((n) => n >= 5) : o.bhk.includes(+unit);
}

const BUDGET_RANGE = { u1: [0, 1], '1-2': [1, 2], '2-3': [2, 3], '3-5': [3, 5], '5+': [5, Infinity] };

/** Budget filter. A project whose price is not published stays in the list: its price is on request. */
export function matchBudget(o, budget) {
  if (budget === 'all' || !o.price) return true;
  const [from, to] = BUDGET_RANGE[budget];
  return o.price[0] < to && o.price[1] >= from;
}

/** The locality after the builder: "Kokapet" for both "Builder · Kokapet" and "Builder · Neopolis, Kokapet". */
const localityOf = (by) => (by.split(' · ')[1] || '').split(', ').pop();

/** The listing rows of one type, ready for search: card data plus a lower-case haystack and the locality. */
export function searchable(type) {
  const rows = listings[type] || [];
  const places = {};
  rows.forEach((r) => {
    const l = localityOf(r.by || '');
    if (l) places[l] = 0;
  });
  const items = rows.map((p, k) => {
    const card = cardItem(p, type, k);
    const place = Object.keys(places).find((l) => p.by === l || localityOf(p.by) === l) || '';
    if (place) places[place]++;
    return {
      key: p.name,
      card,
      place,
      bhk: bhks(p.config),
      ready: readyOn(p.completion),
      price: p.price || null,
      launch: !!p.launch,
      soon: !!p.soon,
      hay: `${p.name} ${p.by} ${p.config} ${p.size} ${p.size.replace(/,/g, '')} ${p.completion} ${p.rera ? 'rera approved' : ''} ${p.soon ? 'launching soon upcoming' : ''} hyderabad`.toLowerCase(),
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
