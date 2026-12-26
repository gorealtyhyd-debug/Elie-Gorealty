/**
 * Search pages: one page for each kind of search people really make ("apartments in Kokapet", "4 BHK apartments in
 * Hyderabad", "property under ₹5 crore"), at /hyderabad/<slug>. The project lists, tables and answers on them are worked
 * out from the project data (lib/collections.js), so a new project appears on every page it belongs to by itself.
 *
 * Keep this list short. A page earns its place only when it shows a different set of projects (three or more) and says
 * something of its own: Google treats many near-identical keyword pages as spam and can demote the whole site for it.
 *
 * Each page: slug, group, label (links), h1 (<em> allowed), title and description (search results), intro (shown under
 * the heading), about (a short paragraph with facts of its own), note (optional small print), and what it lists:
 *   place: a pattern for the project's area · builder: a pattern for its builder · bhk: a BHK count · pick: a named rule
 *   in lib/collections.js · types: which listings to look in (apartments only, unless stated)
 *   · tabs: true splits the cards into New launch and Prelaunch tabs, and adds the
 *   pageCards below the table.
 */
export const collectionGroups = [
  ['area', 'By area'],
  ['size', 'By size'],
  ['need', 'By budget and type'],
  ['builder', 'By builder'],
];

/** Photo cards to the site's other pages, on the New launches page. A search page shows its project count, not `text`. */
const photo = (name) => `/assets/img/gorealty-hyderabad-${name}.webp`;
export const pageCards = [
  {
    label: 'Apartments',
    text: 'All our apartment projects',
    href: '/apartments',
    img: photo('luxury-residential-towers-at-dusk'),
  },
  { label: 'Villas', text: 'Gated villa communities', href: '/villas', img: photo('luxury-modern-villa-with-pool') },
  {
    label: 'Open plots',
    text: 'Coming soon: early access',
    href: '/open-plots',
    img: photo('luxury-villa-infinity-pool-at-dusk'),
  },
  {
    label: 'Homes in Kokapet',
    href: '/hyderabad/apartments-in-kokapet',
    img: photo('luxury-high-rise-community-at-dusk'),
  },
  {
    label: 'Financial District',
    href: '/hyderabad/apartments-in-financial-district',
    img: photo('luxury-towers-in-evening-light'),
  },
  {
    label: 'Ready to move',
    href: '/hyderabad/ready-to-move-apartments',
    img: photo('luxury-living-room-with-garden-view'),
  },
  { label: 'Luxury properties', href: '/hyderabad/luxury-properties', img: photo('luxury-penthouse-terrace-pool') },
  {
    label: 'NRI Connect',
    text: 'Buying from abroad',
    href: '/nri-connect',
    img: photo('nri-couple-on-a-live-video-tour'),
  },
];

export const collections = [
  /* ---------- areas ---------- */
  {
    slug: 'apartments-in-kokapet',
    group: 'area',
    label: 'Apartments in Kokapet',
    h1: 'Apartments in <em>Kokapet.</em>',
    title: 'Apartments in Kokapet, Hyderabad: Projects, Sizes & RERA',
    description:
      'Compare luxury and high-rise apartments in Kokapet, Hyderabad, side by side: builder, BHK, size, completion date and TS RERA number, with floor plans for each project.',
    intro: 'Every Kokapet project we list, from Neopolis to the lake side, compared in one place.',
    about:
      'Kokapet sits beside the Outer Ring Road, next to the Financial District and close to Gandipet lake. About half of the projects on this page are in Neopolis, the planned district inside Kokapet; the rest are spread between the Outer Ring Road and the lake.',
    place: /Kokapet/,
  },
  {
    slug: 'apartments-in-neopolis',
    group: 'area',
    label: 'Apartments in Neopolis',
    h1: 'Apartments in <em>Neopolis,</em> Kokapet.',
    title: 'Neopolis Kokapet Apartments: High-Rise Projects Compared',
    description:
      'All the Neopolis, Kokapet high-rise projects we list, compared by builder, BHK, size, number of floors, completion date and TS RERA number.',
    intro: 'Kokapet’s planned high-rise district, tower by tower.',
    about:
      'Neopolis is the planned district at Kokapet, beside the Outer Ring Road. Most projects here are tall towers on a few acres each, so compare the homes on a floor, the open space and the completion date as well as the size.',
    place: /Neopolis/,
  },
  {
    slug: 'apartments-in-financial-district',
    group: 'area',
    label: 'Apartments in Financial District',
    h1: 'Apartments in the <em>Financial District.</em>',
    title: 'Financial District Apartments, Hyderabad: Projects & RERA',
    description:
      'Luxury apartments in and beside the Financial District, Hyderabad, including Nanakramguda and Puppalaguda. Compare builders, BHK, sizes, completion and TS RERA numbers.',
    intro: 'Homes in and right beside the Financial District, Nanakramguda included.',
    about:
      'The Financial District is the office district around Nanakramguda, on the Outer Ring Road. This list also takes in projects on its Puppalaguda edge that their developers describe as Financial District homes.',
    place: /Financial District|Nanakramguda/,
  },
  {
    slug: 'apartments-in-puppalaguda',
    group: 'area',
    label: 'Apartments in Puppalaguda',
    h1: 'Apartments in <em>Puppalaguda.</em>',
    title: 'Apartments in Puppalaguda, Hyderabad: Projects & RERA',
    description:
      'Compare apartment projects in Puppalaguda (Puppalguda), Hyderabad, beside the Financial District: builders, 2, 3 and 4 BHK sizes, completion dates and TS RERA numbers.',
    intro: 'Between Manikonda and the Financial District, from compact 2 BHKs to one home a floor.',
    about:
      'Puppalaguda, also spelt Puppalguda, lies between Manikonda, Narsingi and the Financial District, along the Outer Ring Road. Home sizes here vary a great deal, so compare square feet and homes on a floor, not only the area name.',
    place: /Puppalaguda/,
  },
  {
    slug: 'apartments-in-narsingi',
    group: 'area',
    label: 'Apartments in Narsingi and Manchirevula',
    h1: 'Apartments in Narsingi and <em>Manchirevula.</em>',
    title: 'Apartments in Narsingi & Manchirevula, Hyderabad',
    description:
      'Apartment projects in Narsingi and Manchirevula, Hyderabad, on the Outer Ring Road: builders, BHK, sizes, completion dates and TS RERA numbers compared.',
    intro: 'On both sides of the Narsingi junction of the Outer Ring Road.',
    about:
      'Narsingi and Manchirevula are neighbours on the Outer Ring Road, just south of Kokapet and the Financial District. Several projects here are large communities: Moonglade has about 2,700 homes, Vasavi Atlantis 2,199 and Rajapushpa Infina 1,526.',
    place: /Narsingi|Manchirevula/,
  },
  {
    slug: 'apartments-in-kondapur',
    group: 'area',
    label: 'Apartments in Kondapur and HITEC City',
    h1: 'Apartments in Kondapur and <em>HITEC City.</em>',
    title: 'Apartments in Kondapur & HITEC City, Hyderabad',
    description:
      'Compare apartments in Kondapur, HITEC City and Khanamet, Hyderabad: 2, 3 and 4 BHK projects with builders, sizes, completion dates and TS RERA numbers.',
    intro: 'Established neighbourhoods close to the HITEC City offices, Khanamet included.',
    about:
      'Kondapur, Khanamet and HITEC City are built-up areas, so schools, hospitals and shops are already there. We list fewer projects here than in Kokapet, but in a wider mix of 2, 3 and 4 BHK homes.',
    place: /Kondapur|HITEC City|Khanam/,
  },
  {
    slug: 'apartments-in-tellapur',
    group: 'area',
    label: 'Apartments in Tellapur and Gopanpally',
    h1: 'Apartments in Tellapur and <em>Gopanpally.</em>',
    title: 'Apartments in Tellapur & Gopanpally, Hyderabad',
    description:
      'Apartment projects in Tellapur and Gopanpally, west Hyderabad: 2, 3 and 4 BHK homes compared by builder, size, completion date and TS RERA number.',
    intro: 'Large communities on the western side of the city, near Nallagandla.',
    about:
      'Tellapur and Gopanpally lie west of the Financial District, around Nallagandla and close to the Outer Ring Road. The sites are large: Rajapushpa Imperia is on 24 acres, Aurelia on 12.5 and Vision Arsha on 11.',
    place: /Tellapur|Gopanpally/,
  },
  {
    slug: 'apartments-in-kukatpally',
    group: 'area',
    label: 'Apartments in Kukatpally and Miyapur',
    h1: 'Apartments in Kukatpally and <em>Miyapur.</em>',
    title: 'Apartments in Kukatpally, Miyapur & Moosapet, Hyderabad',
    description:
      'Compare new apartment projects around Kukatpally, Miyapur, Moosapet and Hydernagar in north-west Hyderabad: builders, BHK, sizes, completion and TS RERA numbers.',
    intro: 'North-west Hyderabad, along the metro’s Red Line, with Moosapet and Hydernagar.',
    about:
      'These neighbourhoods run along the Mumbai Highway and the Red Line of the metro, which starts at Miyapur. They suit buyers who want the metro and an established area more than a new district.',
    place: /Kukatpally|Miyapur|Moosapet|Hydernagar/,
  },
  {
    slug: 'new-projects-in-west-hyderabad',
    group: 'area',
    label: 'New projects in West Hyderabad',
    h1: 'New projects in <em>West Hyderabad.</em>',
    title: 'New Projects in West Hyderabad: Launches & Upcoming Homes',
    description:
      'New launch and under-construction projects in West Hyderabad, from Kokapet and the Financial District to Kondapur, Tellapur and Kollur, with sizes, completion and TS RERA.',
    intro: 'New launches and projects still being built, from Kondapur to Patancheru.',
    about:
      'By West Hyderabad we mean the side of the city around HITEC City, the Financial District and the western Outer Ring Road: Kokapet, Neopolis, Nanakramguda, Puppalaguda, Narsingi, Manchirevula, Kondapur, Tellapur, Gopanpally, Miyapur, Kollur and Patancheru. Finished projects are left out: nothing on this page is ready to move into yet.',
    place:
      /Kokapet|Neopolis|Financial District|Nanakramguda|Puppalaguda|Narsingi|Manchirevula|Kondapur|HITEC City|Khanam|Tellapur|Gopanpally|Miyapur|Hydernagar|Kollur|Patancheru|Patighanpur/,
    pick: 'building',
    types: ['apartments', 'villas'],
  },
  {
    slug: 'new-launch-projects-in-kokapet',
    group: 'area',
    label: 'New launch projects in Kokapet',
    h1: 'New launch projects in <em>Kokapet.</em>',
    title: 'New Launch Projects in Kokapet & Neopolis, Hyderabad',
    description:
      'New launch and early-stage apartments in Kokapet and Neopolis, Hyderabad, compared by builder, BHK, size, number of floors, completion date and TS RERA number.',
    intro: 'The newest towers in Kokapet and Neopolis, compared in one place.',
    about:
      'Most of the early-stage projects we list in Kokapet are in Neopolis, often on neighbouring plots. Ask what is planned on the plots around the tower you like, because it decides which views stay open.',
    place: /Kokapet|Neopolis/,
    pick: 'early',
  },
  {
    slug: 'new-launch-projects-in-financial-district',
    group: 'area',
    label: 'New launch projects in Financial District',
    h1: 'New launch projects around the <em>Financial District.</em>',
    title: 'New Launch Projects in Financial District & Puppalaguda',
    description:
      'New launch and early-stage apartments in the Financial District, Nanakramguda and Puppalaguda, Hyderabad: builders, BHK, sizes, completion dates and TS RERA numbers.',
    intro: 'Early-stage projects in the Financial District and Puppalaguda, compared in one place.',
    about:
      'Most projects we list around the offices are already well under construction, so this is a short list. If you need a home sooner, compare it with the projects nearby that finish in 2027 and 2028.',
    place: /Financial District|Nanakramguda|Puppalaguda/,
    pick: 'early',
  },
  {
    slug: 'properties-in-rajendranagar',
    group: 'area',
    label: 'Properties in Rajendranagar and Bandlaguda',
    h1: 'Properties in Rajendranagar and <em>Bandlaguda.</em>',
    title: 'Rajendranagar & Bandlaguda Jagir Projects, Hyderabad',
    description:
      'Apartments and villas in Rajendranagar (Rajendra Nagar) and Bandlaguda Jagir, Hyderabad, compared by builder, BHK, size, completion and TS RERA number.',
    intro: 'Apartments and villas on the south-western side of the city.',
    about:
      'Rajendranagar and Bandlaguda Jagir lie south of the Financial District, on the way to the airport. The choice is small but wide: a finished apartment community, a new high-rise project and a villa community that is launching soon.',
    place: /Rajendra ?[Nn]agar|Bandlaguda/,
    types: ['apartments', 'villas'],
  },

  /* ---------- sizes ---------- */
  {
    slug: '2-bhk-apartments',
    group: 'size',
    label: '2 BHK apartments',
    h1: '2 BHK apartments in <em>Hyderabad.</em>',
    title: '2 BHK Apartments in Hyderabad: Premium Projects Compared',
    description:
      'Premium projects with 2 BHK and 2.5 BHK apartments in Hyderabad, compared by area, builder, size, completion date and TS RERA number.',
    intro: 'Gated high-rise projects that still offer a 2 or 2.5 BHK plan.',
    about:
      'Most projects we list start at 3 BHK, so those with a 2 BHK plan are a shorter list. The size ranges in the table cover the whole project; the 2 BHK homes are at the lower end.',
    bhk: 2,
  },
  {
    slug: '3-bhk-apartments',
    group: 'size',
    label: '3 BHK apartments',
    h1: '3 BHK apartments in <em>Hyderabad.</em>',
    title: '3 BHK Luxury Apartments in Hyderabad: Compare Projects',
    description:
      'Compare 3 BHK luxury apartments in Hyderabad across Kokapet, Financial District, Kondapur, Tellapur and more, with sizes, completion dates and TS RERA numbers.',
    intro: 'Compared across the city, from Kokapet to Kukatpally.',
    about:
      'Two homes sold as 3 BHK can differ by more than a thousand square feet. Compare the square feet, the number of homes on a floor and the balconies before you compare the price.',
    bhk: 3,
  },
  {
    slug: '4-bhk-apartments',
    group: 'size',
    label: '4 BHK apartments',
    h1: 'Luxury 4 BHK apartments in <em>Hyderabad.</em>',
    title: 'Luxury 4 BHK Apartments in Hyderabad: Compare Projects',
    description:
      'Luxury 4 BHK apartments and sky homes in Hyderabad, compared by area, builder, size, completion date and TS RERA number, with floor plans for each project.',
    intro: 'Family homes and sky residences with four bedrooms, across the city.',
    about:
      'A 4 BHK can be a large family flat or a whole floor of a tower. The table shows the size range of each project, so you can see quickly which kind it is.',
    bhk: 4,
  },
  {
    slug: '5-bhk-apartments',
    group: 'size',
    label: '5 BHK apartments',
    h1: '5 BHK apartments in <em>Hyderabad.</em>',
    title: '5 & 6 BHK Apartments in Hyderabad: Luxury Residences',
    description:
      'The Hyderabad projects with 5 BHK and 6 BHK apartments: large luxury residences compared by area, builder, size, completion date and TS RERA number.',
    intro: 'The largest apartment plans on our list, for bigger and joint families.',
    about:
      'Only a few projects on our list go to five bedrooms or more. Ask early which floors and facings are still available.',
    bhk: 5,
  },
  {
    slug: '4-bhk-apartments-in-kokapet',
    group: 'size',
    label: 'Luxury 4 BHK apartments in Kokapet',
    h1: 'Luxury 4 BHK apartments in <em>Kokapet.</em>',
    title: 'Luxury 4 BHK Apartments in Kokapet & Neopolis',
    description:
      'Kokapet and Neopolis projects with 4 BHK apartments and sizes from 3,000 sft: compare builder, size, number of floors, completion date and TS RERA number.',
    intro: 'Kokapet projects with 4 BHK homes, where even the smallest plan is 3,000 sft or more.',
    about:
      'Many Kokapet projects have a 4 BHK plan, but in some it is one of the few large homes among smaller ones. This page leaves those out and keeps to projects planned around large homes.',
    place: /Kokapet/,
    bhk: 4,
    pick: 'large',
  },
  {
    slug: '3-bhk-apartments-in-kokapet',
    group: 'size',
    label: '3 BHK apartments in Kokapet',
    h1: '3 BHK apartments in <em>Kokapet.</em>',
    title: '3 BHK Apartments in Kokapet, Hyderabad: Sizes & RERA',
    description:
      'Compare Kokapet and Neopolis projects that have 3 BHK apartments: builder, size range, number of floors, completion date and TS RERA number, side by side.',
    intro: 'The Kokapet and Neopolis projects that have a 3 BHK plan.',
    about:
      'A 3 BHK in Kokapet can be under 2,000 sft or over 3,000. The table shows the size range of each project; the 3 BHK homes are usually at the lower end of it.',
    place: /Kokapet/,
    bhk: 3,
  },
  {
    slug: '4-bhk-apartments-in-financial-district',
    group: 'size',
    label: '4 BHK apartments in Financial District',
    h1: '4 BHK apartments around the <em>Financial District.</em>',
    title: '4 BHK Apartments in Financial District & Puppalaguda',
    description:
      'Luxury 4 BHK apartments in the Financial District, Nanakramguda and Puppalaguda, Hyderabad, compared by builder, size, completion date and TS RERA number.',
    intro: 'Four-bedroom homes in the Financial District, Nanakramguda and Puppalaguda.',
    about:
      'These three areas are next to one another, so buyers usually compare them together. They hold some of the largest apartments on our list, including projects with only one kind of home, the 4 BHK.',
    place: /Financial District|Nanakramguda|Puppalaguda/,
    bhk: 4,
  },
  {
    slug: '3-bhk-apartments-in-financial-district',
    group: 'size',
    label: '3 BHK apartments in Financial District',
    h1: '3 BHK apartments around the <em>Financial District.</em>',
    title: '3 BHK Apartments in Financial District & Puppalaguda',
    description:
      '3 BHK apartments in the Financial District, Nanakramguda and Puppalaguda, Hyderabad, compared by builder, size, completion date and TS RERA number.',
    intro: 'Three-bedroom homes close to the offices of the Financial District.',
    about:
      'Fewer projects here offer a 3 BHK than a 4 BHK, and the sizes differ widely. If you work in the Financial District and want a smaller home, start with this list.',
    place: /Financial District|Nanakramguda|Puppalaguda/,
    bhk: 3,
  },

  /* ---------- budget and type ---------- */
  {
    slug: 'elite-properties',
    group: 'need',
    label: 'Elite and ultra-luxury properties',
    h1: 'Elite properties in <em>Hyderabad.</em>',
    title: 'Elite Properties in Hyderabad: Ultra-Luxury Homes ₹6 Cr+',
    description:
      'Elite and ultra-luxury properties in Hyderabad: apartments, sky villas and villas advertised from ₹6 crore upwards, compared by area, builder, size and TS RERA number.',
    intro: 'Ultra-luxury apartments, sky villas and villas advertised from ₹6 crore upwards.',
    about:
      'These are the projects where even the lowest advertised price is ₹6 crore or more. At this level, compare what you share as well as what you own: homes on a floor, lifts, parking bays and the yearly maintenance.',
    note: 'Based on advertised prices seen on property portals on 22 December 2026, not confirmed by the developers. Projects without a published price are left out: ask us for the rest.',
    pick: 'elite',
    types: ['apartments', 'villas'],
  },
  {
    slug: 'luxury-properties',
    group: 'need',
    label: 'Luxury properties',
    h1: 'Luxury properties in <em>Hyderabad.</em>',
    title: 'Luxury Properties in Hyderabad: Apartments & Villas',
    description:
      'Luxury properties in Hyderabad: apartments and villas with sizes from 3,000 sft upwards, compared by area, builder, completion and TS RERA number.',
    intro: 'Apartments and villas with sizes that start at 3,000 sft or more.',
    about:
      '“Luxury” is on every brochure, so we use a plain test for this page: the published sizes of the project start at 3,000 sft or more. That leaves projects planned around large homes.',
    pick: 'large',
    types: ['apartments', 'villas'],
  },
  {
    slug: 'high-rise-apartments',
    group: 'need',
    label: 'High-rise apartments',
    h1: 'High-rise apartments in <em>Hyderabad.</em>',
    title: 'High-Rise Apartments in Hyderabad: 35 Floors and Above',
    description:
      'The tallest residential projects on our list: high-rise apartments in Hyderabad with towers of 35 floors or more, compared by floors, area, size, completion and TS RERA number.',
    intro: 'Projects with towers of 35 floors or more, tallest first.',
    about:
      'Height changes daily life in a building: ask how many lifts serve each floor, how many homes share a landing, and how the lower floors are priced against the higher ones. The number of floors here is as published by each developer.',
    pick: 'tall',
  },
  {
    slug: 'sky-villas',
    group: 'need',
    label: 'Sky villas and sky mansions',
    h1: 'Sky villas in <em>Hyderabad.</em>',
    title: 'Sky Villas in Hyderabad: Apartments of 5,000 sft and Above',
    description:
      'Sky villas and sky mansions in Hyderabad: apartments of 5,000 sft and above, some with one home a floor, compared by area, builder, size and TS RERA number.',
    intro: 'Apartments the size of a villa: 5,000 sft and above, some with a floor to themselves.',
    about:
      'A sky villa has no fixed legal meaning. We list projects whose published sizes start at 5,000 sft or more. Check whether the home has its own lift lobby, how high the ceilings are and what the maintenance will be on a home this size.',
    pick: 'sky',
  },
  {
    slug: 'properties-under-5-crore',
    group: 'need',
    label: 'Properties under ₹5 crore',
    h1: 'Properties under <em>₹5 crore.</em>',
    title: 'Properties Under ₹5 Crore in Hyderabad: Flats & Villas',
    description:
      'Luxury flats and villas in Hyderabad with homes advertised under ₹5 crore, compared by area, builder, BHK, size and TS RERA number. Ask us for the current price list.',
    intro: 'Projects with at least one home advertised below ₹5 crore.',
    about:
      'A project is on this page when its lowest advertised price was below ₹5 crore the last time we checked. Larger homes in the same project can cost more. Taxes, registration, parking and floor-rise charges are usually extra, so ask for the full cost sheet.',
    note: 'Based on advertised prices seen on property portals on 22 December 2026, not confirmed by the developers. Projects without a published price are left out, so this is not every option in this budget: ask us for the rest.',
    pick: 'under5',
    types: ['apartments', 'villas'],
  },
  {
    slug: 'ready-to-move-apartments',
    group: 'need',
    label: 'Ready to move apartments',
    h1: 'Ready to move, or <em>nearly there.</em>',
    title: 'Ready to Move Apartments in Hyderabad: Luxury Projects',
    description:
      'Luxury apartments in Hyderabad that are completed or whose published completion date has passed, compared by area, builder, size and TS RERA number.',
    intro: 'Completed projects, and those whose published completion date has already passed.',
    about:
      'A completion date is not the same as a home you can move into. Before you book, ask to see the occupancy certificate for your tower. GST does not apply to a home sold after the completion certificate is issued, which can change the total price.',
    pick: 'ready',
  },
  {
    slug: 'apartments-ready-in-2027',
    group: 'need',
    label: 'Apartments ready in 2027',
    h1: 'Apartments ready in <em>2027.</em>',
    title: 'Apartments With Possession in 2027, Hyderabad',
    description:
      'Under-construction apartments in Hyderabad with a published completion date in 2027, compared by area, builder, BHK, size and TS RERA number.',
    intro: 'Under construction now, with a published completion date in 2027.',
    about:
      'By this stage the towers can be visited, so you can judge the real view, light and build quality. Dates can move: check the project’s TS RERA page for any extension, and ask when your own tower will be handed over.',
    pick: 'in2027',
  },
  {
    slug: 'new-launch-apartments',
    group: 'need',
    label: 'New launch projects',
    h1: 'New launch projects in <em>Hyderabad.</em>',
    title: 'New Launch & Prelaunch Projects in Hyderabad',
    description:
      'New launch and prelaunch projects in Hyderabad in one place: apartments and villas compared by area, builder, BHK, size, completion date and TS RERA number.',
    intro: 'New launches and prelaunch projects, apartments and villas, all in one place.',
    about:
      'New launches are registered with TS RERA and complete in 2030 or later, or launched recently. Prelaunch projects have no TS RERA number yet. Buying early usually means more choice of floor and facing, and a longer wait. Check the project’s own TS RERA page before you pay a booking amount. A project without a TS RERA number cannot take bookings yet.',
    pick: 'early',
    types: ['apartments', 'villas'],
    tabs: true,
  },

  /* ---------- builders ---------- */
  {
    slug: 'rajapushpa-projects',
    group: 'builder',
    label: 'Rajapushpa projects',
    h1: 'Rajapushpa projects in <em>Hyderabad.</em>',
    title: 'Rajapushpa Projects in Hyderabad: Compare All We List',
    description:
      'Rajapushpa Properties apartments in Hyderabad compared: Skyra, Infina, Aurelia, Pristinia, Provincia and Imperia, with BHK, sizes, completion dates and TS RERA numbers.',
    intro: 'Skyra, Infina, Aurelia, Pristinia, Provincia and Imperia, side by side.',
    about:
      'The names are easy to mix up, and the projects are not alike: they are in different areas, and range from 2 BHK homes in large communities to 3 and 4 BHK homes only.',
    builder: /Rajapushpa/,
  },
  {
    slug: 'raghava-projects',
    group: 'builder',
    label: 'Raghava projects',
    h1: 'Raghava projects in <em>Hyderabad.</em>',
    title: 'Raghava Projects in Hyderabad: CINQ, LINQ, Nova & Sage',
    description:
      'Compare Raghava projects in Hyderabad: CINQ and Nova in the Financial District, LINQ in Kokapet and Sage villas in Kollur, with sizes, completion and TS RERA numbers.',
    intro: 'CINQ, LINQ and Nova apartments, and the Sage villas in Kollur.',
    about:
      'The four projects suit different buyers: CINQ is 4 BHK only, LINQ and Nova are 3 BHK, and Sage is a community of triplex villas.',
    builder: /Raghava(?!ndra)/,
    types: ['apartments', 'villas'],
  },
  {
    slug: 'dsr-projects',
    group: 'builder',
    label: 'DSR projects',
    h1: 'DSR projects in <em>Hyderabad.</em>',
    title: 'DSR Projects in Hyderabad: Valar, Skymarq, Ciel & W',
    description:
      'Compare DSR projects in Hyderabad: DSR Valar in Kokapet, Skymarq in Puppalaguda, Ciel in Gopanpally and W in Kondapur, with sizes, completion and TS RERA numbers.',
    intro: 'Valar, Skymarq, Ciel and W, in four different parts of the city.',
    about:
      'The DSR name appears on projects registered by different DSR companies. The table shows the company and TS RERA number for each, which is what your agreement should match.',
    builder: /DSR/,
  },
  {
    slug: 'godrej-projects',
    group: 'builder',
    label: 'Godrej projects',
    h1: 'Godrej projects in <em>Hyderabad.</em>',
    title: 'Godrej Properties in Hyderabad: Projects Compared',
    description:
      'Compare Godrej Properties projects in Hyderabad: Epoque in Neopolis, Regal Pavilion in Rajendranagar and Brooklyn Avenue in Kukatpally, with sizes and TS RERA numbers.',
    intro: 'Epoque, Regal Pavilion and Brooklyn Avenue, in three corners of Hyderabad.',
    about:
      'The three are far apart: Epoque is in Neopolis on the western side, Regal Pavilion is in the south towards the airport, and Brooklyn Avenue is in Kukatpally in the north-west.',
    builder: /Godrej/,
  },
  {
    slug: 'myscape-projects',
    group: 'builder',
    label: 'Myscape projects',
    h1: 'Myscape projects in <em>Hyderabad.</em>',
    title: 'Myscape Projects in Hyderabad: YOO, Otomo & Loft',
    description:
      'Compare Myscape Properties projects in Hyderabad: YOO, Otomo, Loft and Isle of Sky. All 4 BHK homes above 4,700 sft, with completion dates and TS RERA numbers.',
    intro: 'YOO, Otomo, Loft and Isle of Sky: 4 BHK homes only.',
    about:
      'Every Myscape project on our list has only 4 BHK homes, and the buildings are small: Loft has 36 homes, Otomo 46 and YOO 99, one to a floor.',
    builder: /Myscape/,
  },
  {
    slug: 'sri-sreenivasa-projects',
    group: 'builder',
    label: 'Sri Sreenivasa projects',
    h1: 'Sri Sreenivasa projects in <em>Hyderabad.</em>',
    title: 'Sri Sreenivasa Projects in Hyderabad: Fortune & Marquise',
    description:
      'Compare Sri Sreenivasa projects in Hyderabad: Fortune One, Fortune Sonthalia Sky Villas, Fortune Suraj Bhan Grande and The Marquise, with sizes and TS RERA numbers.',
    intro: 'The Fortune projects and The Marquise, in Kokapet and Banjara Hills.',
    about:
      'Three of the four are in Kokapet; Fortune One is the finished one, on Road No. 12 in Banjara Hills. They were registered by two companies, Sri Sreenivasa Constructions and Sri Sreenivasa Infra.',
    builder: /Sri Sreenivasa/,
  },
  {
    slug: 'auro-realty-projects',
    group: 'builder',
    label: 'Auro Realty projects',
    h1: 'Auro Realty projects in <em>Hyderabad.</em>',
    title: 'Auro Realty Projects in Hyderabad: Kohinoor, Regent, Pearl',
    description:
      'Compare Auro Realty projects in Hyderabad: Kohinoor in HITEC City, The Regent in Kondapur and The Pearl in Khanamet, with BHK, sizes, completion and TS RERA numbers.',
    intro: 'Kohinoor, The Regent and The Pearl, all around HITEC City.',
    about:
      'The three are close to one another but very different in size: Kohinoor starts with 2 BHK homes, The Regent is 3 BHK only, and The Pearl has 4 BHK homes above 5,000 sft.',
    builder: /Auro Realty/,
  },
];

export const collectionHref = (slug) => `/hyderabad/${slug}`;
