const LEAF = 'M0 0C14-22 44-24 62 0C44 22 14 20 0 0Z';

/** The gold behind the tree: laptop and phone have their own drawing, so every note sits beside its branch on both. */
const Tree = ({ id, className, box, trunk, branches, branch, leaves, base }) => (
  <svg className={`iv-tree ${className}`} viewBox={box} aria-hidden="true">
    <defs>
      <linearGradient id={`${id}-l`} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#f6e3b6" />
        <stop offset=".45" stopColor="#c9a877" />
        <stop offset="1" stopColor="#8f6b37" />
      </linearGradient>
      <linearGradient id={`${id}-w`}>
        <stop stopColor="#8f6b37" />
        <stop offset=".3" stopColor="#f4e2b8" />
        <stop offset=".62" stopColor="#c9a877" />
        <stop offset="1" stopColor="#7d5b2c" />
      </linearGradient>
    </defs>
    <ellipse {...base} fill="rgba(60,40,10,.2)" />
    <g>
      <path d={trunk} fill={`url(#${id}-w)`} />
      <path d={branches} fill="none" stroke={`url(#${id}-l)`} strokeWidth={branch} strokeLinecap="round" />
      {leaves.map(([x, y, turn, scale]) => (
        <path
          key={`${x} ${y} ${turn}`}
          d={LEAF}
          fill={`url(#${id}-l)`}
          transform={`translate(${x} ${y}) rotate(${turn}) scale(${scale})`}
        />
      ))}
    </g>
  </svg>
);

/** A leaf on each side of the trunk. */
const pair = (mid, gap, y, turn, scale) => [
  [mid - gap, y, turn - 180, scale],
  [mid + gap, y, -turn, scale],
];

const laptop = [
  [500, 62, -90, 1.2],
  ...pair(500, 2, 110, 30, 1),
  ...pair(500, 4, 170, 25, 0.9),
  ...pair(500, 80, 250, 60, 0.9),
  ...pair(500, 70, 262, -60, 0.7),
  ...pair(500, 4, 350, 30, 1),
  ...pair(500, 80, 452, 70, 0.9),
  ...pair(500, 60, 456, -70, 0.7),
  ...pair(500, 8, 580, 30, 0.8),
];
const phone = [
  [195, 46, -90, 0.62],
  ...pair(195, 2, 66, 32, 0.6),
  ...pair(195, 2, 96, 24, 0.56),
  ...pair(195, 29, 149, 68, 0.42),
  ...pair(195, 19, 151, -62, 0.3),
  ...[196, 238, 280, 514, 556, 598].flatMap((y) => pair(195, 2, y, 50, 0.24)),
  [195, 372, -128, 0.6],
  [195, 372, -52, 0.6],
  ...pair(195, 2, 402, 22, 0.52),
  ...pair(195, 29, 467, 68, 0.42),
  ...pair(195, 19, 469, -62, 0.3),
];

export default function GoldTree() {
  return (
    <>
      <Tree
        id="iv-tl"
        className="nr-lap"
        box="0 0 1000 720"
        base={{ cx: 500, cy: 700, rx: 190, ry: 15 }}
        trunk="M470 700C488 560 486 420 494 60L506 60C514 420 512 560 530 700Z"
        branches="M494 470Q407 440 330 470M506 470Q593 440 670 470M495 260Q412 250 330 190M505 260Q588 250 670 190"
        branch={11}
        leaves={laptop}
      />
      <Tree
        id="iv-tp"
        className="nr-ph"
        box="0 0 390 668"
        base={{ cx: 195, cy: 656, rx: 96, ry: 9 }}
        trunk="M177 656C190 560 189 300 192 40L198 40C201 300 200 560 213 656Z"
        branches="M191 150Q158 146 132 112M199 150Q232 146 258 112M191 468Q158 464 132 430M199 468Q232 464 258 430"
        branch={7}
        leaves={phone}
      />
    </>
  );
}
