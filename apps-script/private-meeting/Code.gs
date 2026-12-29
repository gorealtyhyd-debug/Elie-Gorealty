/**
 * Private meeting booking for the HNI Connect page. Runs in the GoRealty Google account, not on the website.
 * How to set it up: README.md next to this file.
 *
 * GET              -> { ok, busy: [[start, end], ...] }   times already taken, in milliseconds
 * GET ?ics=<id>    -> a calendar file for that booking (the iPhone button)
 * POST { id, email, start, platform: 'meet' | 'zoom' } -> { ok, link, ics } or { ok: false, error }
 * `email` may be empty on Zoom: then no invite is sent. Google Meet needs it, because only invited guests can join.
 *
 * This file is public. The Zoom keys live only in Project Settings > Script properties:
 * ZOOM_ACCOUNT_ID, ZOOM_CLIENT_ID, ZOOM_CLIENT_SECRET.
 */
const MINUTES = 30; // length of a meeting; the site shows the same number (src/data/booking.js)
const TITLE = 'Private meeting with GoRealty';
const MAX_DAYS = 220; // the site's calendar is open for 6 months
const PER_GMAIL = 3; // bookings one Gmail can make in 6 hours
const PER_HOUR = 20; // bookings from everyone together in an hour
const PER_HOUR_UNNAMED = 8; // of those, bookings without a Gmail
const CALENDAR = 'primary';
const MIN = 60 * 1000;

function doGet(e) {
  const id = e && e.parameter && e.parameter.ics;
  if (id) return calendarFile_(id);
  try {
    return json_({ ok: true, busy: busy_(Date.now(), Date.now() + MAX_DAYS * 24 * 60 * MIN) });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'failed' });
  }
}

function doPost(e) {
  let ask;
  try {
    ask = JSON.parse(e.postData.contents);
  } catch (err) {
    return json_({ ok: false, error: 'invalid' });
  }
  const email = String(ask.email || '')
    .trim()
    .toLowerCase();
  const id = String(ask.id || '');
  const start = Number(ask.start);
  const valid =
    (!email || /^[a-z0-9](?:[a-z0-9.+_-]{0,62}[a-z0-9])?@gmail\.com$/.test(email)) &&
    /^[a-z0-9-]{16,40}$/i.test(id) &&
    start % (15 * MIN) === 0 &&
    start > Date.now() + 60 * MIN &&
    start < Date.now() + MAX_DAYS * 24 * 60 * MIN &&
    (ask.platform === 'zoom' || (ask.platform === 'meet' && email));
  if (!valid) return json_({ ok: false, error: 'invalid' });

  // One booking at a time, so two visitors can never get the same slot.
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(15000)) return json_({ ok: false, error: 'failed' });
  let booking;
  try {
    // The same request sent again (a slow connection) gets the meeting it already made.
    const made = Calendar.Events.list(CALENDAR, { privateExtendedProperty: 'bookingId=' + id, maxResults: 1 }).items;
    if (made && made.length) return json_(answer_(made[0]));

    const cache = CacheService.getScriptCache();
    const hour = 'h:' + Math.floor(Date.now() / (60 * MIN));
    const who = email ? 'm:' + email : 'none:' + hour;
    const mine = Number(cache.get(who) || 0);
    const all = Number(cache.get(hour) || 0);
    if (mine >= (email ? PER_GMAIL : PER_HOUR_UNNAMED) || all >= PER_HOUR) return json_({ ok: false, error: 'limit' });
    if (busy_(start, start + MINUTES * MIN).length) return json_({ ok: false, error: 'taken' });

    booking = create_(id, email, start, ask.platform);
    cache.put(who, String(mine + 1), 6 * 60 * 60);
    cache.put(hour, String(all + 1), 60 * 60);
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'failed' });
  } finally {
    lock.releaseLock();
  }
  tellGoRealty_(booking, email, start, ask.platform);
  return json_(answer_(booking));
}

/** Creates the meeting link and the calendar event; Google then emails the invite, when there is a Gmail. */
function create_(id, email, start, platform) {
  const event = {
    summary: TITLE,
    start: { dateTime: new Date(start).toISOString(), timeZone: 'Asia/Kolkata' },
    end: { dateTime: new Date(start + MINUTES * MIN).toISOString(), timeZone: 'Asia/Kolkata' },
    attendees: email ? [{ email: email }] : [],
    guestsCanInviteOthers: false,
    extendedProperties: { private: { bookingId: id, platform: platform } },
  };
  if (platform === 'zoom') {
    const link = zoomLink_(start);
    event.location = link;
    event.description = 'Join on Zoom: ' + link;
    event.extendedProperties.private.link = link;
  } else {
    event.conferenceData = {
      createRequest: { requestId: id, conferenceSolutionKey: { type: 'hangoutsMeet' } },
    };
  }
  let made = Calendar.Events.insert(event, CALENDAR, { conferenceDataVersion: 1, sendUpdates: email ? 'all' : 'none' });
  // Google usually returns the Meet link at once; when it is still being made, look again.
  for (let i = 0; i < 6 && !link_(made); i++) {
    Utilities.sleep(500);
    made = Calendar.Events.get(CALENDAR, made.id);
  }
  if (!link_(made)) {
    // Never leave the visitor with an invite that has no way to join.
    Calendar.Events.remove(CALENDAR, made.id, { sendUpdates: 'all' });
    throw new Error('No Google Meet link was created');
  }
  return made;
}

function link_(event) {
  const own = event.extendedProperties && event.extendedProperties.private;
  return (own && own.link) || event.hangoutLink || '';
}

function zoomLink_(start) {
  const p = PropertiesService.getScriptProperties();
  const account = p.getProperty('ZOOM_ACCOUNT_ID');
  const key = p.getProperty('ZOOM_CLIENT_ID');
  const secret = p.getProperty('ZOOM_CLIENT_SECRET');
  if (!account || !key || !secret) throw new Error('The Zoom keys are missing in Script properties');
  const token = zoom_('https://zoom.us/oauth/token', {
    method: 'post',
    headers: { Authorization: 'Basic ' + Utilities.base64Encode(key + ':' + secret) },
    payload: { grant_type: 'account_credentials', account_id: account },
  }).access_token;
  return zoom_('https://api.zoom.us/v2/users/me/meetings', {
    method: 'post',
    contentType: 'application/json',
    headers: { Authorization: 'Bearer ' + token },
    payload: JSON.stringify({
      topic: TITLE,
      type: 2,
      start_time: new Date(start).toISOString().replace(/\.\d+Z$/, 'Z'),
      duration: MINUTES,
      timezone: 'Asia/Kolkata',
      settings: { join_before_host: true, jbh_time: 0, waiting_room: false },
    }),
  }).join_url;
}

function zoom_(url, options) {
  const r = UrlFetchApp.fetch(url, Object.assign({ muteHttpExceptions: true }, options));
  if (r.getResponseCode() >= 300) throw new Error('Zoom answered ' + r.getResponseCode() + ': ' + r.getContentText());
  return JSON.parse(r.getContentText());
}

/** Everything in the GoRealty calendar with a time blocks that time. All-day and "free" events do not. */
function busy_(from, to) {
  const out = [];
  let page;
  do {
    const r = Calendar.Events.list(CALENDAR, {
      timeMin: new Date(from).toISOString(),
      timeMax: new Date(to).toISOString(),
      singleEvents: true,
      maxResults: 2500,
      pageToken: page,
    });
    (r.items || []).forEach(function (ev) {
      if (ev.status === 'cancelled' || ev.transparency === 'transparent' || !ev.start.dateTime) return;
      out.push([Date.parse(ev.start.dateTime), Date.parse(ev.end.dateTime)]);
    });
    page = r.nextPageToken;
  } while (page);
  return out;
}

/** The email in the GoRealty inbox. A booking still counts when it cannot be sent (100 emails a day on free Gmail). */
function tellGoRealty_(event, email, start, platform) {
  try {
    const mail = {
      to: event.organizer.email,
      subject: 'New private meeting: ' + Utilities.formatDate(new Date(start), 'Asia/Kolkata', 'EEE d MMM, h:mm a'),
      body: [
        'Booked on the HNI Connect page.',
        '',
        'Guest: ' + (email || 'chose not to share an email address'),
        'Time: ' + Utilities.formatDate(new Date(start), 'Asia/Kolkata', 'EEEE d MMMM yyyy, h:mm a') + ' India time',
        'Where: ' + (platform === 'zoom' ? 'Zoom' : 'Google Meet'),
        'Link: ' + link_(event),
      ].join('\n'),
    };
    if (email) mail.replyTo = email;
    MailApp.sendEmail(mail);
  } catch (err) {
    console.error(err);
  }
}

function answer_(event) {
  return { ok: true, link: link_(event), ics: event.id };
}

function calendarFile_(id) {
  let event;
  try {
    event = /^[a-z0-9]{5,80}$/.test(id) && Calendar.Events.get(CALENDAR, id);
  } catch (err) {
    event = null;
  }
  const own = event && event.extendedProperties && event.extendedProperties.private;
  if (!own || !own.bookingId || event.status === 'cancelled') return ContentService.createTextOutput('Not found');
  const stamp = function (d) {
    return new Date(d).toISOString().replace(/[-:]|\.\d+/g, '');
  };
  const link = link_(event);
  return ContentService.createTextOutput(
    [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//GoRealty//Private meeting//EN',
      'BEGIN:VEVENT',
      'UID:' + event.iCalUID,
      'DTSTAMP:' + stamp(event.created),
      'DTSTART:' + stamp(event.start.dateTime),
      'DTEND:' + stamp(event.end.dateTime),
      'SUMMARY:' + TITLE,
      'LOCATION:' + link,
      'URL:' + link,
      'END:VEVENT',
      'END:VCALENDAR',
      '',
    ].join('\r\n')
  ).setMimeType(ContentService.MimeType.ICAL);
}

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

/** Run once from the editor: Google asks for the permissions, and the log says what is connected. */
function setUp() {
  busy_(Date.now(), Date.now() + MIN);
  MailApp.getRemainingDailyQuota();
  const p = PropertiesService.getScriptProperties();
  const missing = ['ZOOM_ACCOUNT_ID', 'ZOOM_CLIENT_ID', 'ZOOM_CLIENT_SECRET'].filter(function (k) {
    return !p.getProperty(k);
  });
  console.log(
    missing.length ? 'Google is ready. Zoom still needs: ' + missing.join(', ') : 'Google and Zoom keys are in place.'
  );
}
