/* HNI Connect page: every word and picture on it, apart from the two forms' behaviour. */
export const hniPath = '/elite-hni-ultrahni-private-client-advisory';
export const hniTitle = 'Elite HNI & Ultra HNI Private Advisory Access';

export const photos = {
  hero: '/assets/img/gorealty-hyderabad-hni-grand-staircase-by-candlelight.webp',
  talk: '/assets/img/gorealty-hyderabad-investor-discussing-a-goal.webp',
  sale: '/assets/img/gorealty-hyderabad-hni-glass-residence-at-dusk.webp',
  acquire: '/assets/img/gorealty-hyderabad-property-advisory-living-room-with-a-view.webp',
  library: '/assets/img/gorealty-hyderabad-hni-meeting-library.webp',
  owners: '/assets/img/gorealty-hyderabad-nri-parents-in-their-home-town.webp',
  buyers: '/assets/img/gorealty-hyderabad-hni-couple-looking-for-a-home.webp',
  end: '/assets/img/gorealty-hyderabad-hni-stone-villa-with-pool-at-dusk.webp',
};

export const principles = [
  ['Private conversations', 'Every engagement begins with understanding your requirements, on your terms.'],
  ['Curated opportunities', 'A few carefully chosen introductions, never a catalogue.'],
  ['Personal attention', 'One relationship that understands your preferences from the first meeting to the last.'],
];

export const services = [
  {
    kind: 'sale',
    who: 'For owners of exceptional residences',
    title: 'Private Property Sales',
    text: 'We present your property to a carefully identified audience, and respect the level of exposure you prefer.',
    points: [
      'Selective buyer outreach',
      'Confidential property representation',
      'Personalised valuation and positioning',
      'Private property viewings',
      'End-to-end transaction assistance',
    ],
    button: 'I’m considering selling',
  },
  {
    kind: 'acquire',
    who: 'For those seeking an exceptional residence',
    title: 'Private Property Acquisition',
    text: 'Tell us what you are looking for. We curate opportunities around your lifestyle, locations and specifications.',
    points: [
      'Residences typically 5,000 to 10,000+ sq. ft.',
      'Premium apartments and penthouses',
      'Exclusive, privately represented properties',
      'Personalised property shortlisting',
      'Private inspections and meetings',
    ],
    button: 'I’m looking to acquire',
  },
];

/* `at` is the part of the picture to keep in view. */
export const promises = [
  {
    title: 'No unsolicited calls',
    text: 'We contact you only after you request a call or choose an appointment.',
    img: '/assets/img/gorealty-hyderabad-hni-gold-watch-face.webp',
  },
  {
    title: 'No unnecessary follow-ups',
    text: 'We respect your time and how you prefer to communicate.',
    img: '/assets/img/gorealty-hyderabad-hni-silver-tea-service.webp',
    at: '50% 40%',
  },
  {
    title: 'Confidential enquiries',
    text: 'Your details and requirements are handled in strict confidence.',
    img: '/assets/img/gorealty-hyderabad-nri-power-of-attorney-letter.webp',
  },
  {
    title: 'Controlled exposure',
    text: 'Your property is never advertised publicly without your authorisation.',
    img: '/assets/img/gorealty-hyderabad-hni-private-villa-entrance-at-night.webp',
    at: '50% 60%',
  },
  {
    title: 'Personal attention',
    text: 'One dedicated advisory representative handles your enquiry.',
    img: '/assets/img/gorealty-hyderabad-hni-dedicated-advisor.webp',
    at: '64% 25%',
  },
  {
    title: 'Private consultations',
    text: 'Your requirements are discussed in a discreet, appointment-only setting.',
    img: '/assets/img/gorealty-hyderabad-hni-private-consultation-room.webp',
    at: '50% 55%',
  },
];

export const steps = [
  {
    title: 'Share your interest',
    text: 'Tell us whether you are considering a sale or exploring an acquisition.',
    img: '/assets/img/gorealty-hyderabad-hni-pen-and-notebook.webp',
    at: '60% 60%',
  },
  {
    title: 'Choose your time',
    text: 'Select a date and time for a private conversation, or ask to meet in person.',
    img: '/assets/img/gorealty-hyderabad-hni-gold-watch-face.webp',
  },
  {
    title: 'We connect',
    text: 'Our representative contacts you only within the window you authorised.',
    img: '/assets/img/gorealty-hyderabad-investor-discussing-a-goal.webp',
    at: '50% 40%',
  },
  {
    title: 'A personal advisory',
    text: 'We understand your objectives and shape our approach around them.',
    img: '/assets/img/gorealty-hyderabad-investor-handshake-on-a-purchase.webp',
  },
];

export const rooms = [
  {
    title: 'The library',
    text: 'For quiet thought',
    img: '/assets/img/gorealty-hyderabad-hni-meeting-library.webp',
    at: '30% 50%',
  },
  {
    title: 'The round table',
    text: 'For a family',
    img: '/assets/img/gorealty-hyderabad-hni-meeting-round-table.webp',
    at: '50% 60%',
  },
  {
    title: 'The lounge',
    text: 'For an unhurried hour',
    img: '/assets/img/gorealty-hyderabad-hni-meeting-lounge.webp',
    at: '50% 60%',
  },
];

/* ---------- the two enquiries and the appointment ---------- */
const places = ['Jubilee Hills', 'Banjara Hills', 'Kokapet', 'Financial District', 'Gandipet', 'Another location'];
const types = ['Villa', 'Penthouse', 'Apartment', 'Independent house'];
const prices = ['₹5–7 crore', '₹7–10 crore', '₹10–15 crore', 'Above ₹15 crore'];
const timelines = ['Within 3 months', '3 to 6 months', '6 to 12 months', 'No fixed date'];

/* `label` is both the question and the name of the field in the CRM. A field without `options` is typed. */
export const enquiries = {
  sale: {
    choice: 'I am considering a sale',
    short: 'Private sale',
    title: 'Considering the sale of an exceptional property?',
    text: 'Share your property details privately. Our team will review them and connect with you only at your chosen time.',
    note: 'Indicative property category: ₹5 crore and above.',
    button: 'Request a private sales consultation',
    img: photos.sale,
    fields: [
      { label: 'Property location', options: places },
      { label: 'Property type', options: types },
      { label: 'Approximate built-up area', hint: '6,500 sq. ft.' },
      { label: 'Expected selling price', options: prices },
      { label: 'Preferred selling timeline', options: timelines, wide: true },
    ],
  },
  acquire: {
    choice: 'I am looking to acquire',
    short: 'Private acquisition',
    title: 'Looking for a residence beyond the ordinary?',
    text: 'Tell us what exceptional living means to you. We will curate opportunities aligned with your expectations.',
    button: 'Request a private acquisition consultation',
    img: photos.acquire,
    fields: [
      { label: 'Preferred locations', options: places },
      { label: 'Required area', options: ['5,000 sq. ft.', '6,000 sq. ft.', '8,000+ sq. ft.'] },
      { label: 'Property type', options: types },
      { label: 'Indicative budget', options: prices },
      { label: 'Preferred timeline', options: timelines },
      { label: 'Specific requirements', hint: 'Private lift, garden, study' },
    ],
  },
};

export const OTHER_TIME = 'Another time';
export const slots = ['10 AM – 12 PM', '12 PM – 2 PM', '2 PM – 4 PM', '4 PM – 6 PM', OTHER_TIME];
export const modes = ['Phone consultation', 'In-person meeting', 'Video consultation'];

export const consent =
  'I authorise the advisory team to contact me regarding this specific enquiry during my selected appointment window. I understand that my contact information and enquiry details will be treated confidentially and will not be used for unsolicited marketing communications.';
