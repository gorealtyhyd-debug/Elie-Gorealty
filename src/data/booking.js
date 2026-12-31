/* The booking section of HNI Connect. To close some hours, put an event in the GoRealty Google Calendar. */
export const booking = {
  /** Length of a meeting; the Google script (apps-script/private-meeting) has the same number */
  photo: '/assets/img/gorealty-hyderabad-hni-glass-residence-at-dusk.webp', // behind the date once it is booked
  minutes: 30,
  /** Any day (0 Sunday ... 6 Saturday), at any time, day or night, in steps of 15 minutes, India time */
  days: [0, 1, 2, 3, 4, 5, 6],
  times: Array.from(
    { length: 96 },
    (_, i) => `${String(Math.floor(i / 4)).padStart(2, '0')}:${String((i % 4) * 15).padStart(2, '0')}`
  ),
  /** Days that differ: { '2027-01-14': [] } closes that day */
  special: {},
  /** Dates can be booked until the end of the month this many months from now */
  monthsAhead: 6,
  /** A time can be picked until this many hours before it starts; the Google script needs more than one hour */
  noticeHours: 1.25,
  /** The time the wheel shows first */
  first: '11:00',
  title: 'Private meeting with GoRealty',
  platforms: [
    ['zoom', 'Zoom'],
    ['meet', 'Google Meet'],
  ],
};
