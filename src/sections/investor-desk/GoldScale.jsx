import { deskPhotos } from '@/data/investorDesk';

const small = (src) => src.replace('.webp', '-960w.webp');

/** A gold scale: the brochure's 3.6% on one side, the 2.5% that reaches the bank on the other. */
export default function GoldScale() {
  return (
    <svg
      className="iv-scale"
      viewBox="0 0 800 640"
      role="img"
      aria-label="A scale: 3.6 percent in the brochure, 2.5 percent in your bank"
    >
      <defs>
        <linearGradient id="iv-sg" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#f6e3b6" />
          <stop offset=".5" stopColor="#c9a877" />
          <stop offset="1" stopColor="#8d6a36" />
        </linearGradient>
        <clipPath id="iv-s1">
          <circle cx="160" cy="330" r="118" />
        </clipPath>
        <clipPath id="iv-s2">
          <circle cx="640" cy="440" r="118" />
        </clipPath>
        <filter id="iv-ss">
          <feDropShadow dy="16" stdDeviation="12" floodColor="#3c280a" floodOpacity=".4" />
        </filter>
      </defs>
      <g filter="url(#iv-ss)">
        <path d="M392 110h16l10 470h-36zM290 612q0-36 110-36t110 36z" fill="url(#iv-sg)" />
        <path d="M155 92 645 202" stroke="url(#iv-sg)" strokeWidth="14" strokeLinecap="round" />
        <circle cx="400" cy="147" r="26" fill="url(#iv-sg)" />
        <path d="M160 94 62 310M160 94 258 310M640 202 542 420M640 202 738 420" stroke="#a98350" strokeWidth="2.5" />
        <circle cx="160" cy="330" r="127" fill="url(#iv-sg)" />
        <circle cx="640" cy="440" r="127" fill="url(#iv-sg)" />
      </g>
      <image
        href={small(deskPhotos.brochure)}
        x="0"
        y="212"
        width="420"
        height="236"
        preserveAspectRatio="xMidYMid slice"
        clipPath="url(#iv-s1)"
      />
      <image
        href={small(deskPhotos.bank)}
        x="400"
        y="322"
        width="480"
        height="236"
        preserveAspectRatio="xMidYMid slice"
        clipPath="url(#iv-s2)"
      />
      <g fill="#0c1628" fillOpacity=".5">
        <circle cx="160" cy="330" r="118" />
        <circle cx="640" cy="440" r="118" />
      </g>
      <g fill="#fbf8f2" textAnchor="middle">
        <text x="160" y="342" fontSize="76">
          3.6%
        </text>
        <text className="iv-sl" x="160" y="378" fontSize="25">
          in the brochure
        </text>
        <text x="640" y="452" fontSize="76">
          2.5%
        </text>
        <text className="iv-sl" x="640" y="488" fontSize="25">
          in your bank
        </text>
      </g>
    </svg>
  );
}
