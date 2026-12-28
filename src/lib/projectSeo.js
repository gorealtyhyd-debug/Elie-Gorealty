import { site } from '@/data/site';
import { absolute, brief } from './seo';

/** "by Builder · Area". With no builder on record the hero line is only the area. */
const byLine = ({ hero }) => (/·|^by /.test(hero.by || '') ? hero.by : `· ${hero.by || ''}`);

/**
 * Structured data for a project page: the residence with its builder and place, its photos and, for each home
 * type, a floor plan with BHK and size, so search engines (and image search) understand what each picture is.
 */
export function projectLd(p) {
  const P = p.project || {};
  const name = P.name || p.hero.crumbName || p.hero.h1;
  const [, by = '', place = ''] = byLine(p).match(/^(?:by )?([^·]*)(?:·\s*(.*))?$/) || [];
  const images = [p.hero.img, ...(p.gallery || []).map((g) => g.src)].filter(Boolean);
  const plans = (P.units || []).map((u) => ({
    '@type': 'FloorPlan',
    name: `${name} ${u.bhk || ''} ${u.sft.toLocaleString('en-US')} sft${u.label ? ' · ' + u.label : ''}`.replace(/\s+/g, ' ').trim(),
    numberOfRooms: parseFloat(u.bhk) || undefined,
    floorSize: { '@type': 'QuantitativeValue', value: u.sft, unitCode: 'FTK' },
    layoutImage: u.img3d ? absolute(u.img3d) : P.plan2d ? absolute(P.plan2d) : undefined,
  }));
  const { place: area, typology } = projectPlace(p);
  const amenities = (p.amenityList || (p.amenities?.pins || []).map((x) => x.label)).map((x) => ({ '@type': 'LocationFeatureSpecification', name: x, value: true }));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': typology === 'villas' ? 'GatedResidenceCommunity' : 'ApartmentComplex',
        keywords: projectKeywords(p).join(', '),
        containedInPlace: { '@type': 'City', name: 'Hyderabad', address: { '@type': 'PostalAddress', addressLocality: 'Hyderabad', addressRegion: 'Telangana', addressCountry: 'IN' } },
        ...(amenities.length ? { amenityFeature: amenities } : {}),
        ...(p.location?.map ? { hasMap: p.location.map.replace('&output=embed', '') } : {}),
        additionalProperty: [
          P.cfg && { '@type': 'PropertyValue', name: 'Configuration', value: P.cfg },
          { '@type': 'PropertyValue', name: 'Locality', value: area },
        ].filter(Boolean),
        '@id': absolute(`/projects/${p.slug}#project`),
        name,
        description: p.description,
        url: absolute(`/projects/${p.slug}`),
        image: images.map((src) => absolute(src)),
        address: { '@type': 'PostalAddress', addressLocality: (place || 'Hyderabad').trim(), addressRegion: 'Telangana', addressCountry: 'IN' },
        ...(by.trim() ? { provider: { '@type': 'Organization', name: by.trim() } } : {}),
        offeredBy: { '@id': absolute('/#organization') },
        ...(by.trim() ? { brand: { '@type': 'Organization', name: by.trim() } } : {}),
        ...(plans.length ? { accommodationFloorPlan: plans } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: absolute('/') },
          { '@type': 'ListItem', position: 2, name: p.hero.crumb[0], item: absolute(p.hero.crumb[1].split('?')[0]) },
          { '@type': 'ListItem', position: 3, name, item: absolute(`/projects/${p.slug}`) },
        ],
      },
      ...(p.gallery || []).map((g) => ({
        '@type': 'ImageObject',
        contentUrl: absolute(g.src),
        name: g.alt || name,
        caption: g.cap || g.alt || name,
        creditText: by.trim() || site.name,
        copyrightNotice: `© ${by.trim() || site.name}`,
        acquireLicensePage: absolute('/about'),
        contentLocation: { '@type': 'Place', name: area },
      })),
    ],
  };
}

/** Name, builder and area of a project, read from its hero line ("by Raghava · Financial District, Hyderabad"). */
export function projectPlace(p) {
  const name = p.project?.name || p.hero.crumbName || p.hero.h1;
  const [, by = '', place = 'Hyderabad'] = byLine(p).match(/^(?:by )?([^·]*)(?:·\s*(.*))?$/) || [];
  const area = place.trim() || 'Hyderabad';
  const crumb = p.hero.crumb?.[1] || '';
  const typology = crumb.startsWith('/villas') || (!crumb.startsWith('/apartments') && /villa/i.test(p.project?.cfg || '')) ? 'villas' : 'apartments';
  const locality = area.replace(/\(.*?\)/g, '').split(',')[0].trim();
  return { name, by: by.trim(), place: /hyderabad/i.test(area) ? area : `${area}, Hyderabad`, locality, typology };
}

/**
 * The title search results show: "DSR Valar, Kokapet: 4 BHK Price & Floor Plans". The name and area come from the
 * page's own title, and the part people search for comes first, because Google cuts titles at about 60 characters.
 * A long title loses its second area first ("Neopolis, Kokapet" becomes "Neopolis"), then the word "Floor".
 */
export function projectTitle(p) {
  const [name] = p.title.split(':');
  const homes = p.hero?.facts?.find(([k]) => k === 'Homes')?.[1] || '';
  const bhk = /BHK/.test(homes) ? homes.replace(/ and /g, ' & ').replace(/(BHK).*/, '$1') : '';
  const kind = projectPlace(p).typology === 'villas' ? 'Villas, ' : '';
  const rera = p.overview?.facts?.some(([k, v]) => /RERA/.test(k) && /P0\d/.test(v));
  const last = p.plans || p.overview?.type !== 'brief' ? 'Floor Plans' : rera ? 'RERA' : 'Sizes';
  const line = (n, end) => `${n}: ${bhk ? `${bhk} ` : ''}${kind}Price & ${end}`;
  const oneArea = name.split(', ').slice(0, 2).join(', ');
  const options = [line(name, last), line(oneArea, last), line(oneArea, last.replace('Floor ', ''))];
  return options.find((t) => t.length <= 65) || options.at(-1);
}

/**
 * The description search results show: the project's own first sentences (with its homes and sizes when they do not
 * say), then what the page offers.
 */
export function projectDescription(p) {
  const has = (re) => re.test(p.description);
  const fact = (key) => [...(p.hero?.facts || []), ...(p.overview?.facts || [])].find(([k]) => k === key)?.[1] || '';
  const homes = fact('Homes');
  const size = fact('Size');
  const sizes = /BHK/.test(homes) && /\d sft/.test(size) ? ` ${homes}, ${size.replace(' – ', ' to ')}.` : '';
  const first = brief(p.description);
  const text = /BHK|sft/.test(first) || first.length + sizes.length > 165 ? first : first + sizes;
  const parts = [
    has(/floor plans/i) && 'floor plans',
    has(/EMI calculator/i) && 'the EMI calculator',
    has(/3D walkthrough/i) && 'a 3D walkthrough',
  ].filter(Boolean);
  const list = (a) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a.at(-1)}` : a[0]);
  const extras = [parts, [parts[0], parts.at(-1)], [parts[0]]]
    .filter((a) => a[0] && new Set(a).size === a.length)
    .map((a) => `See ${list(a)}.`);
  return brief(text, extras);
}

/**
 * The searches a project page should be found for: the project with its area, builder, price, plans and BHK,
 * and the area searches it answers ("4 BHK apartments in Kokapet", "luxury villas in Kollur").
 */
/* Other ways people spell some areas in searches. */
const ALT_SPELLING = { Rajendranagar: 'Rajendra Nagar', Puppalaguda: 'Puppalguda', Narsingi: 'Narsingi Kokapet', 'Financial District': 'Gachibowli Financial District' };

export function projectKeywords(p) {
  const { name, by, locality, typology } = projectPlace(p);
  const cfg = p.project?.cfg || '';
  const bhks = !/BHK/i.test(cfg) ? [] : [...new Set((cfg.match(/\d(?:\.\d)?(?=\s*(?:&|and|,|BHK))/g) || []).concat(cfg.match(/\d(?=\s*BHK)/g) || []))];
  const kind = typology === 'villas' ? 'villas' : 'apartments';
  const loc = locality && !/^hyderabad$/i.test(locality) ? locality : 'Hyderabad';
  return [
    name,
    `${name} ${loc}`,
    `${name} Hyderabad`,
    `${name} price`,
    `${name} floor plans`,
    `${name} brochure`,
    `${name} RERA`,
    by && `${by} projects in Hyderabad`,
    by && !name.toLowerCase().includes(by.toLowerCase()) && `${by} ${name}`,
    ...(ALT_SPELLING[loc] ? [`${kind} in ${ALT_SPELLING[loc]}`, `${name} ${ALT_SPELLING[loc]}`] : []),
    ...bhks.map((b) => `${b} BHK ${kind} in ${loc}`),
    `luxury ${kind} in ${loc}`,
    `new launch ${kind} in ${loc}`,
    `gated community ${kind} ${loc}`,
    `luxury ${kind} in Hyderabad`,
  ].filter(Boolean);
}

/**
 * Descriptive alt text for every picture on a project page, so image search knows the project, the picture and the
 * area: "Western Marina: the towers at dusk, Nanakramguda, Hyderabad" and, for plans,
 * "Raghava CINQ 4 BHK 3,575 sft 2D floor plan, Financial District, Hyderabad".
 */
export function withSeoAlts(p) {
  const { name, place } = projectPlace(p);
  const has = (t) => t && t.toLowerCase().includes(name.toLowerCase());
  const label = (t) => (!t ? `${name}, ${place}` : has(t) ? (/hyderabad/i.test(t) ? t : `${t}, ${place}`) : `${name}: ${/^(the|a|an|by|from|inside|on|at|in|view|two|three|four)\b/i.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t}, ${place}`);
  const u0 = p.project?.units?.[0];
  const bhk = u0?.bhk && u0.bhk.length < 12 ? `${u0.bhk} ` : '';
  const plan2dAlt = `${name} ${bhk}${u0 ? u0.sft.toLocaleString('en-IN') + ' sft ' : ''}2D floor plan, ${place}`;
  const fix = (o) => (o ? { ...o, alt: label(o.alt || o.cap) } : o);
  return {
    ...p,
    hero: p.hero && { ...p.hero, alt: label(p.hero.alt) },
    gallery: p.gallery?.map(fix),
    master: p.master && { ...p.master, alt: label(p.master.alt || 'master plan') },
    overview: p.overview && {
      ...p.overview,
      ...(p.overview.tower ? { tower: fix(p.overview.tower) } : {}),
      ...(p.overview.plan3d ? { plan3d: fix(p.overview.plan3d) } : {}),
    },
    amenities: p.amenities && p.amenities.img ? fix(p.amenities) : p.amenities,
    project: p.project && { ...p.project, plan2dAlt },
  };
}
