import { listings } from '@/data/listings';
import { collectionGroups, collectionHref, collections } from '@/data/collections';
import { projects } from '@/data/projects';
import { bhks, cardItem, matchPossession, readyOn } from './listings';
import { stageOf } from './launchStage';
import { projectPlace } from './projectSeo';

/** The search pages (data/collections.js) worked out from the project data. Build time only: it reads every project. */

const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));
const plain = (html = '') => html.replace(/<[^>]+>/g, '').trim();
const factOf = (p, ...names) => plain(p?.overview?.facts?.find(([k]) => names.includes(k))?.[1]);

/** The most floors a tower has, from its facts: "5, G+39 floors", "2, of 57 storeys", "7, G+48 floors". Null if not given. */
export function floorsOf(p) {
  const facts = [...(p?.overview?.facts || []), ...(p?.hero?.facts || [])];
  const text = facts
    .filter(([k]) => /tower|floors|blocks/i.test(k))
    .map(([, v]) => plain(v))
    .join(' | ');
  const found = [
    ...text.matchAll(/\+\s?(\d+)/g),
    ...text.matchAll(/(\d+)(?: or \d+)?(?: upper)? (?:floors|storeys|levels)/g),
    ...text.matchAll(/ or (\d+) (?:floors|storeys|levels)/g),
    ...facts.filter(([k]) => k === 'Floors').flatMap(([, v]) => [...plain(v).matchAll(/^(\d+)/g)]),
  ].map((m) => +m[1]);
  return found.length ? Math.max(...found) : null;
}

const smallest = (size = '') => +(size.match(/[\d,]+/)?.[0].replace(/,/g, '') || 0);

const rows = ['apartments', 'villas'].flatMap((type) =>
  listings[type]
    .map((l, n) => {
      const p = bySlug[l.slug];
      const hero = p ? projectPlace(p) : { by: '', place: '' };
      let [builder, area = ''] = (l.by || '').split(' · ');
      if (hero.place.startsWith(`${builder},`)) [builder, area] = ['', builder]; // only the area is known
      return {
        type,
        n,
        listing: l,
        href: l.slug && `/projects/${l.slug}`,
        name: l.name,
        builder: builder || (hero.by === area ? '' : hero.by),
        area: area || hero.place.replace(/,? ?Hyderabad$/, '').replace(/\s*\(.*?\)/, ''),
        place: `${area} ${hero.place} ${factOf(p, 'Location').split(/, near |, by /)[0]}`,
        bhk: bhks(l.config),
        floors: floorsOf(p),
        min: smallest(l.size),
        ready: readyOn(l.completion),
        done: /ready|completed/i.test(`${l.completion} ${factOf(p, 'Status', 'Possession')}`),
      };
    })
    .filter((r) => r.listing.slug)
);

/* Kept online but not offered in the lists: Murali chose this on 28 Dec 2026. Do not add new projects here. */
const UNLISTED = ['hallmark-vesta', 'prestige-beverly-hills'];
const unlisted = projects.find((p) => !UNLISTED.includes(p.slug) && !rows.some((r) => r.listing.slug === p.slug));
if (unlisted)
  throw new Error(
    `Project "${unlisted.slug}" is not in data/listings.js, so no filter can show it (README, "Launch stage").`
  );

const PICKS = {
  large: (r) => r.min >= 3000,
  sky: (r) => r.min >= 5000,
  tall: (r) => r.floors >= 35,
  under5: (r) => r.listing.price?.[0] < 5,
  elite: (r) => r.listing.price?.[0] >= 6,
  in2027: (r) => /2027/.test(r.listing.completion),
  /* the month of the published date must be over */
  ready: (r) => r.done || (r.ready !== null && matchPossession({ ready: r.ready + 1 }, 'now')),
  early: (r) => ['pre', 'new'].includes(stageOf(r.listing)),
  /* still being built: a published date that is ahead, or an early stage */
  building: (r) => !PICKS.ready(r) && (r.ready !== null || PICKS.early(r)),
};

function rowsOf(c) {
  const list = rows.filter(
    (r) =>
      (c.types || ['apartments']).includes(r.type) &&
      (!c.place || c.place.test(r.place)) &&
      (!c.builder || c.builder.test(r.builder)) &&
      (!c.bhk || (c.bhk === 5 ? r.bhk.some((b) => b >= 5) : r.bhk.some((b) => Math.floor(b) === c.bhk))) &&
      (!c.pick || PICKS[c.pick](r))
  );
  return c.pick === 'tall' ? list.sort((a, b) => b.floors - a.floors) : list;
}

const number = (n) => n.toLocaleString('en-IN');
const join = (names) => (names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`);
const some = (list, max = 6) =>
  list.length > max
    ? `${list
        .slice(0, max)
        .map((r) => r.name)
        .join(', ')} and ${list.length - max} more`
    : join(list.map((r) => r.name));

/** Questions people ask about a list, answered from the list itself. */
function answers(c, list) {
  const what = c.label.replace(/^(Apartments|Properties|Luxury|Elite|High|Sky|Ready|New)/, (w) => w.toLowerCase());
  const out = [[`Which ${what} does GoRealty list?`, `We list ${list.length}: ${some(list, 12)}.`]];
  /* city-wide pages: where to look first */
  if (!c.place && !c.builder && list.length >= 8) {
    const by = {};
    list.filter((r) => r.area).forEach((r) => (by[r.area.split(', ').pop()] ||= []).push(r));
    const top = Object.entries(by)
      .sort(([, a], [, b]) => b.length - a.length)
      .filter(([, l]) => l.length > 1)
      .slice(0, 3);
    if (top.length > 1)
      out.push([
        'Which areas have the most choice?',
        `On this page, ${join(top.map(([area, l]) => `${area} (${l.length} projects)`))}.`,
      ]);
  }
  const sized = list.filter((r) => r.min).sort((a, b) => a.min - b.min);
  if (sized.length > 2) {
    const [a, z] = [sized[0], sized.at(-1)];
    out.push([
      'How large are the homes?',
      `Published sizes start at ${number(a.min)} sft, at ${a.name}. At ${z.name}, the other end of this page, they start at ${number(z.min)} sft.`,
    ]);
  }
  const done = list.filter(PICKS.ready);
  const next = list.filter((r) => !PICKS.ready(r) && r.ready).sort((a, b) => a.ready - b.ready);
  if (c.pick !== 'ready' && (done.length || next.length))
    out.push([
      'Which ones will be ready first?',
      [
        done.length &&
          `${some(done)} ${done.length > 1 ? 'are' : 'is'} completed or past the published completion date.`,
        next.length &&
          `${done.length ? 'Next' : 'The earliest'} ${next.length > 1 ? 'are' : 'is'} ${join(next.slice(0, 3).map((r) => `${r.name} (${r.listing.completion})`))}.`,
      ]
        .filter(Boolean)
        .join(' '),
    ]);
  const tall = list.filter((r) => r.floors).sort((a, b) => b.floors - a.floors);
  if (tall.length > 2)
    out.push([
      'Which is the tallest?',
      `${tall[0].name}, with ${tall[0].floors} floors, going by the figures its developer publishes.`,
    ]);
  const reg = list.filter((r) => r.listing.rera);
  const not = list.filter((r) => !r.listing.rera);
  out.push([
    'Are these projects registered with TS RERA?',
    `${not.length ? `${reg.length} of the ${list.length} are. ${some(not)} ${not.length > 1 ? 'have' : 'has'} not announced a registration yet.` : 'Yes, every one of them.'} Where we have the number it is in the table, and you can check it on the Telangana RERA website before you pay anything.`,
  ]);
  return out;
}

const built = collections
  .map((c) => {
    const list = rowsOf(c);
    return { ...c, href: collectionHref(c.slug), rows: list, count: list.length, answers: answers(c, list) };
  })
  /* a page needs a real choice of projects to be worth having */
  .filter((c) => c.count >= 3);

export const allCollections = built;
export const collectionBySlug = Object.fromEntries(built.map((c) => [c.slug, c]));

/** [{ title, items }] in menu order, for lists of links. */
export const groupedCollections = collectionGroups
  .map(([id, title]) => ({ title, items: built.filter((c) => c.group === id) }))
  .filter((g) => g.items.length);

/** The search pages a project appears on. */
export const collectionsOf = (slug) => built.filter((c) => c.rows.some((r) => r.listing.slug === slug));

export const listingOf = (slug) => rows.find((r) => r.listing.slug === slug)?.listing;

/** The cards of a page. */
export const cardsOf = (c) => c.rows.map((r) => cardItem(r.listing, r.type, r.n));

/** Every project of one type under its area, A to Z: the full index on the Apartments and Villas pages. */
export function directory(type) {
  const by = {};
  rows.filter((r) => r.type === type).forEach((r) => (by[r.area.split(', ').pop() || 'Hyderabad'] ||= []).push(r));
  return Object.entries(by).sort(([, a], [, b]) => b.length - a.length);
}
