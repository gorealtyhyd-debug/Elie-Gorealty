/*
 * The NRI webinar in the Enquire now popup: the video, and the days and times a visitor can pick.
 * Change the days and times here; nothing else needs to be touched.
 */
export const webinar = {
  /** The YouTube video: the part after youtu.be/ */
  video: 'vzBxZ0gNOWg',
  videoTitle: 'GoRealty exclusive webinar: mega villa communities in South Hyderabad',

  /** Days it runs every week: 0 Sunday, 1 Monday ... 6 Saturday */
  days: [0, 1, 2, 3, 4, 5, 6],
  /** Start times on those days, India time, 24-hour clock */
  times: ['11:00', '17:00', '19:00', '20:30'],
  /**
   * Days that differ from the weekly plan. A list of times replaces that day's times (it can also be a day without a
   * weekly webinar), and an empty list closes the day, e.g. { '2027-01-14': [], '2027-01-15': ['19:00'] }
   */
  special: {},

  /** Dates can be booked until the end of the month this many months from now */
  monthsAhead: 6,
  /** A time can be picked until this many hours before it starts */
  noticeHours: 6,
};
