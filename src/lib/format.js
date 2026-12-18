/** Indian number formatting: 1,23,45,678 */
export const fmt = (n) => Number(n).toLocaleString('en-IN', { maximumFractionDigits: 0 });

/** Rupees in crore or lakh: ₹2.45 Cr, ₹85.00 L */
export const money = (n) => (n >= 1e7 ? `₹${(n / 1e7).toFixed(2)} Cr` : n >= 1e5 ? `₹${(n / 1e5).toFixed(2)} L` : `₹${fmt(n)}`);

/** Square feet with thousands separators: 4,015 sft */
export const sft = (n) => `${Number(n).toLocaleString('en-US')} sft`;

/** "Raghava CINQ" -> "raghava-cinq" */
export const slugify = (s) =>
  String(s)
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
