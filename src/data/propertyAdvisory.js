/* The words and pictures of the Property Advisory page. */
import { collectionBySlug } from '@/lib/collections';
import { listings } from './listings';

const img = (name) => `/assets/img/gorealty-hyderabad-${name}.webp`;

export const advisoryInterest = 'Property Advisory';

export const advisoryPhotos = {
  hero: img('property-advisory-family-walking-home'),
  brief: img('nri-couple-reading-the-sale-agreement'),
  day: img('property-advisory-villa-by-day'),
  evening: img('property-advisory-villa-in-the-evening'),
};

/** An example of the one-page brief: what we ask, and one family's answer. */
export const brief = [
  ['Who will live there', 'Two of us, our daughter, and my parents for half the year'],
  ['The most we will spend', '₹1.8 crore, with registration and interiors included'],
  ['The drive we can live with', '40 minutes to the Financial District at 9 am'],
  ['We must have', 'A bedroom on the entry floor, and morning light in the kitchen'],
  ['We will say no to', 'A home that is not registered with RERA'],
];

export const shortlist = [
  {
    title: 'The one that fits',
    text: 'It meets every line of your brief, inside your budget.',
    img: img('property-advisory-living-room-with-a-view'),
  },
  {
    title: 'The one worth a stretch',
    text: 'It costs a little more. We show you exactly what the extra buys.',
    img: img('property-advisory-tower-in-golden-light'),
  },
  {
    title: 'The one you’d have missed',
    text: 'A different area or builder that suits your life better than you’d think.',
    img: img('property-advisory-lake-view-from-the-balcony'),
    at: '20% 50%',
  },
];

export const visits = [
  {
    title: 'Go at 9 in the morning',
    points: ['Drive your real commute', 'Count the wait for the lift', 'Ask where the water comes from'],
  },
  {
    title: 'Go again at 9 at night',
    points: ['Listen from the bedroom', 'See how well the road is lit', 'Look for a free parking space'],
  },
];

/** What we check, why, and its photo. */
export const checks = [
  [
    'RERA number',
    'We look it up on the Telangana RERA site, not on the brochure.',
    img('nri-checking-property-papers'),
  ],
  ['Title', 'Who owns the land, and whether anyone else has a claim on it.', img('nri-power-of-attorney-letter')],
  [
    'Approvals',
    'The approved plan should match the home you were shown.',
    img('property-advisory-tower-in-golden-light'),
  ],
  [
    'Carpet area',
    'The space you can really use, and what you pay for each foot of it.',
    img('investor-furnished-living-room'),
  ],
  ['Handover date', 'The date in the agreement, and what you are owed if it slips.', img('investor-keys-at-resale')],
  [
    'Every extra charge',
    'Parking, club, floor rise and maintenance, in one total.',
    img('investor-reading-loan-charts'),
  ],
];

export const nextPages = [
  {
    href: '/investor-desk',
    title: 'Buying to earn?',
    text: 'Investor Desk works out the real return, and helps you look after the property.',
    cta: 'Visit Investor Desk',
    img: img('investor-meeting-above-new-york'),
    at: '60% 50%',
  },
  {
    href: '/nri-connect',
    title: 'Buying from abroad?',
    text: 'NRI Connect takes you from a live video tour to registration.',
    cta: 'Visit NRI Connect',
    img: img('nri-couple-on-a-live-video-tour'),
    at: '50% 30%',
  },
];

/** The cards that open the property pages. `count` shows how many projects that page has; `note` shows words instead. */
export const homeTypes = [
  {
    href: '/apartments',
    title: 'Apartments',
    count: listings.apartments.length,
    img: img('luxury-high-rise-community-at-dusk'),
    at: '60% 40%',
  },
  {
    href: '/villas',
    title: 'Villas',
    count: listings.villas.length,
    img: img('luxury-villa-in-tropical-garden'),
    at: '62% 50%',
  },
  {
    href: '/hyderabad/new-launch-apartments',
    title: 'New launches',
    count: collectionBySlug['new-launch-apartments'].count,
    img: img('luxury-high-rise-tower-from-below'),
  },
  {
    href: '/open-plots',
    title: 'Open plots',
    note: 'Coming soon',
    img: img('luxury-villa-with-wide-lawn'),
    at: '34% 50%',
  },
];
