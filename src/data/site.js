/* Business details and menus used across the whole site. Change a phone number or a menu item here, once. */
export const site = {
  name: 'GoRealty Property Hub',
  shortName: 'GoRealty',
  legalName: 'GoRealty Property Hub LLP',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://gorealty.co.in',
  description:
    'GoRealty Property Hub, Hyderabad: RERA-verified luxury apartments, villas and open plots with 2D and 3D floor plans, price calculators and 3D walkthroughs.',
  phone: '+919989860099',
  phoneLabel: '+91 99898 60099',
  phone2: '+919440912347',
  phone2Label: '+91 94409 12347',
  whatsapp: '919989860099',
  email: '', // no public email for now; set one here to show it again
  // Every website form sends its lead here (Privyr generic webhook), from the visitor's browser.
  leadWebhook: 'https://www.privyr.com/api/v1/incoming-leads/0vZfjMQw/bKY9JFdX',
  // As on the Google Business Profile of the Financial District office: change both together.
  address: {
    street: '408 Regus, 4th Floor, AVK Sri Harsha Icon, Nanakramguda, Ranga Reddy District',
    city: 'Hyderabad',
    region: 'Telangana',
    postalCode: '500032',
    country: 'IN',
  },
  hours: 'Mon – Sun, 9 am – 10:30 pm',
  social: {
    instagram: 'https://www.instagram.com/gorealtyhub',
    youtube: 'https://youtube.com/@gorealtyhyderabad',
    facebook: 'https://www.facebook.com/gorealtyhyd',
  },
  logo: {
    white: '/assets/brand/gorealty-property-hub-logo-white.webp',
    navy: '/assets/brand/gorealty-property-hub-logo-navy.webp',
  },
};

/* Search settings: the place the business serves, the words people search with, and the default social picture. */
export const seo = {
  geo: { region: 'IN-TG', placename: 'Financial District, Nanakramguda, Hyderabad, Telangana', lat: 17.41593, lng: 78.35502 },
  // Opens the Google Business Profile of the Financial District office (GoRealty Property Hub LLP) on Google Maps.
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=GoRealty%20Property%20Hub%20LLP%2C%20AVK%20Sri%20Harsha%20Icon%2C%20Hyderabad&query_place_id=ChIJyVad6e-VyzsRK4BYzl69ON0',
  // The same profile's permanent address, for search engines.
  profileUrl: 'https://www.google.com/maps?cid=15940699095964352555',
  defaultImage: '/assets/video/gorealty-hyderabad-high-rise-skyline-at-dusk.webp',
  localities: [
    'Financial District',
    'Kokapet',
    'Neopolis',
    'Narsingi',
    'Nanakramguda',
    'Puppalaguda',
    'Manchirevula',
    'Gachibowli',
    'HITEC City',
    'Kondapur',
    'Khanamet',
    'Banjara Hills',
    'Jubilee Hills',
    'Shaikpet',
    'Kollur',
    'Tellapur',
    'Rajendra Nagar',
    'Gandipet',
    'Bandlaguda Jagir',
  ],
  topics: [
    'Luxury apartments in Hyderabad',
    'Villas in Hyderabad',
    'Open plots in Hyderabad',
    'TS RERA registered projects',
    'NRI property investment in Hyderabad',
    'Home loans',
    'Property legal verification',
    'Floor plans',
    'Real estate advisory',
  ],
  keywords: [
    'GoRealty',
    'GoRealty Property Hub',
    'real estate Hyderabad',
    'luxury apartments in Hyderabad',
    'villas in Hyderabad',
    'RERA approved projects Hyderabad',
    'new launch projects Hyderabad',
    'property advisor Hyderabad',
  ],
};

/* Main menu. `id` marks the active item; `home` hrefs are used on the home page itself (in-page anchors). */
export const nav = [
  { id: 'home', label: 'Home', href: '/', home: '#top' },
  { id: 'projects', label: 'Projects', href: '/apartments', home: '#projects', dropdown: true },
  { id: 'services', label: 'Services', href: '/services' },
  { id: 'journey', label: 'Our Journey', href: '/#process', home: '#process' },
  { id: 'faqs', label: 'FAQs', href: '/faqs' },
  { id: 'about', label: 'About', href: '/about' },
  { id: 'blogs', label: 'Blogs', href: '/blogs' },
  { id: 'nri', label: 'NRI Connect', href: '/nri-connect', icon: 'globe' },
];

export const projectMenu = [
  {
    label: 'Apartments',
    href: '/apartments',
    img: '/assets/img/gorealty-hyderabad-luxury-residential-towers-at-dusk.webp',
    icon: 'building',
  },
  {
    label: 'Villas',
    href: '/villas',
    img: '/assets/img/gorealty-hyderabad-luxury-modern-villa-with-pool.webp',
    icon: 'villa',
  },
  {
    label: 'Open plots',
    href: '/open-plots',
    img: '/assets/img/gorealty-hyderabad-luxury-villa-infinity-pool-at-dusk.webp',
    icon: 'plot',
  },
  {
    label: 'By area & budget',
    href: '/hyderabad',
    img: '/assets/img/gorealty-hyderabad-luxury-apartment-balconies-facade.webp',
    icon: 'journey',
  },
  {
    label: 'Commercial',
    href: '#enquire',
    img: '/assets/img/gorealty-hyderabad-luxury-glass-high-rise-towers-at-night.webp',
    icon: 'office',
  },
];

export const footerLinks = [
  {
    title: 'Explore',
    links: [
      ['Home', '/#top'],
      ['Apartments', '/apartments'],
      ['Villas', '/villas'],
      ['Our Journey', '/#process'],
      ['FAQs', '/faqs'],
      ['About', '/about'],
    ],
  },
  {
    title: 'Projects',
    links: [
      ['Upcoming launches', '/#upcoming'],
      ['Apartments', '/apartments'],
      ['Villas', '/villas'],
      ['NRI Connect', '/nri-connect'],
      ['Book a site visit', '/#enquire'],
    ],
  },
  {
    title: 'Popular searches',
    links: [
      ['Apartments in Kokapet', '/hyderabad/apartments-in-kokapet'],
      ['Financial District homes', '/hyderabad/apartments-in-financial-district'],
      ['High-rise apartments', '/hyderabad/high-rise-apartments'],
      ['Luxury 4 BHK apartments', '/hyderabad/4-bhk-apartments'],
      ['Elite properties', '/hyderabad/elite-properties'],
      ['Luxury properties', '/hyderabad/luxury-properties'],
      ['Under ₹5 crore', '/hyderabad/properties-under-5-crore'],
      ['All searches', '/hyderabad'],
    ],
  },
];

export const offices = [
  ['Hyderabad', 'Financial District'],
  ['Bangalore', 'Electronic City'],
  ['Dubai', 'NRI desk'],
  ['USA', 'Cumming, GA'],
];
