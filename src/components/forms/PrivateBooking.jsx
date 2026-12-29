'use client';
import { useEffect, useRef, useState } from 'react';
import { site } from '@/data/site';
import { booking } from '@/data/booking';
import { countryOfZone } from '@/data/countries';
import { bookMeeting, calendarLinks, freeDays, gmailOk, takenTimes } from '@/lib/booking';
import { sendLead } from '@/lib/leads';
import { INDIA, cityOf, clock, longDate, visitorZone } from '@/lib/webinar';
import Picture from '@/components/ui/Picture';
import WebinarSlots from '@/components/forms/WebinarSlots';

const PROBLEMS = {
  taken: 'Someone has just booked that time. Please choose another one.',
  limit: 'Too many meetings were booked just now. Please try again later.',
  invalid: 'Please check your Gmail address and the time, then try again.',
};
const when = (slot, zone) => `${longDate(slot, zone)}, ${clock(slot, zone)}`;

/**
 * Enquire now on HNI Connect: books a private meeting with only a Gmail address. The Google script
 * (apps-script/private-meeting) creates the Google Meet or Zoom link and emails the invite; the lead goes to Privyr.
 * It takes over the page's #enquire links, so it has to come before EnquiryPopup in SiteChrome. The link marked
 * data-older is left to EnquiryPopup: the older form, for visitors who want to share their name and number.
 */
export default function PrivateBooking() {
  const ref = useRef(null);
  const thanks = useRef(null);
  const visit = useRef(0);
  const request = useRef(null); // { key, id }: trying the same booking again keeps its id, so it is never made twice
  const reported = useRef(false); // a failed booking is sent to the CRM once
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [days, setDays] = useState(null); // null while the free times load
  const [date, setDate] = useState(null);
  const [slot, setSlot] = useState(null);
  const [zone, setZone] = useState('');
  const [platform, setPlatform] = useState(booking.platforms[0][0]);
  const [bad, setBad] = useState(null);
  const [problem, setProblem] = useState(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(null); // { link, ics }
  const [copied, setCopied] = useState(false);

  const load = async () => {
    const at = visit.current;
    const free = freeDays(await takenTimes());
    if (at !== visit.current) return;
    setDays(free);
    setDate((d) => (free.some((x) => x.date === d) ? d : free[0]?.date));
  };

  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = e.target.closest?.('a[href$="#enquire"]');
      if (!a) return;
      if (a.dataset.older !== undefined) return setOpen(false);
      e.preventDefault();
      const z = visitorZone();
      visit.current += 1;
      request.current = null;
      reported.current = false;
      setZone(z && countryOfZone(z) && countryOfZone(z).iso !== 'IN' ? z : '');
      setEmail('');
      setDays(null);
      setDate(null);
      setSlot(null);
      setPlatform(booking.platforms[0][0]);
      setBad(null);
      setProblem(null);
      setSending(false);
      setDone(null);
      setCopied(false);
      setOpen(true);
      load();
    };
    addEventListener('click', onClick, true);
    return () => removeEventListener('click', onClick, true);
  }, []);

  /* show and hide the dialog, and pause smooth scrolling behind it */
  useEffect(() => {
    const d = ref.current;
    if (open) {
      if (!d.open) d.showModal();
      window.__lenis?.stop();
      document.documentElement.classList.add('eqp-lock');
      d.scrollTop = 0;
      d.querySelector('#pvb-title').focus({ preventScroll: true });
    } else {
      if (d.open) d.close();
      window.__lenis?.start();
      document.documentElement.classList.remove('eqp-lock');
    }
  }, [open]);

  useEffect(() => {
    if (!done) return;
    ref.current.scrollTop = 0;
    thanks.current?.focus({ preventScroll: true });
  }, [done]);

  const platformName = booking.platforms.find(([v]) => v === platform)[1];
  const tellCrm = (address, meeting) =>
    sendLead(
      {
        name: `Private guest (${address})`,
        phone: '',
        email: address,
        interest: 'Private meeting',
        message: meeting
          ? `Booked a private ${platformName} meeting for ${when(slot, INDIA)} India time.`
          : `Tried to book a private ${platformName} meeting for ${when(slot, INDIA)} India time, but no link came back. Please check the calendar and write to them.`,
        form: 'HNI Connect: private meeting',
      },
      {
        'Meeting Time (India)': when(slot, INDIA),
        'Meeting Time (Visitor)': zone ? `${when(slot, zone)} in ${cityOf(zone)}` : null,
        'Meeting Platform': platformName,
        'Meeting Link': meeting?.link,
        'Add To Google Calendar': meeting && calendarLinks({ start: slot, link: meeting.link }).google,
      }
    );

  const submit = async (e) => {
    e.preventDefault();
    if (sending) return;
    const f = e.currentTarget;
    const address = email.trim().toLowerCase();
    if (!gmailOk(address)) {
      setBad('email');
      f.querySelector('#pvb-email').focus();
      return;
    }
    if (!slot) {
      setBad('slot');
      (f.querySelector('[name=slot]') || f.querySelector('.eqp-mg button'))?.focus();
      return;
    }
    const key = [address, slot.getTime(), platform].join();
    if (request.current?.key !== key) request.current = { key, id: newId() };
    const at = visit.current;
    setBad(null);
    setProblem(null);
    setSending(true);
    const r = await bookMeeting({ id: request.current.id, email: address, start: slot, platform });
    /* the lead is sent even when the visitor has closed the form by now */
    if (r.ok) tellCrm(address, r);
    else if (!PROBLEMS[r.error] && !reported.current) {
      reported.current = true;
      tellCrm(address, null);
    }
    if (at !== visit.current) return;
    setSending(false);
    if (r.ok) return setDone(r);
    setProblem(PROBLEMS[r.error] ? r.error : 'failed');
    if (r.error === 'taken') {
      setSlot(null);
      load();
    }
  };

  const links = done && calendarLinks({ start: slot, ...done });
  const close = (e) => e.target === ref.current && setOpen(false);

  return (
    <dialog ref={ref} className="eqp pvb" aria-labelledby="pvb-title" onClose={close} data-lenis-prevent>
      <div className="eqp-top">
        <Picture sizes="200px" className="eqp-logo" src={site.logo.navy} alt="GoRealty" />
        <button type="button" className="eqp-x" onClick={() => setOpen(false)}>
          Close <span aria-hidden="true">×</span>
        </button>
      </div>
      <div className="eqp-grid">
        <div className="eqp-intro">
          <p className="eqp-eye">By appointment</p>
          <h2 className="eqp-vt" id="pvb-title" tabIndex={-1}>
            Book a <i>private meeting.</i>
          </h2>
          <p className="eqp-lead">
            {booking.minutes} minutes on Google Meet or Zoom. No name or phone number needed, only a Gmail address for
            your invite.
          </p>
          {!done && (
            <a className="pvb-older" href="#enquire" data-older="">
              Prefer to share your number and details? <span aria-hidden="true">→</span>
            </a>
          )}
        </div>
        {done ? (
          <div className="eqp-done" ref={thanks} tabIndex={-1} role="status">
            <p className="eqp-eye">Your meeting is booked</p>
            <p className="eqp-dh">
              {longDate(slot, INDIA)}, <i>{clock(slot, INDIA)}</i>
            </p>
            <p className="pvb-sub">
              India time{zone && `, which is ${when(slot, zone)} in ${cityOf(zone)}`}. The invite is on its way to{' '}
              <b>{email.trim().toLowerCase()}</b>.
            </p>
            <div className="pvb-link">
              <span>
                <small>{platformName} link</small>
                <a href={done.link} target="_blank" rel="noopener">
                  {done.link.replace(/^https:\/\//, '')}
                </a>
              </span>
              <button
                type="button"
                onClick={() =>
                  navigator.clipboard?.writeText(done.link).then(
                    () => setCopied(true),
                    () => {}
                  )
                }
              >
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <p className="pvb-lb">Add it to your calendar</p>
            <div className="pvb-cals">
              <a href={links.google} target="_blank" rel="noopener">
                Google
              </a>
              <a href={links.outlook} target="_blank" rel="noopener">
                Outlook
              </a>
              <a href={links.iphone} target="_blank" rel="noopener">
                iPhone
              </a>
            </div>
            <button type="button" className="eqp-btn" onClick={() => setOpen(false)}>
              Back to the site
            </button>
          </div>
        ) : (
          <form className="eqp-form" onSubmit={submit} noValidate>
            <div className={`eqp-f${bad === 'email' ? ' bad' : ''}`}>
              <label htmlFor="pvb-email">Your Gmail</label>
              <input
                id="pvb-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="yourname@gmail.com"
                maxLength={80}
                value={email}
                aria-describedby={bad === 'email' ? 'pvb-email-err' : undefined}
                aria-invalid={bad === 'email'}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setBad((b) => (b === 'email' ? null : b));
                }}
              />
              {bad === 'email' && (
                <span className="eqp-err" id="pvb-email-err">
                  Please enter a Gmail address, such as yourname@gmail.com.
                </span>
              )}
            </div>
            {days === null ? (
              <p className="pvb-wait" role="status">
                Finding free times…
              </p>
            ) : days.length ? (
              <WebinarSlots
                days={days}
                date={date}
                onDate={(d) => {
                  if (d === date) return;
                  setDate(d);
                  setSlot(null);
                }}
                slot={slot}
                onSlot={(t) => {
                  setSlot(t);
                  setProblem(null);
                  setBad((b) => (b === 'slot' ? null : b));
                }}
                country={zone ? countryOfZone(zone) : null}
                zone={zone}
                onZone={setZone}
                bad={bad === 'slot'}
                noun="meeting"
              />
            ) : (
              <p className="pvb-wait">
                Every time is taken at the moment. Please call <a href={`tel:${site.phone}`}>{site.phoneLabel}</a>.
              </p>
            )}
            <fieldset className={`eqp-sg pvb-on ${platform}`}>
              <legend>Where should we meet?</legend>
              {booking.platforms.map(([v, label]) => (
                <label key={v}>
                  <input type="radio" name="pvb-on" checked={platform === v} onChange={() => setPlatform(v)} />
                  <span>{label}</span>
                </label>
              ))}
            </fieldset>
            {problem && (
              <p className="eqp-fail" role="alert">
                {PROBLEMS[problem] || (
                  <>
                    Sorry, we could not confirm your meeting. Please try again, or call{' '}
                    <a href={`tel:${site.phone}`}>{site.phoneLabel}</a>.
                  </>
                )}
              </p>
            )}
            <div className="pvb-end">
              <button className="eqp-btn" type="submit" aria-disabled={sending || !days?.length}>
                {sending ? 'Creating your link…' : 'Book my meeting'}
              </button>
              <p className="eqp-note">We use your Gmail for the invite and to write to you about this meeting.</p>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}

/** A new id for a booking request. */
function newId() {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('');
}
