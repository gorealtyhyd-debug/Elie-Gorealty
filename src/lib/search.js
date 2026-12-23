/**
 * Keyword search shared by the project finder and the FAQs. Every word of the search is looked up on its own, in any
 * order, and forgives small spelling, spacing and plural differences ("kokpet", "new mark", "villas").
 */

/* words that say nothing about what to find */
const FILLER = new Set(
  'a an the in at on of by to for from with near around and or is are i me we want need looking show find search any all some best good luxury buy buying purchase sale project property propertie sq sqft sft ft feet'.split(
    ' '
  )
);

/** Text as plain lower-case words: "4BHK" is "4 bhk", "1,988" is "1988", "Vamsiram’s" is "vamsiram". */
export function wordsOf(text) {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f'’‘]/g, '')
    .replace(/(\d),(?=\d)/g, '$1')
    .replace(/(\d)(?=[a-z])/g, '$1 ')
    .replace(/([a-z]{3})(?=\d)/g, '$1 ')
    .replace(/(?<!\d)\.|\.(?!\d)/g, ' ')
    .split(/[^\p{L}\p{M}\p{N}.]+/u)
    .filter(Boolean)
    .map((w) => (w.length > 3 && /[^s]s$/.test(w) ? w.slice(0, -1) : w));
}

/** How many letters to change, add, drop or swap to turn one word into the other. */
function edits(a, b) {
  let before = [];
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
        row[j] = Math.min(row[j], before[j - 2] + 1);
    }
    before = prev;
    prev = row;
  }
  return prev[b.length];
}

/** The known words closest in spelling. Short words must be nearly right, and numbers are never guessed. */
function nearest(word, known) {
  if (word.length < 3 || /\d/.test(word)) return [];
  let best = word.length >= 7 ? 2 : 1;
  let found = [];
  for (const k of known) {
    if (/\d/.test(k) || k.length < 3 || Math.abs(k.length - word.length) > best) continue;
    const n = edits(word, k);
    if (n > best) continue;
    const swapped = k.length === 3 && word.length === 3 && [...k].sort().join() === [...word].sort().join();
    if (word.length === 3 ? !swapped : k[0] !== word[0] && (n > 1 || word.length < 6)) continue;
    if (n < best) found = [];
    best = n;
    found.push(k);
  }
  return found;
}

/** The known words a typed word stands for: the start of a word first, then the end of one, then the closest spelling. */
function lookUp(word, { known, joined }) {
  if (/^[\d.]+$/.test(word)) return known.filter((k) => (word.length > 2 ? k.startsWith(word) : k === word));
  if (word.length < 3 && known.includes(word)) return [word];
  const starts = known.filter((k) => k.startsWith(word));
  if (starts.length) return starts;
  if (word.length > 3) {
    const inside = [...joined.filter((k) => k.startsWith(word)), ...known.filter((k) => k.endsWith(word))];
    if (inside.length) return inside;
  }
  const close = nearest(word, known);
  return close.length ? close : word.length > 6 ? nearest(word, joined) : [];
}

/** Prepare texts for searching. Each is { name, text }; words in the name count for more. */
export function buildIndex(texts) {
  const docs = texts.map(({ name, text }) => {
    const title = wordsOf(name);
    const pairs = title.slice(1).map((w, i) => title[i] + w); /* "aparnaone" */
    return { name: new Set([...title, ...pairs]), all: new Set([...title, ...pairs, ...wordsOf(text)]), pairs };
  });
  const joined = new Set(docs.flatMap((d) => d.pairs));
  const known = new Set(docs.flatMap((d) => [...d.all]));
  joined.forEach((w) => known.delete(w));
  return { docs, known: [...known], joined: [...joined] };
}

/** One test per word of the search. A test gives 2 for a match in the name, 1 for a match elsewhere, 0 for none. */
function wordTests(words, index) {
  return words.map((w) => {
    const hits = lookUp(w, index);
    return (doc) => (hits.some((h) => doc.name.has(h)) ? 2 : hits.some((h) => doc.all.has(h)) ? 1 : 0);
  });
}

/**
 * Run the tests over `docs`. Gives the positions that pass every test, best first. When none does, `exact` is false and
 * the positions are those that pass the most; a word that fits every text does not count towards that.
 */
function rank(docs, tests) {
  const scores = docs.map((d) => tests.map((t) => t(d)));
  const total = (i) => scores[i].reduce((a, b) => a + b, 0);
  const order = (list) => list.sort((a, b) => total(b) - total(a) || a - b);
  const every = docs.map((_, i) => i).filter((i) => scores[i].every(Boolean));
  if (every.length) return { hits: order(every), exact: true };
  const telling = tests.map((_, t) => t).filter((t) => !scores.every((s) => s[t]));
  const passed = scores.map((s) => telling.filter((t) => s[t]).length);
  const most = Math.max(0, ...passed);
  return { hits: most ? order(passed.flatMap((n, i) => (n === most ? [i] : []))) : [], exact: false };
}

/**
 * Search `docs` (all of the index, or some of it) for `words`. `more` holds extra tests, `filler` extra words to skip.
 * Two words that find nothing apart are tried as one, so "urban rise" finds "Urbanrise".
 */
export function searchIndex(index, words, { docs = index.docs, more = [], filler = [] } = {}) {
  const telling = words.filter((w) => !FILLER.has(w) && !filler.includes(w));
  const run = (list) => rank(docs, [...more, ...wordTests(list, index)]);
  const first = { ...run(telling), empty: !telling.length && !more.length };
  if (first.exact) return first;
  for (let i = 0; i < telling.length - 1; i++) {
    const next = run([...telling.slice(0, i), telling[i] + telling[i + 1], ...telling.slice(i + 2)]);
    if (next.exact) return next;
  }
  return first;
}
