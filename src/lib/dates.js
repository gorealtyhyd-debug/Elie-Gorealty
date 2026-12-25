export const MONTHS = 'january february march april may june july august september october november december'.split(
  ' '
);
export const monthOf = (name) => MONTHS.findIndex((m) => m.startsWith(name.slice(0, 3).toLowerCase()));
export const monthNo = (y, m) => y * 12 + m;

/** The completion month as a running number, 0 when ready to move, null when it is not published. */
export function readyOn(completion) {
  if (/ready/i.test(completion)) return 0;
  const m = /([a-z]{3})[a-z]*\s+(\d{4})/i.exec(completion || '');
  return m ? monthNo(+m[2], monthOf(m[1])) : null;
}
