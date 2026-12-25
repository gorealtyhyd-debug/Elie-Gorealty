/* The words and pictures of the Investor Desk page. The sums behind "3.6% and 2.5%" are in returnExample. */
const img = (name) => `/assets/img/gorealty-hyderabad-${name}.webp`;

export const deskInterest = 'Investor Desk';

export const deskPhotos = {
  hero: img('investor-meeting-above-new-york'),
  room: img('investor-desk-cream-marble-room'),
  panelled: img('investor-desk-panelled-room'),
  brochure: img('investor-villas-in-evening-sun'),
  bank: img('investor-hands-holding-a-house-key'),
  tray: img('investor-furnished-living-room'),
};

/** The home used as the example, and the first numbers in the calculator. Together they give 3.6% and 2.5%. */
export const returnExample = {
  price: 20000000,
  rent: 60000,
  registration: 7.5, // % of the price: the Telangana figure used on our FAQs page
  interiors: 1000000,
  emptyMonths: 1,
  upkeep: 105000,
};

export const owners = [
  {
    id: 'india',
    title: 'You live in India',
    line: 'You can visit. You still shouldn’t have to chase.',
    points: [
      'See the full cost and real return before the site visit',
      'Compare a ready home with one still being built',
      'Compare home loan offers from leading banks',
      'Get help with handover and interiors',
    ],
    cta: 'I live in India',
    img: img('investor-couple-at-home-in-india'),
    at: '62% 30%',
  },
  {
    id: 'abroad',
    title: 'You live abroad',
    line: 'You can’t drop by. So we do.',
    points: [
      'See every home live on video',
      'Sign through a Power of Attorney',
      'Have the home checked at handover',
      'Know the tax and bank steps before you buy',
    ],
    cta: 'I live abroad',
    img: img('investor-abroad-reading-a-report'),
    at: '80% 30%',
  },
];

export const refusals = [
  {
    title: 'The rent only works on paper',
    text: 'If homes nearby stand empty, a high rent figure means nothing.',
    img: img('investor-apartment-windows-at-night'),
  },
  {
    title: 'The papers aren’t clear',
    text: 'No RERA number or no clear title means no recommendation.',
    img: img('nri-signing-property-documents'),
  },
  {
    title: 'You’ll need the money soon',
    text: 'Property is slow to sell. Keep short-term money somewhere else.',
    img: img('investor-traveller-at-the-airport'),
    at: '46% 50%',
  },
  {
    title: 'The loan is too heavy',
    text: 'If one empty month would hurt, the loan is too big.',
    img: img('investor-reading-loan-charts'),
    at: '62% 40%',
  },
  {
    title: 'Nobody will want it next',
    text: 'If we can’t describe your future buyer, it isn’t an investment.',
    img: img('investor-new-apartment-balconies'),
  },
];

export const deskSteps = [
  {
    title: 'Choose your exit',
    text: 'Rent it out, sell it later or keep it for family. Your goal picks the property.',
    img: img('investor-discussing-a-goal'),
  },
  {
    title: 'Add up the whole cost',
    text: 'Price, registration, GST, interiors and upkeep in one sheet.',
    img: img('investor-reading-loan-charts'),
    at: '62% 40%',
  },
  {
    title: 'Test the rent',
    text: 'We check what similar homes nearby really rent for.',
    img: img('investor-couple-at-home-in-india'),
    at: '62% 40%',
  },
  {
    title: 'Check the papers',
    text: 'RERA, title, approvals and agreement, before you pay.',
    img: img('nri-checking-property-papers'),
  },
  {
    title: 'Buy it',
    text: 'We help with the price, loan, registration and snag check.',
    img: img('investor-handshake-on-a-purchase'),
  },
  {
    title: 'Take the keys',
    text: 'We inspect the home at handover, then help with interiors.',
    img: img('investor-handing-over-the-keys'),
  },
];

/** What we do after booking. GoRealty does not find tenants, collect rent or handle resale, so never list them here. */
export const care = [
  {
    title: 'Follow the build',
    text: 'We track the builder’s dates and remind you before each payment.',
    img: img('investor-new-apartment-balconies'),
  },
  {
    title: 'Register it',
    text: 'We arrange the documents, stamp duty and appointment.',
    img: img('nri-signing-property-documents'),
  },
  {
    title: 'Take the keys',
    text: 'We inspect the home and list what the builder must fix.',
    img: img('investor-handing-over-the-keys'),
  },
  {
    title: 'Visit the home',
    text: 'We look in, take photos and send them to you.',
    img: img('investor-apartment-ready-to-visit'),
  },
  {
    title: 'Fix what breaks',
    text: 'We get a quote, you approve it, we see it done.',
    img: img('investor-home-repair-spanner'),
    at: '100% 50%',
  },
  {
    title: 'Make it ready',
    text: 'We help with interiors, so the home is ready to live in.',
    img: img('investor-home-being-made-ready'),
  },
];

/** The four notes on the gold tree: top left, top right, lower left, lower right. */
export const journey = [
  {
    title: 'Money in',
    text: 'Pay by bank transfer from abroad, or from your NRE, NRO or FCNR account.',
    img: img('nri-buyer-on-a-video-call'),
    at: '100% 40%',
  },
  {
    title: 'Rent',
    text: 'Rent usually goes to your NRO account. Your tenant deducts tax before paying.',
    img: img('nri-couple-on-a-live-video-tour'),
    at: '50% 30%',
  },
  {
    title: 'Sale',
    text: 'Your buyer deducts tax too. Applying early for a lower-tax certificate can reduce it.',
    img: img('investor-sale-agreed-with-a-handshake'),
  },
  {
    title: 'Money home',
    text: 'After tax, up to USD 1 million a financial year can go abroad from your NRO account.',
    img: img('investor-family-together-in-india'),
    at: '50% 30%',
  },
];
