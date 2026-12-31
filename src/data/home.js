/* Content of the home page. Edit the words here; the page sections read them. */

import { AREAS, BUDGETS, POSSESSION, SIZES, STATUS } from './filters';

/** Promises that scroll across the ribbon under the hero. */
export const ribbon = [
  'RERA-verified projects only',
  'Zero brokerage on most projects',
  'NRI desk in Dubai',
  'Registry-backed market data',
  'One relationship manager',
  'Site visits & virtual tours',
  'Home-loan assistance',
  'After-sales leasing & resale',
];

/** Property finder in the hero: the type tabs and the six menus. */
export const finderTabs = [
  { value: 'all', label: 'All' },
  { value: 'apartments', label: 'Apartments' },
  { value: 'villas', label: 'Villas' },
  { value: 'plots', label: 'Open plots' },
];
export const finderMenus = [
  {
    key: 'city',
    label: 'City',
    options: [
      ['all', 'All cities'],
      ['hyd', 'Hyderabad'],
    ],
  },
  {
    key: 'loc',
    label: 'Locality',
    options: [
      ['all', 'All localities'],
      ['Kokapet', 'Kokapet'],
      ['Financial District', 'Financial District'],
      ['Narsingi', 'Narsingi'],
      ['Puppalaguda', 'Puppalaguda'],
      ['Kondapur', 'Kondapur'],
      ['Khanammet', 'Khanammet'],
      ['Manchirevula', 'Manchirevula'],
      ['Kukatpally', 'Kukatpally'],
      ['Nanakramguda', 'Nanakramguda'],
      ['HITEC City', 'HITEC City'],
      ['Tellapur', 'Tellapur'],
      ['Gopanpally', 'Gopanpally'],
      ['Hydernagar', 'Hydernagar'],
      ['Miyapur', 'Miyapur'],
      ['Moosapet', 'Moosapet'],
      ['Bandlaguda Jagir', 'Bandlaguda Jagir'],
      ['Kothur', 'Kothur'],
      ['Rajendranagar', 'Rajendranagar'],
    ],
  },
  {
    key: 'unit',
    label: 'Unit type',
    options: [
      ['all', 'All sizes'],
      ['2', '2 BHK'],
      ['3', '3 BHK'],
      ['4', '4 BHK'],
      ['5', '5 BHK +'],
    ],
  },
  {
    key: 'status',
    label: 'Status',
    options: STATUS,
  },
  {
    key: 'budget',
    label: 'Budget',
    options: BUDGETS,
  },
  {
    key: 'poss',
    label: 'Possession',
    options: POSSESSION,
  },
];
/** The same menus for open plots: plot areas and plot sizes in place of the localities and BHKs. */
const PLOT_OPTIONS = { loc: { options: AREAS }, unit: { label: 'Plot size', options: SIZES } };
export const plotMenus = finderMenus.map((m) => ({ ...m, ...PLOT_OPTIONS[m.key] }));

/** Upcoming launches (cards under "Launching soon"). Each has its own page at /projects/[slug]. */
export const upcoming = [
  {
    name: 'Urbanrise Paradise on Earth',
    slug: 'urbanrise-paradise-on-earth',
    tag: 'Pre-launch',
    photo:
      '/assets/projects/urbanrise-paradise-on-earth/gallery/urbanrise-paradise-on-earth-villas-kothur-villas-at-sunset.webp',
    thumbs: [
      '/assets/projects/urbanrise-paradise-on-earth/gallery/urbanrise-paradise-on-earth-villas-kothur-corner-villa.webp',
      '/assets/projects/urbanrise-paradise-on-earth/gallery/urbanrise-paradise-on-earth-villas-kothur-the-lane.webp',
    ],
    gallery: 'https://urbanriseparadisevillas.in/',
    where: 'Kothur, off NH 44 · 18 km from RGI Airport',
    stats: [
      ['17', 'Acres'],
      ['140', 'G+2 villas'],
      ['4 BHK', 'Homes'],
      ['3,800–5,500', 'Sq ft'],
    ],
    price: '₹4 Cr onwards',
    possession: 'Possession May 2029',
  },
  {
    name: 'Urbanrise The Lifescape',
    slug: 'urbanrise-the-lifescape',
    tag: 'Launching',
    photo:
      '/assets/projects/urbanrise-the-lifescape/gallery/urbanrise-the-lifescape-villas-rajendra-nagar-villa-in-daylight.webp',
    thumbs: [
      '/assets/projects/urbanrise-the-lifescape/gallery/urbanrise-the-lifescape-villas-rajendra-nagar-villa-in-the-evening.webp',
      '/assets/projects/urbanrise-the-lifescape/gallery/urbanrise-the-lifescape-villas-rajendra-nagar-front-door.webp',
    ],
    gallery: 'https://urbanriserajendranagarvillas.in/',
    where: 'Rajendranagar (Sathamrai) · On the PVNR Expressway side',
    stats: [
      ['28', 'Acres'],
      ['228', 'G+2 villas'],
      ['4 & 5 BHK', 'Homes'],
      ['4,600–9,100', 'Sq ft'],
    ],
    price: '₹8 Cr onwards',
    possession: 'Possession on request',
  },
];

/** Builder partners on the logo wall. tone: "tall" for tall logos, "dk" for logos that need a dark tile. */
export const builders = [
  {
    name: 'Prestige Group',
    logo: '/assets/builders/prestige-builder-logo.svg',
    tone: 'tall',
  },
  {
    name: 'My Home Group',
    logo: '/assets/builders/myhome-builder-logo.svg',
    tone: 'dk',
  },
  {
    name: 'Aparna Constructions',
    logo: '/assets/builders/aparna-builder-logo.svg',
    tone: 'tall',
  },
  {
    name: 'Raghava Projects',
    logo: '/assets/builders/raghava-builder-logo.svg',
  },
  {
    name: 'DSR Group',
    logo: '/assets/builders/dsr-builder-logo-hyderabad-gorealty-partner.webp',
  },
  {
    name: 'Myscape',
    logo: '/assets/builders/myscape-builder-logo.svg',
    tone: 'dk',
  },
  {
    name: 'Auro Realty',
    logo: '/assets/builders/auro-builder-logo-hyderabad-gorealty-partner.webp',
  },
  {
    name: 'Sri Sreenivasa Infra',
    logo: '/assets/builders/sri-sreenivasa-builder-logo-hyderabad-gorealty-partner.webp',
  },
  {
    name: 'Vamsiram Builders',
    logo: '/assets/builders/vamsiram-builder-logo.svg',
  },
  {
    name: 'Meenakshi Group',
    logo: '/assets/builders/meenakshi-builder-logo-hyderabad-gorealty-partner.webp',
  },
  {
    name: 'Giridhari Homes',
    logo: '/assets/builders/giridhari-builder-logo.svg',
  },
  {
    name: 'Candeur Constructions',
    logo: '/assets/builders/candeur-builder-logo-hyderabad-gorealty-partner.webp',
    tone: 'dk',
  },
  {
    name: 'Alekhya Homes',
    logo: '/assets/builders/alekhya-builder-logo.svg',
  },
  {
    name: 'Raichandani Group',
    logo: '/assets/builders/raichandani-builder-logo-hyderabad-gorealty-partner.webp',
  },
  {
    name: 'SAS Infra',
    logo: '/assets/builders/sas-infra-builder-logo-hyderabad-gorealty-partner.webp',
  },
  {
    name: 'Western Constructions',
    logo: '/assets/builders/western-builder-logo-hyderabad-gorealty-partner.webp',
    tone: 'dk',
  },
  {
    name: 'Marvel Infra',
    logo: '/assets/builders/marvel-builder-logo.svg',
  },
  {
    name: 'Deepaditya Developers',
    logo: '/assets/builders/deepaditya-builder-logo-hyderabad-gorealty-partner.webp',
  },
];

/** Google reviews (date = review date, shown as "3 months ago"). */
export const reviews = [
  {
    name: 'Subramanya Mayur Vutukuri',
    profile: 'Local Guide · 18 reviews',
    date: '2026-02-25',
    project: 'Godrej Madison Avenue',
    text: 'I live in Canada and recently purchased a property in Godrej Madison Avenue, Kokapet with the help of GoRealty. Buying property from abroad can be stressful, but their team handled everything with complete transparency — virtual tours, pricing breakdowns, negotiation and documentation.',
  },
  {
    name: 'Pavan Chinna',
    profile: '5 reviews',
    date: '2026-11-20',
    project: 'Vasavi Atlantis',
    text: 'I recently purchased my flat at Vasavi Atlantis, Narsingi, with the assistance of GoRealty Property Hub. The entire team was friendly, professional, patient and supportive throughout the property-buying journey.',
  },
  {
    name: 'Pradeep Shankar Naidu',
    profile: 'Local Guide · 8 reviews',
    date: '2026-02-22',
    project: 'My Home APAS',
    text: 'They clearly explained the project highlights, future growth potential of Kokapet and pricing structure, and guided me through every detail with complete transparency. From builder agreement to possession support, the journey felt smooth and organised.',
  },
  {
    name: 'Deepika Reddy',
    profile: 'Local Guide · 2 reviews',
    date: '2026-03-24',
    project: 'GHR The Cascades',
    text: 'They guided me through every step of the process — from site visits to documentation — with complete transparency and patience. What I appreciated most was their honest advice and willingness to address all my queries without any pressure.',
  },
  {
    name: 'Mr Pranay',
    profile: '1 review · 3 photos',
    date: '2026-11-19',
    project: 'Rajapushpa Provincia',
    text: 'I’m really happy with my experience purchasing a flat at Rajapushpa Provincia through GoRealty Property Hub. The team answered all my questions, provided proper guidance and stayed connected until everything was completed.',
  },
  {
    name: 'Navinn Chakrvarti',
    profile: '9 reviews · 2 photos',
    date: '2026-02-20',
    project: 'Aparna Zenon',
    text: 'From property shortlisting to final negotiation and documentation, their team handled everything professionally. They helped me get the best possible deal and clearly explained pricing, floor rise, amenities and legal aspects.',
  },
  {
    name: 'Priyanka Gaddam',
    profile: '3 reviews · 1 photo',
    date: '2026-02-18',
    project: 'Neopolis',
    text: 'Had a great experience buying a property in Neopolis. The entire process was smooth, transparent and professionally handled from site visit to final booking, which gave me full confidence in my decision.',
  },
  {
    name: 'Rohith Chintham',
    profile: '1 review',
    date: '2026-11-18',
    project: 'Aparna Zenon',
    text: 'I had a really good experience buying my flat at Aparna Zenon. The team was friendly, patient and always ready to help. They explained everything clearly and guided me throughout the process without any pressure.',
  },
  {
    name: 'Bharath Kumar S',
    profile: '1 review · 1 photo',
    date: '2026-01-24',
    project: 'West Hyderabad',
    text: 'Best property consultants in Financial District & Kokapet. Their knowledge of OC, RERA, pricing and negotiation really helped us make a confident decision. Highly recommended for anyone searching for flats in West Hyderabad.',
  },
  {
    name: 'Manikanta Gandham',
    profile: '4 reviews · 2 photos',
    date: '2026-02-16',
    project: 'Rajapushpa Provincia',
    text: 'They understood the pricing dynamics well and helped close the deal smoothly and quickly. Clear communication, strong negotiation support and complete transparency throughout the process.',
  },
  {
    name: 'Silvarkar Arnold',
    profile: '13 reviews · 2 photos',
    date: '2026-02-14',
    project: 'Tellapur',
    text: 'Had a great experience with Team GoRealty during my property search in Tellapur — professional, transparent and very responsive throughout. They made the entire home-buying journey smooth and stress-free.',
  },
];
export const reviewSummary = {
  score: '4.9',
  count: 13,
  url: 'https://share.google/R4j8nfE5tbW2IFhWs',
  topics: [
    ['Professional team', 9],
    ['Honest advice', 4],
    ['Home buying experience', 3],
    ['Project details', 2],
  ],
};
/** Avatar colours, in turn. */
export const avatarColors = ['#1A73E8', '#D93025', '#188038', '#E37400', '#8430CE', '#12766B', '#C5221F', '#3949AB'];

/** Our journey: the ten steps, in four phases (from and to are step numbers, counted from 0). */
export const steps = [
  {
    phase: 'Discover',
    title: 'Understand your needs & budget',
    text: 'A detailed conversation on goals, locations, configuration, timelines and a comfortable budget.',
    receive: 'Requirement brief',
  },
  {
    phase: 'Discover',
    title: 'Market & investment analysis',
    text: 'Registry-backed price trends, absorption, infrastructure and rental yields for every micro-market.',
    receive: 'Micro-market report',
  },
  {
    phase: 'Discover',
    title: 'Curated property shortlist',
    text: 'Only projects that clear our filters on builder record, approvals, location and value.',
    receive: 'Handpicked shortlist',
  },
  {
    phase: 'Evaluate',
    title: 'Detailed presentation',
    text: 'Project, amenities and location side by side — layouts, specifications and true cost of ownership.',
    receive: 'Comparison deck',
  },
  {
    phase: 'Evaluate',
    title: 'Site visits & builder meetings',
    text: 'Escorted visits in Hyderabad or live virtual tours for NRIs, with access to developer leadership.',
    receive: 'In person or virtual',
  },
  {
    phase: 'Evaluate',
    title: 'Legal due diligence & RERA',
    text: 'Title, approvals, RERA registration and timelines checked independently before anything is signed.',
    receive: 'Verified checklist',
  },
  {
    phase: 'Secure',
    title: 'Negotiation & home-loan help',
    text: 'Best price, floor-rise and payment plan negotiated for you, with loan offers from leading banks.',
    receive: 'Best deal & loan sanction',
  },
  {
    phase: 'Secure',
    title: 'Booking & registration',
    text: 'Agreement review, documentation, stamp duty and SRO registration — with PoA support for NRIs.',
    receive: 'Registered sale deed',
  },
  {
    phase: 'Own',
    title: 'Snag inspection & handover',
    text: 'A professional snag inspection before handover, so the home is exactly as promised.',
    receive: 'Keys in hand',
  },
  {
    phase: 'Own',
    title: 'After-sales: lease, interiors, resale',
    text: 'Tenants, interiors and resale handled — for as long as you own.',
    receive: 'Lifetime support',
  },
];
export const phases = [
  {
    name: 'Discover',
    from: 0,
    to: 2,
    numeral: 'I',
  },
  {
    name: 'Evaluate',
    from: 3,
    to: 5,
    numeral: 'II',
  },
  {
    name: 'Secure',
    from: 6,
    to: 7,
    numeral: 'III',
  },
  {
    name: 'Own',
    from: 8,
    to: 9,
    numeral: 'IV',
  },
];

/** Choices in the enquiry form's "Interested in" menu. */
/** The choice that opens the Enquire now popup on "I'm an NRI" (used by the buttons on the NRI Connect page). */
export const nriInterest = 'Investing from abroad (NRI)';

/** The choice the popup opens with from the Commercial page, so the lead is easy to recognise in the CRM. */
export const commercialInterest = 'Commercial office advisory';

export const interests = [
  'Any premium project',
  'Prestige Clairemont',
  'CINQ',
  'The Art',
  'Villas',
  'Land parcels',
  nriInterest,
];
