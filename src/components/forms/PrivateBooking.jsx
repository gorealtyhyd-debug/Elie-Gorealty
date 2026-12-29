'use client';
import { useEffect, useRef, useState } from 'react';
import { site } from '@/data/site';
import { booking } from '@/data/booking';
import { countryOfZone } from '@/data/countries';
import { bookMeeting, busyTimes, calendarLinks, freeDays, gmailOk, saveMeeting, savedMeeting } from '@/lib/booking';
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
 * Enquire now on HNI Connect: books a private meeting. The Google script (apps-script/private-meeting)
 * creates the Google Meet or Zoom link; the lead goes to Privyr. Google Meet needs a Gmail; on Zoom it is optional:
 * without one the visitor stays anonymous and gets the link on this page only (shown again when the form is reopened).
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
  const [platform, setPlatform] = useState('zoom');
  const [bad, setBad] = useState(null);
  const [problem, setProblem] = useState(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(null); // { link, ics, start }: start only when an earlier meeting is shown again
  const [copied, setCopied] = useState(false);

  const load = async () => {
    const at = visit.current;
    const busy = await busyTimes();
    if (at !== visit.current) return;
    const free = freeDays(busy);
    setDays(free);
    setDate((d) => (free.some((x) => x.date === d) ? d : free[0]?.date));
  };

  const start = () => {
    const z = visitorZone();
    const kept = savedMeeting();
    visit.current += 1;
    request.current = null;
    reported.current = false;
    setZone(z && countryOfZone(z) && countryOfZone(z).iso !== 'IN' ? z : '');
    setEmail('');
    setDays(null);
    setDate(null);
    setSlot(kept ? new Date(kept.start) : null);
    setPlatform(kept ? kept.platform : 'zoom');
    setBad(null);
    setProblem(null);
    setSending(false);
    setDone(kept);
    setCopied(false);
    if (!kept) load();
  };

  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = e.target.closest?.('a[href$="#enquire"]');
      if (!a) return;
      if (a.dataset.older !== undefined) return setOpen(false);
      e.preventDefault();
      start();
      setOpen(true);
    };
    addEventListener('click', onClick, true);
    return () => removeEventListener('click', onClick, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- start() only uses refs and state setters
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

  const address = email.trim().toLowerCase();
  const platformName = booking.platforms.find(([v]) => v === platform)[1];
  const tellCrm = (meeting) =>
    sendLead(
      {
        name: address ? `Private guest (${address})` : 'Private guest',
        phone: '',
        email: address,
        interest: 'Private meeting',
        message: meeting
          ? `Booked a private ${platformName} meeting for ${when(slot, INDIA)} India time.`
          : `Tried to book a private ${platformName} meeting for ${when(slot, INDIA)} India time, but no link came back. Please check the calendar${address ? ' and write to them' : ''}.`,
        form: 'HNI Connect: private meeting',
      },
      {
        'Contact Shared': address ? 'Gmail only' : 'None: the guest chose to stay private',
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
    if (address ? !gmailOk(address) : platform === 'meet') {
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
    if (r.ok) {
      tellCrm(r);
      if (!address) saveMeeting({ start: slot.getTime(), platform, link: r.link, ics: r.ics });
    } else if (!PROBLEMS[r.error] && !reported.current) {
      reported.current = true;
      tellCrm(null);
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

  const links = done && calendarLinks({ ...done, start: slot });
  const close = (e) => e.target === ref.current && setOpen(false);

  return (
    <dialog ref={ref} className="eqp pvb" aria-labelledby="pvb-title" onClose={close} data-lenis-prevent>
      <div className="eqp-top">
        <Picture sizes="200px" className="eqp-logo" src={site.logo.white} alt="GoRealty" />
        <button type="button" className="eqp-x" onClick={() => setOpen(false)}>
          Close <span aria-hidden="true">×</span>
        </button>
      </div>
      <div className="eqp-grid">
        <div className="eqp-intro">
          <h2 className="eqp-vt" id="pvb-title" tabIndex={-1}>
            Real answers. <i>No enquiry form.</i>
          </h2>
          <p className="eqp-lead">
            Meet your dedicated expert advisor for {booking.minutes} minutes. If you prefer, stay anonymous on Zoom
            until you feel confident.
          </p>
          {!done && (
            <a className="pvb-older" href="#enquire" data-older="">
              Prefer to share your number and details?
            </a>
          )}
        </div>
        {done ? (
          <div className="eqp-done" ref={thanks} tabIndex={-1} role="status">
            <p className="pvb-ok">Your meeting is booked</p>
            <p className="eqp-dh">
              {longDate(slot, INDIA)}, <i>{clock(slot, INDIA)}</i>
            </p>
            <p className="pvb-sub">
              India time{zone && `, which is ${when(slot, zone)} in ${cityOf(zone)}`}.{' '}
              {address ? (
                <>
                  The invite is on its way to <b>{address}</b>.
                </>
              ) : (
                <>
                  <b>Please save your link now.</b> We have no email address to send it to.
                </>
              )}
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
            <div className="pvb-back">
              <button type="button" className="eqp-btn" onClick={() => setOpen(false)}>
                Back to the site
              </button>
              {done.start && (
                <button
                  type="button"
                  className="pvb-again"
                  onClick={() => {
                    saveMeeting(null);
                    start();
                  }}
                >
                  Book another time
                </button>
              )}
            </div>
          </div>
        ) : (
          <form className="eqp-form" onSubmit={submit} noValidate>
            <div className={`eqp-f${bad === 'email' ? ' bad' : ''}`}>
              <label htmlFor="pvb-email">Your Gmail (optional on Zoom)</label>
              <input
                id="pvb-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="yourname@gmail.com"
                maxLength={80}
                value={email}
                required={platform === 'meet'}
                aria-describedby={bad === 'email' ? 'pvb-email-err' : undefined}
                aria-invalid={bad === 'email'}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setBad((b) => (b === 'email' ? null : b));
                }}
              />
              {bad === 'email' && (
                <span className="eqp-err" id="pvb-email-err">
                  {address
                    ? 'Please enter a Gmail address, such as yourname@gmail.com.'
                    : 'Google Meet needs your Gmail. To stay anonymous, choose Zoom.'}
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
                  <input
                    type="radio"
                    name="pvb-on"
                    checked={platform === v}
                    onChange={() => {
                      setPlatform(v);
                      if (!address) setBad((b) => (b === 'email' ? null : b));
                    }}
                  />
                  <span>
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        d="M5.5 7h7A2.5 2.5 0 0 1 15 9.5v5a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 3 14.5v-5A2.5 2.5 0 0 1 5.5 7ZM15 12l6-4v8z"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {label}
                  </span>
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
            <div className="pvb-bar">
              <p>
                {slot ? when(slot, INDIA) : 'Choose a day and time'}
                <small>
                  {booking.minutes} minutes on {platformName}
                </small>
              </p>
              <button className="eqp-btn" type="submit" aria-disabled={sending || !days?.length}>
                {sending ? 'Creating your link…' : 'Book my meeting'}
              </button>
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
