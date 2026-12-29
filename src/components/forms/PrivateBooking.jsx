'use client';
import { useEffect, useRef, useState } from 'react';
import { site } from '@/data/site';
import { booking } from '@/data/booking';
import { countryOfZone } from '@/data/countries';
import {
  bookMeeting,
  busyTimes,
  calendarLinks,
  freeDays,
  gmailOk,
  nearestTime,
  saveMeeting,
  savedMeeting,
} from '@/lib/booking';
import { sendLead } from '@/lib/leads';
import { INDIA, cityOf, clock, dateInIndia, longDate, minutesInIndia, visitorZone, weekday } from '@/lib/webinar';
import Picture from '@/components/ui/Picture';
import FormSelect from '@/components/forms/FormSelect';
import { Flag } from '@/components/forms/PhoneField';
import TimeWheel from '@/components/forms/TimeWheel';
import { MonthCalendar } from '@/components/forms/WebinarSlots';

const PROBLEMS = {
  taken: 'Someone has just booked that time. Please choose another one.',
  limit: 'Too many meetings were booked just now. Please try again later.',
  invalid: 'Please check your Gmail address and the time, then try again.',
};
const FIRST = minutesOf(booking.first);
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
  const [time, setTime] = useState(null); // what the wheel shows, in minutes after midnight in India
  const [zone, setZone] = useState('');
  const [platform, setPlatform] = useState('zoom');
  const [bad, setBad] = useState(null);
  const [problem, setProblem] = useState(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(null); // { link, ics, start }: start only when an earlier meeting is shown again
  const [copied, setCopied] = useState(''); // 'yes', or 'no' when the browser refuses

  const load = async () => {
    const at = visit.current;
    const busy = await busyTimes();
    if (at !== visit.current) return;
    const free = freeDays(busy);
    setDays(free);
    setDate((d) => (free.some((x) => x.date === d) ? d : free[0]?.date));
    setTime((t) => t ?? (free.length ? minutesInIndia(nearestTime(free[0].times, FIRST)) : FIRST));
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
    setTime(null);
    setPlatform(kept ? kept.platform : 'zoom');
    setBad(null);
    setProblem(null);
    setSending(false);
    setDone(kept);
    setCopied('');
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

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(done.link);
      setCopied('yes');
    } catch {
      setCopied('no');
    }
  };

  const times = days?.find((d) => d.date === date)?.times || [];
  /* null when the time on the wheel is taken or too soon */
  const slot = done?.start ? new Date(done.start) : times.find((t) => minutesInIndia(t) === time) || null;
  const near = !slot && times.length > 0 && nearestTime(times, time);
  const pickTime = (t) => {
    setTime(t);
    setProblem(null);
  };
  const place = zone && countryOfZone(zone);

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
      f.querySelector('.pvb-near button')?.focus();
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
      setDays(null);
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
            <div className="pvb-day">
              <MonthCalendar days={[{ date: dateInIndia(slot), times: [slot] }]} date={dateInIndia(slot)} />
              <div className="pvb-add">
                <p>Add it to your calendar</p>
                {[
                  ['google', 'Google Calendar'],
                  ['outlook', 'Outlook'],
                  ['iphone', 'iPhone'],
                ].map(([to, label]) => (
                  <a key={to} href={links[to]} target="_blank" rel="noopener">
                    <Icon d="M6.5 5h11a3 3 0 0 1 3 3v9.5a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3ZM3.5 10h17M8 2.8v4M16 2.8v4M12 12.7v5M9.5 15.2h5" />
                    {label}
                  </a>
                ))}
              </div>
            </div>
            <p className="pvb-sub">
              {zone && (
                <span>
                  That is {when(slot, zone)} in {cityOf(zone)}.
                </span>
              )}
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
            <div className="pvb-bar pvb-final">
              <Picture sizes="(max-width:1000px) 100vw, 700px" src={booking.photo} />
              <p className="eqp-dh">
                {longDate(slot, INDIA)}, <span>{clock(slot, INDIA)}</span>
                <small>
                  {booking.minutes} minutes on {platformName}, India time
                </small>
              </p>
              <button type="button" className="eqp-btn" onClick={copy}>
                <Icon d="M11.5 8.5h6a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3ZM15.5 8.5v-2a3 3 0 0 0-3-3h-6a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h2" />
                <span aria-live="polite">{copied === 'yes' ? 'Copied' : 'Copy link'}</span>
              </button>
            </div>
            {copied === 'no' && (
              <p className="pvb-sub" role="alert">
                Your browser did not let us copy it. Please save this link:{' '}
                <a href={done.link} target="_blank" rel="noopener">
                  {done.link}
                </a>
              </p>
            )}
            <div className="pvb-back">
              <button type="button" onClick={() => setOpen(false)}>
                Back to the site
              </button>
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
              <div className="eqp-slots">
                <MonthCalendar
                  days={days}
                  date={date}
                  onDate={(d) => {
                    setDate(d);
                    setProblem(null);
                  }}
                />
                <div className={`pvb-time${zone ? ' two' : ''}`}>
                  <p>India time</p>
                  <TimeWheel value={time} onChange={pickTime} label="Meeting time, India" />
                  {zone && (
                    <div className="pvb-there">
                      <Flag c={place} />
                      {place.zones.length > 1 ? (
                        <FormSelect
                          id="pvb-city"
                          label="Your city"
                          value={zone}
                          onChange={setZone}
                          options={[...new Set([...place.zones, zone])].map((z) => ({
                            value: z,
                            label: cityOf(z),
                            side: slot && clock(slot, z),
                          }))}
                        />
                      ) : (
                        cityOf(zone)
                      )}
                      {slot && (
                        <b>
                          {clock(slot, zone)}
                          {weekday(slot, zone) !== weekday(slot, INDIA) && ` ${weekday(slot, zone)}`}
                        </b>
                      )}
                    </div>
                  )}
                  <div className="pvb-near" role="status">
                    {near && (
                      <>
                        This time is not free.{' '}
                        <button type="button" onClick={() => pickTime(minutesInIndia(near))}>
                          Choose {clock(near, INDIA)}
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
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
                {slot ? when(slot, INDIA) : 'Choose a free time'}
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

/** A line icon on a 24 grid. */
function Icon({ d }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
      <path d={d} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** '11:00' as minutes after midnight */
function minutesOf(text) {
  const [h, m] = text.split(':').map(Number);
  return h * 60 + m;
}

/** A new id for a booking request. */
function newId() {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('');
}
