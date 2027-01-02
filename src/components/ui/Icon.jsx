/* Line icons used across the site (24 x 24, stroked by the .i class in the design CSS). */
const PATHS = {
  globe: ['M3.4 12h17.2M12 3.4c2.6 2.5 3.8 5.4 3.8 8.6s-1.2 6.1-3.8 8.6c-2.6-2.5-3.8-5.4-3.8-8.6s1.2-6.1 3.8-8.6z'],
  briefcase: ['M8.5 7.5V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5', 'M3.5 12.5c5.4 2.6 11.6 2.6 17 0M12 13.6v2'],
  close: ['M6 6l12 12M18 6 6 18'],
  home: ['M3.5 11 12 4l8.5 7', 'M5.5 9.5V20h13V9.5'],
  grid: null,
  chevronRight: ['m9 5 7 7-7 7'],
  chevronDown: ['m6 9 6 6 6-6'],
  building: ['M5 21V4.5h9V21M14 9h5v12M3 21h18', 'M8 8h3M8 11.5h3M8 15h3'],
  villa: ['M3.5 11 12 4l8.5 7', 'M5.5 9.5V20h13V9.5', 'M10 20v-5h4v5'],
  plot: ['M3 17l5-10 8 3 5 7z', 'M8 7v10M16 10v7'],
  launch: ['M12 3c3 2.4 4.5 5.6 4.5 9.5V16h-9v-3.5C7.5 8.6 9 5.4 12 3z', 'M7.5 12l-3 3v3.5l3-2M16.5 12l3 3v3.5l-3-2M10.5 19v2M13.5 19v2'],
  office: ['M3 21h18M6 21V4h12v17', 'M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4'],
  services: ['M14.5 6.5a4 4 0 0 0-5.3 5.3L4 17v3h3l5.2-5.2a4 4 0 0 0 5.3-5.3l-2.6 2.6-2.4-.4-.4-2.4z'],
  faq: ['M9.6 9.4a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.6M12 16.8v.2'],
  about: ['M4.5 20c1.2-3.8 4-5.6 7.5-5.6s6.3 1.8 7.5 5.6'],
  blog: ['M5.5 3.5H15l3.5 3.5v13.5h-13z', 'M9 9h3M9 12.5h6M9 16h6'],
  phone: [
    'M5 4.5h3.2l1.6 4-2 1.3a10.5 10.5 0 0 0 6.4 6.4l1.3-2 4 1.6V19a1.6 1.6 0 0 1-1.7 1.5C10.5 20 4 13.5 3.5 6.2A1.6 1.6 0 0 1 5 4.5z',
  ],
  mail: ['m4.5 7 7.5 6 7.5-6'],
  whatsapp: [
    'M4 20l1.2-4A8.2 8.2 0 1 1 8 18.9zM9 8.6c.2 2.6 3.6 6 6.3 6.4l1-1.4-1.9-1-.9.8a5 5 0 0 1-2.4-2.4l.8-.9-1-1.9z',
  ],
  cube: ['M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5'],
  calc: ['M6 3h12v18H6zM9 7h6M9 12h0M12 12h0M15 12h0M9 16h0M12 16h0M15 16h0'],
  download: ['M12 4v11M7 11l5 5 5-5M4 20h16'],
  expand: ['M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'],
  plus: ['M12 5v14M5 12h14'],
  minus: ['M5 12h14'],
  arrowLeft: ['M19 12H5M11 6l-6 6 6 6'],
  arrowRight: ['M5 12h14M13 6l6 6-6 6'],
  play: ['M8 5l11 7-11 7z'],
  photos: ['M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4'],
  plans: ['M4 4h16v16H4zM4 11h7V4M11 20v-5M15 11h5M15 11v4'],
  clock: ['M12 7v5l3.5 2'],
};
const EXTRA = {
  grid: (
    <>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.2" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.2" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.2" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.2" />
    </>
  ),
  briefcase: <rect x="3.5" y="7.5" width="17" height="12" rx="2" />,
  globe: <circle cx="12" cy="12" r="8.6" />,
  clock: <circle cx="12" cy="12" r="8.5" />,
  more: (
    <>
      <circle cx="5.5" cy="12" r="1.2" />
      <circle cx="12" cy="12" r="1.2" />
      <circle cx="18.5" cy="12" r="1.2" />
    </>
  ),
  faq: <circle cx="12" cy="12" r="8.5" />,
  about: <circle cx="12" cy="8" r="3.6" />,
  launch: <circle cx="12" cy="10" r="1.6" />,
  mail: <rect x="3.5" y="5.5" width="17" height="13" rx="2" />,
};

/** <Icon name="phone" /> or <Icon d="M..." /> for a one-off path. */
export default function Icon({ name, d, className = 'i' }) {
  const paths = d ? [d] : PATHS[name] || [];
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      {EXTRA[name]}
      {paths.map((p) => (
        <path key={p} d={p} />
      ))}
    </svg>
  );
}
