import { site } from '@/data/site';

/*
 * Lead tracking and delivery to the CRM (Privyr).
 *
 * rememberVisit() runs on every page load. When a visit arrives with UTM tags, an ad click id (gclid, fbclid ...)
 * or from another website, it is saved in the browser, so a lead sent a few pages (or days) later still says where
 * the visitor came from. A visit with nothing new (typing the address, moving between our own pages) keeps the
 * saved source. The very first source is kept as well.
 *
 * sendLead() posts the form to Privyr's generic webhook with the lead source and every UTM parameter.
 */

const KEY = 'gr-lead-source';
const FIRST = 'gr-lead-first';
const MAX_AGE = 90 * 24 * 3600 * 1000; // a saved source counts for 90 days
const PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id'];
const CLICK_IDS = ['gclid', 'gbraid', 'wbraid', 'gad_source', 'fbclid', 'msclkid'];

const SEARCH = {
  google: 'Google',
  bing: 'Bing',
  yahoo: 'Yahoo',
  duckduckgo: 'DuckDuckGo',
  yandex: 'Yandex',
  ecosia: 'Ecosia',
  baidu: 'Baidu',
};
const SOCIAL = {
  facebook: 'Facebook',
  'fb.com': 'Facebook',
  'fb.me': 'Facebook',
  instagram: 'Instagram',
  'l.instagram': 'Instagram',
  youtube: 'YouTube',
  'youtu.be': 'YouTube',
  linkedin: 'LinkedIn',
  'lnkd.in': 'LinkedIn',
  't.co': 'X (Twitter)',
  twitter: 'X (Twitter)',
  'x.com': 'X (Twitter)',
  whatsapp: 'WhatsApp',
  'wa.me': 'WhatsApp',
  pinterest: 'Pinterest',
  reddit: 'Reddit',
  quora: 'Quora',
  threads: 'Threads',
  telegram: 'Telegram',
};
const PAID =
  /(^|[^a-z])(cpc|ppc|paid|ads?|cpm|cpv|display|sponsored|boost|lead[_ -]?gen|paidsearch|paid[_ -]?social|remarketing|retargeting|pmax|search[_ -]?ads)([^a-z]|$)/;
const META = /^(facebook|fb|instagram|ig|meta|messenger|audience[_ -]?network|an)$|facebook|instagram|meta/;
const GOOGLE = /^(google|adwords|googleads|google[_ -]?ads|youtube|yt|gdn|dv360|pmax)$/;

const find = (host, table) =>
  Object.keys(table).find((k) => host === k || host.endsWith('.' + k) || host.includes(k + '.'));

/** Turns what we know about a visit into one plain label for the CRM. */
export function classify(v = {}) {
  const src = (v.utm_source || '').toLowerCase().trim();
  const med = (v.utm_medium || '').toLowerCase().trim();
  const paid = PAID.test(med);
  if (v.gclid || v.gbraid || v.wbraid || v.gad_source || (GOOGLE.test(src) && (paid || !med))) return 'Google Ads';
  if (META.test(src)) return paid || !med ? 'Meta Ads' : `Organic social (${v.utm_source})`;
  if (v.msclkid || (/bing|microsoft/.test(src) && paid)) return 'Microsoft Ads';
  if (src) {
    if (paid) return `Paid (${v.utm_source})`;
    if (/email|newsletter|mail/.test(med + src)) return `Email (${v.utm_source})`;
    if (/whatsapp/.test(src)) return 'WhatsApp';
    if (/organic|seo/.test(med)) return `Organic search (${v.utm_source})`;
    return `Campaign (${v.utm_source}${med ? ' / ' + v.utm_medium : ''})`;
  }
  if (v.fbclid) return 'Meta (ad or post, no UTM tags)';
  if (v.referrer) {
    let host = '';
    try {
      host = new URL(v.referrer).hostname.replace(/^www\./, '');
    } catch {}
    const s = find(host, SEARCH);
    if (s) return `Organic search (${SEARCH[s]})`;
    const so = find(host, SOCIAL);
    if (so) return `Organic social (${SOCIAL[so]})`;
    if (host) return `Referral (${host})`;
  }
  return 'Direct';
}

const read = (k) => {
  try {
    const v = JSON.parse(localStorage.getItem(k) || 'null');
    return v && Date.now() - v.at < MAX_AGE ? v : null;
  } catch {
    return null;
  }
};
const write = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {}
};

/** Called once per page load: saves where this visit came from, if it says anything new. */
export function rememberVisit() {
  if (typeof window === 'undefined') return;
  const q = new URLSearchParams(location.search);
  const v = {};
  [...PARAMS, ...CLICK_IDS].forEach((k) => q.get(k) && (v[k] = q.get(k).slice(0, 200)));
  let ref = '';
  try {
    if (document.referrer && new URL(document.referrer).hostname !== location.hostname) ref = document.referrer;
  } catch {}
  const tagged = Object.keys(v).length > 0;
  if (!tagged && !ref) return; // direct visit or a click within the site: keep what we have
  const visit = { ...v, referrer: ref, landing: location.href.slice(0, 500), at: Date.now() };
  visit.source = classify(visit);
  // a plain referral never replaces a saved ad or campaign visit; anything tagged does
  const saved = read(KEY);
  if (tagged || !saved || !(saved.utm_source || CLICK_IDS.some((k) => saved[k]))) write(KEY, visit);
  if (!read(FIRST)) write(FIRST, visit);
}

/** What we know about where this visitor came from, as CRM fields. */
export function leadSource() {
  const v = read(KEY) || {};
  const first = read(FIRST);
  const out = {
    'Lead Source': v.source || 'Direct',
    'UTM Source': v.utm_source,
    'UTM Medium': v.utm_medium,
    'UTM Campaign': v.utm_campaign,
    'UTM Term': v.utm_term,
    'UTM Content': v.utm_content,
    'UTM ID': v.utm_id,
    GCLID: v.gclid || v.gbraid || v.wbraid,
    FBCLID: v.fbclid,
    MSCLKID: v.msclkid,
    Referrer: v.referrer,
    'Landing Page': v.landing,
    'First Source': first && first.source !== v.source ? first.source : undefined,
  };
  Object.keys(out).forEach((k) => !out[k] && delete out[k]);
  return out;
}

/** A number that starts with + keeps its country code; +91 is added to a 10-digit Indian number. */
export function normalisePhone(p) {
  const raw = String(p || '').trim();
  const d = raw.replace(/\D/g, '');
  if (raw.startsWith('+')) return '+' + d;
  if (d.length === 10) return '+91' + d;
  if (d.length === 12 && d.startsWith('91')) return '+' + d;
  if (d.length === 11 && d.startsWith('0')) return '+91' + d.slice(1);
  return d;
}

/**
 * Sends a lead to the CRM. `lead` has name and phone, and optionally email, interest, message and form (which form
 * it came from); `extra` adds more CRM fields. Never throws: true when the CRM
 * has the lead, false when it could not be sent (the form then offers a call or WhatsApp).
 */
export async function sendLead({ name, phone, email = '', interest, message, form }, extra = {}) {
  if (!site.leadWebhook) return false;
  const fields = {
    'Interested In': interest,
    Message: message,
    Form: form,
    ...extra,
    ...leadSource(),
    'Page URL': location.href.slice(0, 500),
    'Submitted At': new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
  };
  Object.keys(fields).forEach((k) => (fields[k] == null || fields[k] === '') && delete fields[k]);
  const body = JSON.stringify({
    name,
    display_name: name,
    /* both are optional in Privyr: left out when there is none */
    email: email || undefined,
    phone: normalisePhone(phone) || undefined,
    other_fields: fields,
  });
  try {
    const r = await fetch(site.leadWebhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true, // still arrives when the visitor closes the page straight away
      signal: AbortSignal.timeout?.(20000),
    });
    return r.ok;
  } catch {
    return false;
  }
}
