import { interiors, listings, ownPhotos, standInPhotos, stock } from '@/data/listings';
import { AREAS, SIZES } from '@/data/filters';
import { buildIndex, searchIndex, wordsOf } from './search';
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

const MONTHS = 'january february march april may june july august september october november december'.split(' ');
const monthOf = (name) => MONTHS.findIndex((m) => m.startsWith(name.slice(0, 3).toLowerCase()));
const monthNo = (y, m) => y * 12 + m;

/** The completion month as a running number, 0 when ready to move, null when it is not published. */
export function readyOn(completion) {
  if (/ready/i.test(completion)) return 0;
  const m = /([a-z]{3})[a-z]*\s+(\d{4})/i.exec(completion || '');
  return m ? monthNo(+m[2], monthOf(m[1])) : null;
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

/** The listing rows of one type, ready for search: card data plus the locality and the words it can be found by. */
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
    const item = {
      key: p.name,
      slug: p.slug || '',
      card,
      place,
      bhk: bhks(p.config),
      ready: readyOn(p.completion),
      price: p.price || null,
      launch: !!p.launch,
      soon: !!p.soon,
    };
    item.text = [
      TYPE_WORDS[type],
      ...[p.by, p.config, p.size, p.completion, p.reraNo, place.replace(' ', '')],
      p.completion && MONTHS[monthOf(p.completion)],
      p.rera && 'rera approved registered',
      p.soon && 'launching soon upcoming',
      p.launch && 'new launch',
      matchStatus(item, 'ready') && 'ready to move',
      matchStatus(item, 'uc') && 'under construction',
    ]
      .filter(Boolean)
      .join(' ');
    return item;
  });
  return { items, places };
}

const TYPE_WORDS = { apartments: 'apartment flat home house hyderabad', villas: 'villa home house hyderabad' };

const BHK = '(?:bhk|b h k|bkh|hbk|kbh|bh|bk|b h|bed room|bedroom|bed|b$)';
const COUNTS = ['one', 'two', 'three', 'four', 'five', 'six'];

/** Split a search into the BHKs it asks for ("4bhk", "4 BHK", "3 or 4 bedroom", "four bhk") and its other words. */
function readQuery(q) {
  const want = new Set();
  const rest = wordsOf(q.replace(/(\d)\s*[-–]\s*(?=\d)/g, '$1 to '))
    .join(' ')
    .replace(new RegExp(`\\b(${COUNTS.join('|')})(?= ${BHK}(?: |$))`, 'g'), (w) => COUNTS.indexOf(w) + 1)
    /* a price is one unknown word, never a BHK: prices are only matched by the Budget filter */
    .replace(/(?:(?:under|below|above|over|within|upto) )?[\d.]+ (?:cr|crore|lakh|lac|l)(?= |$)/g, 'price0')
    .replace(new RegExp(`(?<![\\d.])((?:\\d(?:\\.\\d)? (?:(?:and|or|to) )?)+)${BHK}(?= |$)`, 'g'), (_, list) => {
      const nums = list.match(/[\d.]+/g).map(Number);
      if (/ to /.test(list)) for (let k = nums[0]; k <= nums.at(-1); k++) want.add(k);
      nums.forEach((n) => want.add(n));
      return ' ';
    })
    /* a lone digit is the start of "4 BHK" */
    .replace(/(?<=^| )[1-6](?= |$)/g, (n) => (want.add(+n), ' '));
  return { want: [...want], words: rest.split(' ').filter(Boolean) };
}

/** The BHK when that is all a search says ("4bhk", "4 BHK"), else null. */
export function onlyBhk(q) {
  const { want, words } = readQuery(q);
  return want.length === 1 && !words.length ? want[0] : null;
}

/* both types share one index, so a villa's name is never taken for a misspelt apartment */
let index;
function projectIndex() {
  if (!index) {
    const all = ['apartments', 'villas'].flatMap((type) => searchable(type).items.map((item) => ({ type, item })));
    index = buildIndex(all.map(({ item }) => ({ name: `${item.card.name} ${item.slug}`, text: item.text })));
    index.docs.forEach((d, i) => Object.assign(d, all[i]));
  }
  return index;
}

/**
 * Search one type's projects by keywords such as "3bhk kokapet 2027". Gives the projects that match every word, best
 * first; when none does, `exact` is false and `items` are the closest ones.
 */
export function searchProjects(type, q) {
  const all = projectIndex();
  const docs = all.docs.filter((d) => d.type === type);
  const { want, words } = readQuery(q);
  const more = want.length ? [(d) => want.filter((n) => d.item.bhk.includes(n)).length] : [];
  const { hits, exact } = searchIndex(all, words, { docs, more });
  return { items: hits.map((i) => docs[i].item), exact };
}

/** The page for a search under "All": "plots" or the type that has matches (apartments first, unless it says villa). */
export function typeFor(q, loc = 'all') {
  const words = wordsOf(q);
  if (words.includes('plot') || words.includes('land')) return 'plots';
  const types = words.includes('villa') ? ['villas', 'apartments'] : ['apartments', 'villas'];
  const found = (type, exact) => {
    const r = searchProjects(type, q);
    return r.exact === exact && r.items.some((o) => loc === 'all' || o.place === loc);
  };
  for (const exact of [true, false]) for (const type of types) if (found(type, exact)) return type;
  return 'apartments';
}

/**
 * Open plots choices from a typed search: "shadnagar 250 sq yd" is the area Shadnagar and 200 to 300 sq yd. A place
 * that is not in the list is "Other".
 */
export function plotChoices(q) {
  const out = {};
  const places = AREAS.filter(([v]) => v !== 'all' && v !== 'Other');
  const index = buildIndex(places.map(([v]) => ({ name: v, text: '' })));
  const typed = wordsOf(q);
  const words = typed.filter((w) => !/\d/.test(w) && !PLOT_WORDS.includes(w));
  const { hits, empty } = searchIndex(index, words);
  if (hits.length === 1) out.loc = places[hits[0]][0];
  else if (!empty && !hits.length) out.loc = 'Other';
  /* "300-500" counts as the middle of the two */
  const sizes = typed.filter((w) => /^\d{2,5}$/.test(w)).slice(0, 2);
  const yards = sizes.reduce((sum, n) => sum + +n / sizes.length, 0);
  if (yards) out.unit = SIZES[yards <= 200 ? 1 : yards <= 300 ? 2 : yards < 500 ? 3 : 4][0];
  return out;
}
const PLOT_WORDS =
  'open plot land site villa hyderabad under above below yard yd gaj size cr crore lakh lac bhk'.split(' ');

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
