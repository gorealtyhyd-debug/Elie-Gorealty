import neopolisKokapetHomebuyersInvestors from './neopolis-kokapet-homebuyers-investors';
import whyKollur from './why-kollur-hyderabad-is-emerging-as-the-next-real-estate-hotspot-for-apartments';
import isItWorthBuyingAnApartmentInNeopolis from './is-it-worth-buying-an-apartment-in-neopolis-hyderabad';
import top4ResidentialHotspotsInWest from './top-4-residential-hotspots-in-west-hyderabad';

/**
 * The articles on /blogs, newest first. One file per article in this folder:
 *   slug         the address, /blogs/<slug>
 *   title        the headline
 *   description  one or two sentences, for the card and for search results
 *   topic        a short label on the card
 *   date         the day it was first published (YYYY-MM-DD), or null when that is not known
 *   img, alt     the cover picture (add the original to media-src and run `npm run images`)
 *   links        pages about the same areas, shown under the article: [label, address]
 *   body         the article as HTML: h2, h3, p, ul, ol, table, blockquote, figure
 */
export const blogs = [
  neopolisKokapetHomebuyersInvestors,
  whyKollur,
  isItWorthBuyingAnApartmentInNeopolis,
  top4ResidentialHotspotsInWest,
];

export const blogBySlug = Object.fromEntries(blogs.map((b) => [b.slug, b]));
