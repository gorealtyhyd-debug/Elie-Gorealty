import { seo, site } from './site';

/* The Contact Us page: the public email and the offices. The two main phone numbers come from data/site.js. */
export const contactEmail = 'contact@gorealtyprophub.com';

const mapSearch = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

/** `place` is what Google Maps looks up for the map; `directions` opens the office in Google Maps. */
const office = (o) => ({ directions: mapSearch(o.place), ...o });

export const contactOffices = [
  office({
    id: 'corporate',
    city: 'Hyderabad',
    title: 'Corporate Office',
    address:
      '408, 4th Floor, AVK Sri Harsha Icon, Sy No 88/AA & 86 (part), Nanakramguda, Ranga Reddy District, Hyderabad, Telangana 500032',
    phone: site.phone,
    phoneLabel: site.phoneLabel,
    place: 'AVK Sri Harsha Icon, Nanakramguda, Hyderabad, Telangana 500032',
    directions: seo.mapUrl,
  }),
  office({
    id: 'registered',
    city: 'Hyderabad',
    title: 'Registered Office',
    address:
      '1, Sai Aishwarya Residency, Khajaguda – Nanakramguda Road, Sai Vaibhav Layout, Sai Aishwarya Layout, Chitrapuri Colony, Nanakramguda, Hyderabad, Telangana 500008',
    phone: site.phone2,
    phoneLabel: site.phone2Label,
    place:
      'Sai Aishwarya Residency, Khajaguda, Sai Vaibhav Layout, Chitrapuri Colony, Nanakramguda, Hyderabad, Telangana 500008',
  }),
  office({
    id: 'bangalore',
    city: 'Bangalore',
    title: 'Bangalore Office',
    address:
      'Ground Floor, Darshini Aniketh Residency, opposite Icon School of Excellence, Doddatogur, Electronic City Phase 1, Bangalore, Karnataka 560100',
    phone: '+919063084301',
    phoneLabel: '+91 90630 84301',
    place: 'Darshini Aniketh Residency, Electronic City Phase 1, Bangalore, Karnataka 560100',
  }),
  office({
    id: 'usa',
    city: 'USA',
    title: 'United States Office',
    address: '2830 Canter Meadow Drive, Cumming, GA 30040',
    phone: '+19432385544',
    phoneLabel: '+1 (943) 238-5544',
    place: '2830 Canter Meadow Drive, Cumming, GA 30040, USA',
  }),
];
