/*
 * Tells search engines that use IndexNow (Bing, and through it Copilot and others) which pages are new or changed, so
 * they do not wait for their next crawl. Google does not take part: it finds changes from sitemap.xml on its own.
 *
 *   npm run indexnow            pages changed since the last run (remembered in .indexnow.json)
 *   npm run indexnow -- --all   every page
 *   npm run indexnow -- --dry   only show what would be sent
 *
 * It reads the live sitemap, so run it after an upload. .github/workflows/indexnow.yml runs it every day.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || 'https://gorealty.co.in').replace(/\/$/, '');
/* Not a secret: IndexNow reads it from public/<key>.txt on the live site to check that we own the domain. */
const KEY = '54fe7e17ebbda6316ac3b1f92227b031';
const MEMORY = '.indexnow.json';
const has = (flag) => process.argv.includes(flag);

const get = async (path) => {
  const r = await fetch(`${SITE}${path}`);
  if (!r.ok) throw new Error(`${SITE}${path} answered ${r.status}`);
  return r.text();
};

const xml = await get('/sitemap.xml');
const pages = Object.fromEntries(
  [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, u]) => [
    u.match(/<loc>(.*?)<\/loc>/)[1],
    u.match(/<lastmod>(.*?)<\/lastmod>/)?.[1] || '',
  ])
);
if (!Object.keys(pages).length) throw new Error('No pages in the live sitemap.');

const before = existsSync(MEMORY) ? JSON.parse(readFileSync(MEMORY, 'utf8')) : {};
/* removed pages are sent too, so they drop out of the results */
const gone = Object.keys(before).filter((u) => !(u in pages));
const urlList = has('--all')
  ? Object.keys(pages)
  : [...Object.keys(pages).filter((u) => before[u] !== pages[u]), ...gone];

console.log(`${Object.keys(pages).length} pages live, ${urlList.length} to send.`);
if (urlList.length && has('--dry')) console.log(urlList.join('\n'));
else if (urlList.length) {
  const live = await get(`/${KEY}.txt`).catch(() => '');
  if (live.trim() !== KEY) {
    console.log('Nothing sent: the key file is not on the live site yet. Upload a new build first.');
    process.exit(0);
  }
  const r = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(SITE).hostname, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
  });
  if (!r.ok) throw new Error(`IndexNow answered ${r.status}: ${await r.text()}`);
  console.log(`Sent. IndexNow answered ${r.status}.`);
  writeFileSync(MEMORY, JSON.stringify(pages, null, 1));
}
