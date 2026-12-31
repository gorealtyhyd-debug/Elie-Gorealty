'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { site } from '@/data/site';
import { booking } from '@/data/booking';
import { consent, enquiries, photos } from '@/data/hni';
import { country as byIso, countryOfZone } from '@/data/countries';
import {
  bookMeeting,
  busyTimes,
  calendarLinks,
  freeDays,
  gmailOk,
  meetingAt,
  nearestTime,
} from '@/lib/booking';
import { sendLead } from '@/lib/leads';
import { INDIA, cityOf, clock, dateInIndia, longDate, minutesInIndia, visitorZone, weekday } from '@/lib/webinar';
import Picture from '@/components/ui/Picture';
import FormSelect from '@/components/forms/FormSelect';
import PhoneField, { Flag, nationalNumber, phoneOk } from '@/components/forms/PhoneField';
import TimeWheel from '@/components/forms/TimeWheel';
import { MonthCalendar } from '@/components/forms/WebinarSlots';

const KINDS = ['sale', 'acquire'];
/* The links on this page that lead here, and what each one fills in. */
const LINKS = {
  '#private-sale': { kind: 'sale' },
  '#private-acquisition': { kind: 'acquire' },
  '#appointment': {},
  '#enquire': {}, // Enquire now in the header, the phone menu, the contact bar and the footer
  '#private-meeting': { inPerson: true },
};
const PROBLEMS = {
  taken: 'Someone has just booked that time. Please choose another one.',
  limit: 'Too many meetings were booked just now. Please try again later.',
  invalid: 'Please check your Gmail address and the time, then try again.',
};
const FIRST = Number(booking.first.slice(0, 2)) * 60 + Number(booking.first.slice(3));
const when = (slot, zone) => `${longDate(slot, zone)}, ${clock(slot, zone)}`;
const platformLabel = (p) => booking.platforms.find(([v]) => v === p)[1];
const HALF = '(max-width: 760px) 100vw, 45vw';
const newId = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('');

function scrollHere() {
  const el = document.getElementById('appointment');
  const lenis = window.__lenis;
  if (!lenis) return el.scrollIntoView();
  lenis.start(); // the phone menu pauses it, and may still be closing
  lenis.resize();
  /* pictures above may load during the scroll and push the section down: then go the rest of the way */
  lenis.scrollTo(el, { onComplete: () => Math.abs(el.getBoundingClientRect().top) > 4 && lenis.scrollTo(el) });
}

/**
 * The booking section of HNI Connect. Every Enquire now on this page leads here instead of opening the popup.
 * The visitor picks a time, and may add what they are selling or looking for, a name and a number.
 * The Gmail is required: the invite with the meeting link goes to it.
 * The Google script (apps-script/private-meeting) creates the Zoom or Google Meet link first; the lead then goes to the
 * CRM (Privyr) with that link and the time. Zoom is chosen at the start; Google Meet is the other choice.
 */
export default function PrivateMeeting() {
  const section = useRef(null);
  const form = useRef(null);
  const thanks = useRef(null);
  const request = useRef(null); // { key, id }: trying the same booking again keeps its id, so it is never made twice
  const reported = useRef(false); // a failed booking is sent to the CRM once
  const [kind, setKind] = useState(null);
  const [details, setDetails] = useState({ sale: {}, acquire: {} });
  const [inPerson, setInPerson] = useState(false);
  const [days, setDays] = useState(null); // null while the free times load
  const [date, setDate] = useState(null);
  const [time, setTime] = useState(null); // what the wheel shows, in minutes after midnight in India
  const [zone, setZone] = useState('');
  const [platform, setPlatform] = useState('zoom');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState(byIso('IN'));
  const [email, setEmail] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [bad, setBad] = useState(null); // email, phone or consent
  const [problem, setProblem] = useState(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(null); // { start, platform, link, ics, address }
  const [lost, setLost] = useState(false); // the meeting is booked, but the CRM did not take the details
  const [copied, setCopied] = useState(''); // 'yes', or 'no' when the browser refuses

  /* the pictures here are fetched as soon as the page itself has loaded, so they are ready before the visitor arrives */
  const [early, setEarly] = useState(false);
  useEffect(() => {
    const go = () => setEarly(true);
    if (document.readyState === 'complete') {
      const t = setTimeout(go, 0);
      return () => clearTimeout(t);
    }
    addEventListener('load', go, { once: true });
    return () => removeEventListener('load', go);
  }, []);
  const loading = early ? 'eager' : 'lazy';

  const load = useCallback(async () => {
    const free = freeDays(await busyTimes());
    setDays(free);
    setDate((d) => (free.some((x) => x.date === d) ? d : free[0]?.date));
    setTime((t) => t ?? (free.length ? minutesInIndia(nearestTime(free[0].times, FIRST)) : FIRST));
  }, []);

  /* the links; runs before the page's own click handlers, so Enquire now never leaves the page */
  useEffect(() => {
    const go = (hash) => {
      const link = LINKS[hash];
      if (!link) return false;
      if (link.kind) setKind(link.kind);
      if (link.inPerson) setInPerson(true);
      setTimeout(scrollHere, 60); // after the panel has opened and the phone menu has closed
      return true;
    };
    const onClick = (e) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const href = e.target.closest?.('a[href^="#"], a[href="/#enquire"]')?.getAttribute('href');
      if (href && go(href.replace('/', ''))) e.preventDefault();
    };
    addEventListener('click', onClick, true);
    go(location.hash);
    return () => removeEventListener('click', onClick, true);
  }, []);

  /* the visitor's own country and time zone */
  useEffect(() => {
    const z = visitorZone();
    const own = z && countryOfZone(z);
    /* eslint-disable react-hooks/set-state-in-effect -- only known in the browser */
    if (own) setCountry(own);
    if (own && own.iso !== 'IN') setZone(z);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  /* the photograph and the line above the calendar open as they come into view */
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      (seen) =>
        seen.forEach((e) => {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          e.target.classList.remove('shut');
        }),
      { rootMargin: '0px 0px 10% 0px' } // just before it shows
    );
    form.current?.querySelectorAll('.hn-ph, .hn-cs').forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight) return;
      el.classList.add('shut');
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  /* the free times are read once the visitor comes near */
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        load();
      },
      { rootMargin: '1200px 0px' }
    );
    io.observe(section.current);
    return () => io.disconnect();
  }, [load]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(done.link);
      setCopied('yes');
    } catch {
      setCopied('no');
    }
  };

  /* null only while the times load, or when nothing at all is open */
  const slot = days ? meetingAt(days, date, time) : null;
  const place = zone && countryOfZone(zone);
  const panel = kind && enquiries[kind];
  const address = email.trim().toLowerCase();
  const number = phone.trim() && `+${country.dial} ${nationalNumber(phone, country)}`;
  const fix = (field) => setBad((b) => (b === field ? null : b));
  const pickTime = (t) => {
    setTime(t);
    setProblem(null);
  };
  /* the day chosen always stays: a time that is over on it moves to the closest one */
  const pickDate = (d) => {
    const { times } = days.find((x) => x.date === d);
    if (!times.some((t) => minutesInIndia(t) === time)) setTime(minutesInIndia(nearestTime(times, time)));
    setDate(d);
    setProblem(null);
  };

  /** `meeting` is null when no link came back. Resolves to true when the CRM has the lead. */
  const tellCrm = async (meeting) => {
    const at = when(slot, INDIA);
    const on = platformLabel(platform);
    const shared = [name.trim() && 'Name', number && 'Mobile number', 'Gmail'].filter(Boolean).join(', ');
    const contact = number || address;
    const lead = [
      {
        name: name.trim() || `Private guest (${contact})`,
        phone: number,
        email: address,
        interest: panel ? panel.short : 'Private meeting',
        message: meeting
          ? `Private meeting on ${on} booked for ${at} India time. Join: ${meeting.link}`
          : `Tried to book a private meeting on ${on} for ${at} India time, but no link came back. Please check the calendar and contact them.`,
        form: 'HNI Connect: private meeting',
      },
      {
        'Meeting Link': meeting?.link,
        'Meeting Time (India)': at,
        'Meeting Time (Visitor)': zone ? `${when(slot, zone)} in ${cityOf(zone)}` : null,
        'Meeting Platform': on,
        'Add To Google Calendar': meeting && calendarLinks({ start: slot, link: meeting.link }).google,
        ...(panel && Object.fromEntries(panel.fields.map((f) => [f.label, details[kind][f.label]?.trim()]))),
        'Wants To Meet In Person': inPerson ? 'Yes' : null,
        'Phone Country': number && country.name,
        'Contact Shared': shared,
        'Contact Consent': number && 'Only about this enquiry, around the chosen time. No marketing.',
      },
    ];
    if (await sendLead(...lead)) return true;
    await new Promise((r) => setTimeout(r, 2000));
    return sendLead(...lead);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (sending) return;
    const f = e.currentTarget;
    const wrong = {
      email: !gmailOk(address),
      phone: number && !phoneOk(phone, country),
      consent: number && !agreed,
    };
    const first = Object.keys(wrong).find((k) => wrong[k]);
    if (first) {
      setBad(first);
      f.querySelector(`#hn-${first}`).focus();
      return;
    }
    if (!slot) return;
    const key = [address, slot.getTime(), platform].join();
    if (request.current?.key !== key) request.current = { key, id: newId() };
    setBad(null);
    setProblem(null);
    setSending(true);
    const r = await bookMeeting({ id: request.current.id, email: address, start: slot, platform });
    const booked = r.ok && Boolean(r.link);
    setSending(false);
    if (booked) {
      const meeting = { start: slot.getTime(), platform, link: r.link, ics: r.ics, address };
      setDone(meeting);
      setTimeout(() => {
        scrollHere();
        thanks.current?.focus({ preventScroll: true });
      }, 60);
      setLost(!(await tellCrm(r)));
      return;
    }
    if (!PROBLEMS[r.error] && !reported.current) {
      reported.current = true;
      tellCrm(null);
    }
    setProblem(PROBLEMS[r.error] ? r.error : 'failed');
    if (r.error === 'taken') {
      setDays(null);
      load();
    }
  };

  const again = () => {
    request.current = null;
    reported.current = false;
    setDone(null);
    setLost(false);
    setCopied('');
    setProblem(null);
    setDays(null);
    load();
    setTimeout(scrollHere, 60);
  };

  return (
    <section className="hn hn-when" id="appointment" ref={section}>
      <Picture className="hn-bg" src={photos.paper} alt="" loading={loading} sizes="(max-width: 760px) 300vw, 100vw" />
      <div className="hn-hd">
        <h2>
          {'Real answers. '}
          <em>No enquiry form.</em>
        </h2>
        <p className="hn-sb">
          Meet your dedicated expert advisor for {booking.minutes} minutes. Your Gmail is all we need
          to send the invite. Your name and number are up to you.
        </p>
      </div>
      <div className="pvb hn-meet">
        {done ? (
          <Booked {...{ done, zone, copied, copy, again, lost, thanks }} />
        ) : (
          <form className="hn-form" onSubmit={submit} noValidate ref={form}>
            <div className="hn-ro">
              <div>
                <h3>Which is yours?</h3>
                <div className="hn-kinds" role="group" aria-label="Your enquiry (optional)">
                  {KINDS.map((k) => (
                    <button
                      key={k}
                      type="button"
                      aria-pressed={kind === k}
                      aria-controls="hn-panel"
                      onClick={() => setKind(kind === k ? null : k)}
                    >
                      {enquiries[k].choice}
                    </button>
                  ))}
                </div>
                <div id="hn-panel">
                  {panel && (
                    <div className="hn-panel" key={kind}>
                      <h3>{panel.title}</h3>
                      <p>{panel.text}</p>
                      <div className="hn-fields">
                        {panel.fields.map((f) => {
                          const field = {
                            value: details[kind][f.label] || '',
                            onChange: (ev) =>
                              setDetails({ ...details, [kind]: { ...details[kind], [f.label]: ev.target.value } }),
                          };
                          return (
                            <label key={f.label} className={f.wide ? 'wide' : undefined}>
                              {f.label}
                              {f.options ? (
                                <select {...field}>
                                  <option value="">Please choose</option>
                                  {f.options.map((o) => (
                                    <option key={o}>{o}</option>
                                  ))}
                                </select>
                              ) : (
                                <input type="text" placeholder={f.hint} maxLength={300} {...field} />
                              )}
                            </label>
                          );
                        })}
                      </div>
                      <p className="hn-nt">
                        {panel.note ? `${panel.note} ` : ''}Share only what you are comfortable sharing.
                      </p>
                    </div>
                  )}
                </div>
              </div>
              {/* the letter, until a choice brings its own photograph */}
              <div className="hn-ph" aria-hidden="true">
                <Picture src={photos.note} alt="" loading={loading} sizes={HALF} />
                {KINDS.map((k) => (
                  <Picture
                    key={k}
                    className={kind === k ? 'on' : undefined}
                    src={enquiries[k].img}
                    alt=""
                    loading={loading}
                    sizes={HALF}
                  />
                ))}
              </div>
            </div>
            <div className="hn-cs">
              {inPerson && (
                <p className="hn-room-ask">
                  You would like to meet in person. Your advisor will arrange the room with you on this first call.
                  <button type="button" onClick={() => setInPerson(false)}>
                    Remove
                  </button>
                </p>
              )}
              {days?.length ? (
                <MonthCalendar
                  days={days}
                  date={slot ? dateInIndia(slot) : date}
                  onDate={pickDate}
                />
              ) : days ? (
                <p className="pvb-wait">
                  Every time is taken at the moment. Please call <a href={`tel:${site.phone}`}>{site.phoneLabel}</a>.
                </p>
              ) : (
                <p className="pvb-wait" role="status">
                  Finding free times…
                </p>
              )}
              <div className="hn-c2">
                <h3>Your time, India</h3>
                {days?.length > 0 && (
                  <div className={`pvb-time${zone ? ' two' : ''}`}>
                    <TimeWheel value={time} onChange={pickTime} label="Meeting time, India" />
                    {zone && (
                      <div className="pvb-there">
                        <Flag c={place} />
                        {place.zones.length > 1 ? (
                          <FormSelect
                            id="hn-city"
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
                  </div>
                )}
                <fieldset className={`eqp-sg pvb-on ${platform}`}>
                  <legend>Where should we meet?</legend>
                  {booking.platforms.map(([v, label]) => (
                    <label key={v}>
                      <input
                        type="radio"
                        name="hn-on"
                        checked={platform === v}
                        onChange={() => setPlatform(v)}
                      />
                      <span>{label}</span>
                    </label>
                  ))}
                </fieldset>
              </div>
              <div className="hn-c3">
                <div className="hn-you">
                  <h3>Your details</h3>
                  <div className="hn-fields">
                    <label className="wide">
                      Name (optional)
                      <input
                        name="name"
                        autoComplete="name"
                        maxLength={80}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </label>
                  </div>
                  <div className="hn-tel">
                    <PhoneField
                      id="hn-phone"
                      label="Mobile number (optional)"
                      value={phone}
                      onChange={(v) => {
                        setPhone(v);
                        fix('phone');
                        if (!v.trim()) fix('consent');
                      }}
                      country={country}
                      onCountry={setCountry}
                      bad={bad === 'phone'}
                    />
                  </div>
                  {number && (
                    <label className="hn-ok">
                      <input
                        id="hn-consent"
                        type="checkbox"
                        checked={agreed}
                        aria-describedby={bad === 'consent' ? 'hn-consent-err' : undefined}
                        onChange={(e) => {
                          setAgreed(e.target.checked);
                          fix('consent');
                        }}
                      />
                      <span>
                        {consent}
                        {bad === 'consent' && (
                          <span className="eqp-err" id="hn-consent-err">
                            Please tick this so we may use your number, or leave the number empty.
                          </span>
                        )}
                      </span>
                    </label>
                  )}
                  <div className="hn-fields">
                    <label className="wide">
                      Gmail (required)
                      <input
                        id="hn-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="yourname@gmail.com"
                        maxLength={80}
                        value={email}
                        aria-invalid={bad === 'email'}
                        aria-describedby="hn-email-note"
                        onChange={(e) => {
                          setEmail(e.target.value);
                          fix('email');
                        }}
                      />
                    </label>
                  </div>
                  <p id="hn-email-note" aria-live="polite" className={bad === 'email' ? 'eqp-err' : 'hn-hint'}>
                    {bad !== 'email'
                      ? 'We send your invite and meeting link to this address.'
                      : address
                        ? 'Please enter a Gmail address, such as yourname@gmail.com.'
                        : 'Please enter your Gmail address so we can send your invite.'}
                  </p>
                </div>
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
                    {slot ? when(slot, INDIA) : 'Choose a time'}
                    <small>
                      {booking.minutes} minutes on {platformLabel(platform)}, India time
                    </small>
                  </p>
                  <button className="eqp-btn" type="submit" aria-disabled={sending || !days?.length}>
                    {sending ? 'Creating your link…' : 'Book my meeting'}
                  </button>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

/** The booked meeting: its link, and the buttons that add it to a calendar. */
function Booked({ done, zone, copied, copy, again, lost, thanks }) {
  const slot = new Date(done.start);
  const links = calendarLinks({ ...done, start: slot });
  const day = dateInIndia(slot);
  return (
    <div className="eqp-done hn-card" ref={thanks} tabIndex={-1} role="status">
      <p className="pvb-ok">Your meeting is booked</p>
      <div className="pvb-day">
        <MonthCalendar days={[{ date: day, times: [slot] }]} date={day} />
        <div className="pvb-add">
          <p>Add it to your calendar</p>
          {[
            ['google', 'Google Calendar'],
            ['outlook', 'Outlook'],
            ['iphone', 'iPhone'],
          ].map(([to, label]) => (
            <a key={to} href={links[to]} target="_blank" rel="noopener">
              <Icon d="M6.5 5h11a3 3 0 0 1 3 3v9.500a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3ZM3.5 10h17M8 2.800v4M16 2.800v4M12 12.700v5M9.500 15.200h5" />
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
        The invite is on its way to <b>{done.address}</b>.
        <a className="hn-link" href={done.link} target="_blank" rel="noopener">
          {done.link}
        </a>
      </p>
      {lost && (
        <p className="pvb-sub" role="alert">
          Your meeting is safe, but the other details you typed did not reach us. You can share them on the call.
        </p>
      )}
      <div className="pvb-bar pvb-final">
        <Picture sizes="(max-width:1000px) 100vw, 700px" src={booking.photo} />
        <p className="eqp-dh">
          {longDate(slot, INDIA)}, <span>{clock(slot, INDIA)}</span>
          <small>
            {booking.minutes} minutes on {platformLabel(done.platform)}, India time
          </small>
        </p>
        <button type="button" className="eqp-btn" onClick={copy}>
          <Icon d="M11.500 8.500h6a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3ZM15.500 8.500v-2a3 3 0 0 0-3-3h-6a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h2" />
          <span aria-live="polite">{copied === 'yes' ? 'Copied' : 'Copy link'}</span>
        </button>
      </div>
      {copied === 'no' && (
        <p className="pvb-sub" role="alert">
          Your browser did not let us copy it. Please save the link shown above.
        </p>
      )}
      <div className="pvb-back">
        <button type="button" onClick={again}>
          Book another time
        </button>
      </div>
    </div>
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
