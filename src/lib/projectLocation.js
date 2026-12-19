import { projectPlace } from './projectSeo';

/** Google Maps embed URL for a search query (no API key needed). */
export function mapEmbedUrl(query) {
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&t=h&z=16&hl=en&output=embed`;
}

/** The normal Google Maps page for an embed URL, for the "Open in Google Maps" link. */
export function mapOpenUrl(embed) {
  const q = new URL(embed).searchParams.get('q') || '';
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

/**
 * Every project page ends with a live map. Projects whose data has no location section get one
 * built from the name, builder and area in their hero line.
 */
export function withLocation(p) {
  if (p.location?.map) return p.order.includes('location') ? p : { ...p, order: [...p.order, 'location'] };
  const { name, by, place, locality } = projectPlace(p);
  const known = locality && !/^hyderabad$/i.test(locality);
  const order = p.order.includes('location') ? p.order : [...p.order, 'location'];
  // No exact area on record yet: show a "coming soon" panel rather than a guessed pin.
  if (!known)
    return {
      ...p,
      location: {
        variant: 'soon',
        h2: 'Location <em>coming soon.</em>',
        p: `${name}${by ? ` by ${by}` : ''}, Hyderabad. Ask us on WhatsApp for the exact site location.`,
      },
      order,
    };
  const query = [name, by && !name.includes(by) ? by : '', place, 'Telangana'].filter(Boolean).join(', ');
  return {
    ...p,
    location: {
      variant: 'full',
      h2: `In <em>${locality}.</em>`,
      p: `${name}${by ? ` by ${by}` : ''}, ${place}.`,
      map: mapEmbedUrl(query),
      mapTitle: `Map showing ${name}, ${locality}`,
    },
    order,
  };
}
