/**
 * What a rented home earns in a year, before income tax.
 * gross: rent divided by price, the figure in a brochure. net: what is left after the empty months and upkeep,
 * divided by everything the home cost (price, registration and interiors). Both are percentages.
 */
export function homeReturn({ price, rent, registration, interiors, emptyMonths, upkeep }) {
  const cost = price * (1 + registration / 100) + interiors;
  const kept = rent * (12 - Math.min(12, emptyMonths)) - upkeep;
  return { gross: price ? ((rent * 12) / price) * 100 : 0, net: cost ? (kept / cost) * 100 : 0, cost, kept };
}
