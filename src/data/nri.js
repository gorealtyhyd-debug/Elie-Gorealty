/* The words on the NRI Connect page (sections/nri/NriContent.jsx). */

/** Cities a visitor can compare with Hyderabad. The first one is chosen when their own time zone is not in the list. */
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

/** When the desk answers, India time (the same hours as `hours` in data/site.js). */
export const deskHours = { opens: '09:00', closes: '22:30' };

export const nriHelp = [
  ['#guidance', 'Guidance', 'One advisor from the first call to the keys, and after.'],
  ['#virtual-tour', 'Virtual tours', 'See the site, the view and the home live on video.'],
  ['#documents', 'Documentation', 'We prepare, check and follow up the paperwork.'],
  ['#webinars', 'Webinars', 'Live sessions, at a time that suits your city.'],
];

/** Each step: what the buyer does, and what GoRealty does. */
export const nriSteps = [
  {
    title: 'Tell us what you want',
    you: 'Share your budget, preferred area and timeline on a call.',
    we: 'Give you one advisor, who stays with you until the end.',
  },
  {
    title: 'Get a shortlist',
    you: 'Compare the homes at your own pace.',
    we: 'Send the projects that fit, with prices, floor plans and RERA details.',
  },
  {
    title: 'Visit on video',
    you: 'Join from your phone and ask us to show anything.',
    we: 'Walk through the site, the surroundings and the model home live.',
  },
  {
    title: 'Check and negotiate',
    you: 'Choose the home you like.',
    we: 'Check the title, approvals and RERA, then negotiate the price and payment plan.',
  },
  {
    title: 'Book it',
    you: 'Pay the builder directly from your NRE or NRO account.',
    we: 'Go through the agreement with you and coordinate your home loan with the bank.',
  },
  {
    title: 'Register it',
    you: 'Sign in person, or through someone you trust with a Power of Attorney.',
    we: 'Arrange the documents, stamp duty and registration appointment.',
  },
  {
    title: 'Take the keys',
    you: 'Move in, rent it out or hold it.',
    we: 'Inspect the home before handover, then help with interiors, tenants and resale.',
  },
];

export const nriDocuments = {
  you: [
    'Passport, with your visa or residence permit',
    'OCI card, if you hold a foreign passport',
    'PAN card',
    'NRE or NRO bank account details',
    'Proof of your address abroad',
    'Income papers, if you need a home loan',
  ],
  we: [
    'RERA registration, title and approval checks',
    'Review of the sale agreement before you sign',
    'Power of Attorney guidance and follow-up',
    'Home loan paperwork with your bank',
    'Stamp duty and registration appointment',
    'Handover papers and inspection list',
  ],
};

export const nriPoa = [
  ['Draft', 'We help you get a Power of Attorney drafted for this one purchase.'],
  ['Sign abroad', 'You sign it and get it attested at the Indian embassy or consulate near you.'],
  ['Courier it', 'You send the original to India, where it is stamped.'],
  ['Register', 'The person you named signs for you at the registration office.'],
];

/** Project pages whose 3D walkthrough is shown here. The first is the large one. */
export const nriTours = ['rajapushpa-imperia', 'msn-one', 'urbanrise-the-lifescape'];
