/** The Budget and Possession choices, shared by the hero finder, the listing pages and Open plots. */
export const BUDGETS = [
  ['all', 'Any budget'],
  ['u1', 'Under ₹1 Cr'],
  ['1-2', '₹1 – 2 Cr'],
  ['2-3', '₹2 – 3 Cr'],
  ['3-5', '₹3 – 5 Cr'],
  ['5+', 'Above ₹5 Cr'],
];
export const POSSESSION = [
  ['all', 'Any time'],
  ['now', 'Ready now'],
  ['1y', 'Within 1 year'],
  ['3y', '1 – 3 years'],
  ['3y+', '3 years +'],
];

/** [value, label] pairs as SelectMenu options. */
export const menuOptions = (pairs) => pairs.map(([value, label]) => ({ value, label }));
export const labelIn = (pairs, value) => pairs.find(([v]) => v === value)?.[1];

/** A choice passed in the address (?budget=2-3), or "all" when it is missing or unknown. */
export const choiceFrom = (params, key, pairs) => (labelIn(pairs, params.get(key)) ? params.get(key) : 'all');
