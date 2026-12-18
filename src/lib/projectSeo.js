import { site } from '@/data/site';
import { absolute } from './seo';

/**
 * Structured data for a project page: the residence with its builder and place, its photos and, for each home
 * type, a floor plan with BHK and size, so search engines (and image search) understand what each picture is.
 */
export function projectLd(p) {
  const P = p.project || {};
  const name = P.name || p.hero.crumbName || p.hero.h1;
  const [, by = '', place = ''] = (p.hero.by || '').match(/^(?:by )?([^·]*)(?:·\s*(.*))?$/) || [];
  const images = [p.hero.img, ...(p.gallery || []).map((g) => g.src)].filter(Boolean);
  const plans = (P.units || []).map((u) => ({
    '@type': 'FloorPlan',
    name: `${name} ${u.bhk || ''} ${u.sft.toLocaleString('en-US')} sft${u.label ? ' · ' + u.label : ''}`.replace(/\s+/g, ' ').trim(),
    numberOfRooms: parseFloat(u.bhk) || undefined,
    floorSize: { '@type': 'QuantitativeValue', value: u.sft, unitCode: 'FTK' },
    layoutImage: u.img3d ? absolute(u.img3d) : P.plan2d ? absolute(P.plan2d) : undefined,
  }));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ApartmentComplex',
        '@id': absolute(`/projects/${p.slug}#project`),
        name,
        description: p.description,
        url: absolute(`/projects/${p.slug}`),
        image: images.map((src) => absolute(src)),
        address: { '@type': 'PostalAddress', addressLocality: (place || 'Hyderabad').trim(), addressRegion: 'Telangana', addressCountry: 'IN' },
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
      ...(p.gallery || []).map((g) => ({ '@type': 'ImageObject', contentUrl: absolute(g.src), caption: g.cap || g.alt || name, creditText: by.trim() || site.name })),
    ],
  };
}

/** Name, builder and area of a project, read from its hero line ("by Raghava · Financial District, Hyderabad"). */
export function projectPlace(p) {
  const name = p.project?.name || p.hero.crumbName || p.hero.h1;
  const [, by = '', place = 'Hyderabad'] = (p.hero.by || '').match(/^(?:by )?([^·]*)(?:·\s*(.*))?$/) || [];
  const area = place.trim() || 'Hyderabad';
  return { name, by: by.trim(), place: /hyderabad/i.test(area) ? area : `${area}, Hyderabad` };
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
