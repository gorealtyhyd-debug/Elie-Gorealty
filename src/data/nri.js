/* The words and pictures on the NRI Connect page (sections/nri/NriContent.jsx). */

const nri = (name) => `/assets/img/gorealty-hyderabad-nri-${name}.webp`;
const luxury = (name) => `/assets/img/gorealty-hyderabad-luxury-${name}.webp`;

/** Cities a visitor can choose. The first one is used when their own time zone is not in the list. */
export const nriCities = [
  ['New York', 'America/New_York'],
  ['Dallas', 'America/Chicago'],
  ['San Francisco', 'America/Los_Angeles'],
  ['Toronto', 'America/Toronto'],
  ['London', 'Europe/London'],
  ['Dubai', 'Asia/Dubai'],
  ['Singapore', 'Asia/Singapore'],
  ['Sydney', 'Australia/Sydney'],
];

/** The two pictures inside the word HOME: a day picture in HO, an evening picture in ME. */
export const nriHero = { day: luxury('modern-villa-with-pool'), evening: luxury('villa-infinity-pool-at-dusk') };

/** The four circles of the Overview, clockwise from the top. `d` is the icon. */
export const nriHelp = [
  {
    href: '#how-it-works',
    title: 'Guidance',
    text: 'One advisor from the first call to the keys, and after.',
    points: 'Budget and area · Shortlist · Price talks',
    img: luxury('living-and-dining-with-chandelier'),
    d: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z',
  },
  {
    href: '#virtual-tours',
    title: 'Virtual tours',
    text: 'See the site, the view and the home live on video.',
    points: 'Live site visit · 3D walkthrough · The area around it',
    img: '/assets/projects/myscape-otomo/gallery/myscape-otomo-apartments-financial-district-patio-sky-garden.webp',
    d: 'M3 8.500A2.5 2.5 0 0 1 5.5 6H13a2.5 2.5 0 0 1 2.5 2.500v7A2.5 2.5 0 0 1 13 18H5.500A2.5 2.5 0 0 1 3 15.500zM15.5 10.800l5.5-3v8.400l-5.5-3',
  },
  {
    href: '#documentation',
    title: 'Documentation',
    text: 'We prepare, check and follow up the paperwork.',
    points: 'RERA checks · Agreement · Registration',
    img: nri('power-of-attorney-letter'),
    d: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',
  },
  {
    href: '#webinars',
    title: 'Webinars',
    text: 'Live sessions, on the day and time you choose.',
    points: 'Any date · Any time · Your questions',
    img: '/assets/projects/fortune-sonthalia-sky-villas/gallery/fortune-sonthalia-sky-villas-apartments-kokapet-photo.webp',
    d: 'M3 4h18v12H3zM12 16v4M8 20h8M10.3 7.600v4.800l4-2.400z',
  },
];

/** Each step: what GoRealty does, what the buyer does, and its picture (`at` is the part of the picture to keep in view). */
export const nriSteps = [
  {
    title: 'Tell us what you want',
    we: 'We give you one advisor, who stays until the end.',
    you: 'Share your budget, area and timeline on a call.',
    img: nri('couple-planning-a-home-on-a-laptop'),
    at: '50% 40%',
  },
  {
    title: 'Get a shortlist',
    we: 'We send projects that fit, with prices, plans and RERA details.',
    you: 'Compare the homes at your own pace.',
    img: '/assets/projects/raghava-linq/gallery/raghava-linq-apartments-kokapet-the-four-towers-at-dusk.webp',
    at: '50% 40%',
  },
  {
    title: 'Visit on video',
    we: 'We walk through the site and the model home live.',
    you: 'Join from your phone and ask to see anything.',
    img: nri('couple-on-a-live-video-tour'),
    at: '50% 30%',
  },
  {
    title: 'Check and negotiate',
    we: 'We check title, approvals and RERA, then negotiate the price.',
    you: 'Choose the home you like.',
    img: nri('checking-property-papers'),
    at: '40% 60%',
  },
  {
    title: 'Book it',
    we: 'We go through the agreement and coordinate your home loan.',
    you: 'Pay the builder from your NRE or NRO account.',
    img: nri('couple-reading-the-sale-agreement'),
    at: '50% 30%',
  },
  {
    title: 'Register it',
    we: 'We arrange the documents, stamp duty and appointment.',
    you: 'Sign in person, or through a Power of Attorney.',
    img: nri('signing-property-documents'),
    at: '50% 50%',
  },
  {
    title: 'Take the keys',
    we: 'We inspect the home, then help with interiors and tenants.',
    you: 'Move in, rent it out or hold it.',
    img: nri('front-door-of-a-new-home'),
    at: '50% 60%',
  },
];

/** The video call: the home on the big screen, and the people who joined. */
export const nriCall = {
  home: luxury('double-height-living-room-interior'),
  quote: '“Amma, do you like this living room?”',
  people: [
    { name: 'You, in Dallas', zone: 'America/Chicago', img: nri('buyer-on-a-video-call'), at: '74% 40%' },
    { name: 'Parents, in home town', zone: 'Asia/Kolkata', img: nri('parents-in-their-home-town'), at: '42% 30%' },
  ],
};

/** The six papers of the Documentation fan. */
export const nriPapers = [
  {
    tag: 'Before you pay',
    title: 'RERA and title checks',
    text: 'We check the project, the land and the approvals.',
    img: nri('checking-property-papers'),
    at: '45% 60%',
  },
  {
    tag: 'Read with you',
    title: 'Sale agreement',
    text: 'We go through every clause with you before you sign.',
    img: nri('signing-property-documents'),
    at: '40% 50%',
  },
  {
    tag: 'Sign from abroad',
    title: 'Power of Attorney',
    text: 'For signing in India while you stay abroad.',
    img: nri('power-of-attorney-letter'),
    at: '50% 50%',
  },
  {
    tag: 'Followed up',
    title: 'Home loan papers',
    text: 'We take your file to the bank and follow it up.',
    img: nri('couple-reading-the-sale-agreement'),
    at: '45% 35%',
  },
  {
    tag: 'In your name',
    title: 'Registration',
    text: 'We arrange stamp duty, documents and the appointment.',
    img: nri('signing-registration-papers'),
    at: '50% 70%',
  },
  {
    tag: 'Inspected first',
    title: 'Handover',
    text: 'We inspect the home before you take the keys.',
    img: nri('front-door-of-a-new-home'),
    at: '55% 55%',
  },
];

export const nriWebinarPhoto = luxury('residential-towers-at-dusk');
export const nriConnectPhoto =
  '/assets/projects/urbanrise-paradise-on-earth/gallery/urbanrise-paradise-on-earth-villas-kothur-villas-at-sunset.webp';
