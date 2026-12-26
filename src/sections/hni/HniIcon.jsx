const PATHS = {
  call: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2M21 3l-6 6M15 3l6 6',
  bell: 'M6 9a6 6 0 0 1 12 0c0 6 2 7 2 8H4c0-1 2-2 2-8M10 20a2 2 0 0 0 4 0M3 3l18 18',
  lock: 'M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3M12 15v2',
  eye: 'M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6M12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M4 20 20 4',
  person: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4 21c0-5 4-7 8-7s8 2 8 7',
  door: 'M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17M3 21h18M14.5 12v1',
  house: 'M4 11 12 4l8 7M6 10v10h12V10M10 20v-6h4v6',
  key: 'M8 9a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 13h9M18 13v3M15 13v2',
  calendar: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  chat: 'M4 5h16v11H11l-4 4v-4H4z',
};

/** A thin line icon on a small gold disc. */
export default function HniIcon({ name }) {
  return (
    <i className="hn-ic" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d={PATHS[name]} />
      </svg>
    </i>
  );
}
