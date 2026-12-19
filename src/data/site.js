/* Business details and menus used across the whole site. Change a phone number or a menu item here, once. */
export const site = {
  name: 'GoRealty Property Hub',
  shortName: 'GoRealty',
  legalName: 'GoRealty Property Hub LLP',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.gorealtyprophub.com',
  description:
    'GoRealty Property Hub, Hyderabad: RERA-verified luxury apartments, villas and open plots with 2D and 3D floor plans, price calculators and 3D walkthroughs.',
  phone: '+919989860099',
  phoneLabel: '+91 99898 60099',
  phone2: '+919440912347',
  phone2Label: '+91 94409 12347',
  whatsapp: '919989860099',
  email: 'contact@gorealtyprophub.com',
  // Every website form sends its lead here (Privyr generic webhook), from the visitor's browser.
  leadWebhook: 'https://www.privyr.com/api/v1/incoming-leads/0vZfjMQw/bKY9JFdX',
  address: { street: 'Nanakramguda', city: 'Hyderabad', region: 'Telangana', postalCode: '500032', country: 'IN' },
  hours: 'Mon – Sat, 10 am – 7 pm',
  social: {
    instagram: 'https://www.instagram.com/gorealtyhub',
    youtube: 'https://youtube.com/@gorealtyhyderabad',
    facebook: 'https://www.facebook.com/gorealtyhyd',
  },
  logo: { white: '/assets/brand/gorealty-logo-white.webp', navy: '/assets/brand/gorealty-logo-navy.webp' },
};

/* Main menu. `id` marks the active item; `home` hrefs are used on the home page itself (in-page anchors). */
export const nav = [
  { id: 'home', label: 'Home', href: '/', home: '#top' },
  { id: 'projects', label: 'Projects', href: '/apartments', home: '#projects', dropdown: true },
  { id: 'services', label: 'Services', href: '/services' },
  { id: 'journey', label: 'Our Journey', href: '/#process', home: '#process' },
  { id: 'faqs', label: 'FAQs', href: '/faqs' },
  { id: 'about', label: 'About', href: '/about' },
];

export const projectMenu = [
  { label: 'Apartments', note: 'Sky homes and high-rise living', mobileNote: '· 29 elite projects', href: '/apartments', img: '/assets/img/stock/39135603.jpg', icon: 'building' },
  { label: 'Villas', note: 'Gated communities and triplex homes', mobileNote: '· gated communities', href: '/villas', img: '/assets/img/stock/10647324.jpg', icon: 'villa' },
  { label: 'Open plots', note: 'Coming soon', mobileNote: '· coming soon', href: '/open-plots', img: '/assets/img/stock/28054849.jpg', icon: 'plot' },
];

export const footerLinks = [
  { title: 'Explore', links: [['Home', '/#top'], ['Apartments', '/apartments'], ['Villas', '/villas'], ['Our Journey', '/#process'], ['FAQs', '/faqs'], ['About', '/about']] },
  { title: 'Projects', links: [['Upcoming launches', '/#upcoming'], ['Apartments', '/apartments'], ['Villas', '/villas'], ['NRI desk', '/#enquire'], ['Book a site visit', '/#enquire']] },
];

export const offices = [
  ['Hyderabad', 'Nanakramguda'],
  ['Bangalore', 'Electronic City'],
  ['Dubai', 'NRI desk'],
  ['USA', 'Cumming, GA'],
];

export const credits =
  'Film and photography: Pexels · Project photographs © respective developers · City photography: Wikimedia Commons (CC BY-SA)';
