/* HNI Connect page: every word and picture on it, apart from the booking section's own. */
export const hniPath = '/elite-hni-ultrahni-private-client-advisory';
export const hniTitle = 'Elite HNI & Ultra HNI Private Advisory Access';

export const photos = {
  hero: '/assets/img/gorealty-hyderabad-luxury-courtyard-villa-with-pool.webp',
  /* the same photograph in navy, laid over its sides */
  heroNavy: '/assets/img/gorealty-hyderabad-hni-courtyard-villa-in-navy-light.webp',
  paper: '/assets/img/gorealty-hyderabad-hni-ivory-paper.webp',
  pen: '/assets/img/gorealty-hyderabad-hni-fountain-pen-nib.webp',
  sale: '/assets/img/gorealty-hyderabad-hni-glass-residence-at-dusk.webp',
  acquire: '/assets/img/gorealty-hyderabad-property-advisory-living-room-with-a-view.webp',
  note: '/assets/img/gorealty-hyderabad-hni-handwritten-private-note.webp',
  library: '/assets/img/gorealty-hyderabad-hni-meeting-library.webp',
  door: '/assets/img/gorealty-hyderabad-hni-navy-door.webp',
  knocker: '/assets/img/gorealty-hyderabad-hni-gold-door-knocker.webp',
  end: '/assets/img/gorealty-hyderabad-hni-stone-villa-with-pool-at-dusk.webp',
};

export const principles = [
  ['Preserve and grow wealth', 'Focused on wealth preservation, capital appreciation and long-term portfolio growth.'],
  [
    'Private and pre-launch access',
    'Access to private listings, pre-launch releases and invitation-only opportunities.',
  ],
  [
    'Buy and sell with insight',
    'Buying and selling luxury residential assets, supported by market intelligence and valuation expertise.',
  ],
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

export const promises = [
  {
    title: 'No unsolicited calls',
    text: 'We contact you only after you request a call or choose an appointment.',
  },
  {
    title: 'No unnecessary follow-ups',
    text: 'We respect your time and how you prefer to communicate.',
  },
  {
    title: 'Confidential enquiries',
    text: 'Your details and requirements are handled in strict confidence.',
  },
  {
    title: 'Controlled exposure',
    text: 'Your property is never advertised publicly without your authorisation.',
  },
  {
    title: 'Personal attention',
    text: 'One dedicated advisory representative handles your enquiry.',
  },
  {
    title: 'Private consultations',
    text: 'Your requirements are discussed in a discreet, appointment-only setting.',
  },
];

export const steps = [
  {
    title: 'Share your interest',
    text: 'Tell us whether you are considering a sale or exploring a property to own.',
    img: photos.note,
  },
  {
    title: 'Choose your time',
    text: 'Select a date and time for a private conversation, or ask to meet in person.',
    img: '/assets/img/gorealty-hyderabad-hni-veranda-chairs-by-the-pool.webp',
  },
  {
    title: 'We connect',
    text: 'Our expert property advisor contacts you only within the window you authorised.',
    img: '/assets/img/gorealty-hyderabad-hni-phone-face-down-beside-tea.webp',
  },
  {
    title: 'A personal advisory',
    text: 'We understand your objectives and shape our approach around them.',
    img: '/assets/img/gorealty-hyderabad-hni-private-advisory-conversation-at-dusk.webp',
  },
];

/* the GoRealty office; `key` places the tile and keeps the wall sign in view (site/hni.css) */
export const rooms = [
  {
    key: 'boardroom',
    title: 'The boardroom',
    text: 'For your family and advisers',
    img: '/assets/img/gorealty-hyderabad-hni-consultation-boardroom-ultra-hd.webp',
    alt: 'GoRealty boardroom in Hyderabad with a long table for eight and the GoRealty sign on the wall',
  },
  {
    key: 'meeting-room',
    title: 'The meeting room',
    text: 'For a private conversation',
    img: '/assets/img/gorealty-hyderabad-hni-consultation-meeting-room-ultra-hd.webp',
    alt: 'GoRealty private meeting room in Hyderabad with a table for four, a screen and the GoRealty sign',
  },
  {
    key: 'lounge',
    title: 'The lounge',
    text: 'For an unhurried first meeting',
    img: '/assets/img/gorealty-hyderabad-hni-consultation-lounge-ultra-hd.webp',
    alt: 'GoRealty lounge and reception in Hyderabad with red sofas and the GoRealty sign',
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
      { label: 'Preferred selling timeline', options: timelines },
      { label: 'Anything we should know', hint: 'Viewings, timing, privacy' },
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

export const consent =
  'I authorise the advisory team to contact me regarding this specific enquiry during my selected appointment window. I understand that my contact information and enquiry details will be treated confidentially and will not be used for unsolicited marketing communications.';
