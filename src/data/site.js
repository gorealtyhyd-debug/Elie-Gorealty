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
  // The Google script that creates private meetings on HNI Connect (apps-script/private-meeting). The booking section needs it.
  bookingUrl:
    process.env.NEXT_PUBLIC_BOOKING_URL ||
    'https://script.google.com/macros/s/AKfycbwmi7LwTxZ3GR_xih8SKrhhJy-VcPtpeqbE1A0cgSsQsSx8cX3ECctbZwwU2JoBIgYh5w/exec',
  address: {
    street: '408, 4th Floor, AVK Sri Harsha Icon, Nanakramguda, Ranga Reddy District',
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
  geo: { region: 'IN-TG', placename: 'Nanakramguda, Hyderabad, Telangana', lat: 17.41589, lng: 78.35498 },
  // Opens the AVK Sri Harsha Icon building on Google Maps.
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=AVK%20Sri%20Harsha%20Icon%2C%20Nanakramguda%2C%20Hyderabad%20500032&query_place_id=ChIJd5YFACKVyzsRVz68B9HhKKw',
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

/* Main menu. `id` marks the active item; `home` hrefs are used on the home page itself (in-page anchors). `menu` names
   the dropdown in `menus` below, and `ids` the pages inside it that mark the item too. */
export const nav = [
  { id: 'home', label: 'Home', href: '/', home: '#top' },
  { id: 'projects', label: 'Projects', href: '/apartments', home: '#projects', menu: 'projects' },
  { id: 'services', label: 'Services', href: '/services', menu: 'services' },
  { id: 'hni', label: 'HNI Connect', href: '/elite-hni-ultrahni-private-client-advisory', icon: 'briefcase' },
  { id: 'nri', label: 'NRI Connect', href: '/nri-connect', icon: 'globe' },
  { id: 'more', label: 'More', menu: 'more', ids: ['faqs', 'blogs', 'about', 'contact'] },
];

/** Is this menu item the page being shown, or the dropdown that holds it? */
export const isActive = (item, active) => item.id === active || Boolean(item.ids?.includes(active));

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
    label: 'New launches',
    href: '/hyderabad/new-launch-apartments',
    img: '/assets/img/gorealty-hyderabad-luxury-high-rise-tower-from-below.webp',
    icon: 'launch',
  },
  {
    label: 'Commercial',
    href: '/commercial-property-advisory',
    img: '/assets/img/gorealty-hyderabad-luxury-glass-high-rise-towers-at-night.webp',
    icon: 'office',
  },
];

export const serviceMenu = [
  {
    label: 'Property Advisory',
    href: '/property-advisory',
    img: '/assets/img/gorealty-hyderabad-property-advisory-couple-planning-a-home.webp',
    icon: 'home',
  },
  {
    label: 'Investor Desk',
    href: '/investor-desk',
    img: '/assets/img/gorealty-hyderabad-investor-meeting-above-new-york.webp',
    icon: 'calc',
  },
  {
    label: 'NRI Connect',
    href: '/nri-connect',
    img: '/assets/img/gorealty-hyderabad-nri-couple-on-a-live-video-tour.webp',
    icon: 'globe',
  },
  {
    label: 'HNI Connect',
    href: '/elite-hni-ultrahni-private-client-advisory',
    img: '/assets/img/gorealty-hyderabad-hni-glass-residence-at-dusk.webp',
    icon: 'briefcase',
  },
  {
    label: 'All services',
    href: '/services',
    img: '/assets/img/gorealty-hyderabad-luxury-residential-towers-at-dusk.webp',
    icon: 'services',
  },
];

export const moreMenu = [
  {
    label: 'FAQs',
    href: '/faqs',
    img: '/assets/img/gorealty-hyderabad-commercial-advisor-talking.webp',
    icon: 'faq',
  },
  {
    label: 'Blogs',
    href: '/blogs',
    img: '/assets/img/gorealty-hyderabad-commercial-business-newspaper.webp',
    icon: 'blog',
  },
  {
    label: 'About Us',
    href: '/about',
    img: '/assets/img/gorealty-hyderabad-hni-consultation-boardroom-ultra-hd.webp',
    icon: 'about',
  },
  {
    label: 'Contact Us',
    href: '/contact-us',
    img: '/assets/img/gorealty-hyderabad-hni-consultation-lounge-ultra-hd.webp',
    icon: 'phone',
  },
];

/* The dropdowns of the header and the phone menu. */
export const menus = { projects: projectMenu, services: serviceMenu, more: moreMenu };

export const footerLinks = [
  {
    title: 'Explore',
    links: [
      ['Home', '/#top'],
      ['Apartments', '/apartments'],
      ['Villas', '/villas'],
      ['Property Advisory', '/property-advisory'],
      ['Investor Desk', '/investor-desk'],
      ['Our Journey', '/#process'],
      ['FAQs', '/faqs'],
      ['About', '/about'],
    ],
  },
  {
    title: 'Projects',
    links: [
      ['New launches', '/hyderabad/new-launch-apartments'],
      ['Upcoming launches', '/#upcoming'],
      ['Apartments', '/apartments'],
      ['Villas', '/villas'],
      ['HNI Connect', '/elite-hni-ultrahni-private-client-advisory'],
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
  ['Hyderabad', 'Nanakramguda'],
  ['Bangalore', 'Electronic City'],
  ['Dubai', 'NRI desk'],
  ['USA', 'Cumming, GA'],
];
