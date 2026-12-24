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

/** The opening photo, on laptops and phones. */
export const nriHeroPhoto = nri('couple-on-a-live-video-tour');

/** The four services: the line at the foot of the opening (with `icon`), and the circles of the Overview, clockwise from the top. */
export const nriHelp = [
  {
    href: '#how-it-works',
    title: 'Guidance',
    icon: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z',
    text: 'One advisor from the first call to the keys, and after.',
    img: luxury('living-and-dining-with-chandelier'),
  },
  {
    href: '#virtual-tours',
    title: 'Virtual tours',
    icon: 'M3 6h12.5v12H3zM15.5 10.8l5.5-3v8.4l-5.5-3',
    text: 'See the site, the view and the home live on video.',
    img: '/assets/projects/myscape-otomo/gallery/myscape-otomo-apartments-financial-district-patio-sky-garden.webp',
  },
  {
    href: '#documentation',
    title: 'Documentation',
    icon: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',
    text: 'We prepare, check and follow up the paperwork.',
    img: nri('power-of-attorney-letter'),
  },
  {
    href: '#webinars',
    title: 'Webinars',
    icon: 'M3 4h18v12H3zM12 16v4M8 20h8M10.3 7.6v4.8l4-2.4z',
    text: 'Live sessions, on the day and time you choose.',
    img: '/assets/projects/fortune-sonthalia-sky-villas/gallery/fortune-sonthalia-sky-villas-apartments-kokapet-photo.webp',
  },
];

/** Each step: what GoRealty does, and its picture (`at` is the part of the picture to keep in view). */
export const nriSteps = [
  {
    title: 'Tell us what you want',
    we: 'We give you one advisor, who stays until the end.',
    img: nri('couple-planning-a-home-on-a-laptop'),
    at: '50% 40%',
  },
  {
    title: 'Get a shortlist',
    we: 'We send projects that fit, with prices, plans and RERA details.',
    img: '/assets/projects/raghava-linq/gallery/raghava-linq-apartments-kokapet-the-four-towers-at-dusk.webp',
    at: '50% 40%',
  },
  {
    title: 'Visit on video',
    we: 'We walk through the site and the model home live.',
    img: nri('couple-on-a-live-video-tour'),
    at: '50% 30%',
  },
  {
    title: 'Check and negotiate',
    we: 'We check title, approvals and RERA, then negotiate the price.',
    img: nri('checking-property-papers'),
    at: '40% 60%',
  },
  {
    title: 'Book it',
    we: 'We go through the agreement and coordinate your home loan.',
    img: nri('couple-reading-the-sale-agreement'),
    at: '50% 30%',
  },
  {
    title: 'Register it',
    we: 'We arrange the documents, stamp duty and appointment.',
    img: nri('signing-property-documents'),
    at: '50% 50%',
  },
  {
    title: 'Take the keys',
    we: 'We inspect the home, then help with interiors and tenants.',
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

/** Used only in the phone design: the evening villa behind Webinars and Get connected. */
export const nriPhone = {
  dusk: luxury('villa-infinity-pool-at-dusk'),
};

export const nriWebinarPhoto = luxury('living-room-with-garden-view');
export const nriConnectPhoto =
  '/assets/projects/urbanrise-paradise-on-earth/gallery/urbanrise-paradise-on-earth-villas-kothur-villas-at-sunset.webp';
