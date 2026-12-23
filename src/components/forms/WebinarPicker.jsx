'use client';
import { useEffect, useRef, useState } from 'react';
import { INDIA, cityOf, clock, longDate, weekday } from '@/lib/webinar';
import WebinarSlots from '@/components/forms/WebinarSlots';

/** '7:00 pm India, 8:30 am New York' (with the weekday when it is another day there) */
const both = (slot, zone) => {
  const other = zone && weekday(slot, zone) !== weekday(slot, INDIA) ? ` ${weekday(slot, zone)}` : '';
  return `${clock(slot, INDIA)} India${zone ? `, ${clock(slot, zone)}${other} ${cityOf(zone)}` : ''}`;
};

/** The button in the NRI form: opens the calendar, then shows the chosen slot. */
export function SlotButton({ slot, zone, onOpen, bad }) {
  return (
    <div className="eqp-sb">
      <button
        type="button"
        id="eqp-slot"
        aria-haspopup="dialog"
        aria-describedby={bad ? 'eqp-slot-err' : undefined}
        onClick={onOpen}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
          <g strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="4" y="5.5" width="16" height="14.5" rx="2.5" />
            <path d="M4 10h16M8.500 3.500v4M15.500 3.500v4" />
          </g>
        </svg>
        {slot ? (
          <>
            <span className="eqp-sv">
              <b>{longDate(slot, INDIA)}</b>
              {both(slot, zone)}
            </span>
            <u>Change</u>
          </>
        ) : (
          <>
            <span>Book my webinar slot</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="m9 5 7 7-7 7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </>
        )}
      </button>
      {bad && (
        <span className="eqp-err" id="eqp-slot-err">
          Please choose your webinar slot.
        </span>
      )}
    </div>
  );
}

/** Full-screen webinar calendar. The choice counts only after "Confirm slot"; closing it keeps the earlier one. */
export default function WebinarPicker({ days, slot, onConfirm, onClose, country, zone, onZone }) {
  const ref = useRef(null);
  const start = days.find((d) => d.times.some((t) => t.getTime() === slot?.getTime())) || days[0];
  const [date, setDate] = useState(start.date);
  const [draft, setDraft] = useState(slot);
  const [bad, setBad] = useState(false);

  useEffect(() => {
    const d = ref.current;
    if (!d.open) d.showModal();
    d.querySelector('#eqs-title').focus({ preventScroll: true });
  }, []);

  const confirm = () => {
    if (!draft) {
      setBad(true);
      ref.current.querySelector('[name=slot]')?.focus();
      return;
    }
    onConfirm(draft);
    ref.current.close();
  };
  const day = days.find((d) => d.date === date);

  return (
    <dialog ref={ref} className="eqs" aria-labelledby="eqs-title" onClose={onClose} data-lenis-prevent>
      <div className="eqs-in">
        <div className="eqs-h">
          <h2 id="eqs-title" tabIndex={-1}>
            Choose your <i>webinar slot</i>
          </h2>
          <button type="button" aria-label="Close the calendar" onClick={() => ref.current.close()}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="M5 5l14 14M19 5 5 19" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <WebinarSlots
          days={days}
          date={date}
          onDate={(d) => {
            if (d === date) return;
            setDate(d);
            setDraft(null);
          }}
          slot={draft}
          onSlot={(t) => {
            setDraft(t);
            setBad(false);
          }}
          country={country}
          zone={zone}
          onZone={onZone}
          bad={bad}
        />
        <div className="eqs-f">
          <p aria-live="polite">
            <b>{longDate(day.times[0], INDIA)}</b>
            {draft ? both(draft, zone) : 'Choose a time'}
          </p>
          <button type="button" className="eqp-btn" onClick={confirm}>
            Confirm slot
          </button>
        </div>
      </div>
    </dialog>
  );
}
