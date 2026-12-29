// Original artwork: light spilling from an open tomb at dawn.
export default function HeroScene() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMaxYMax slice"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-80 w-full sm:h-96 lg:h-full"
    >
      <defs>
        <radialGradient id="door" cx="50%" cy="62%" r="65%">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset="0.45" stopColor="#ffdf9e" />
          <stop offset="1" stopColor="#e2932f" />
        </radialGradient>
        <radialGradient id="halo">
          <stop offset="0" stopColor="#ffc665" stopOpacity="0.75" />
          <stop offset="0.35" stopColor="#d97f22" stopOpacity="0.3" />
          <stop offset="1" stopColor="#d97f22" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="spill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd890" stopOpacity="0.85" />
          <stop offset="1" stopColor="#d97f22" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="rock" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#24170d" />
          <stop offset="1" stopColor="#0c0805" />
        </linearGradient>
        <linearGradient id="stone" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a8682a" />
          <stop offset="0.22" stopColor="#4a2e17" />
          <stop offset="1" stopColor="#1a100a" />
        </linearGradient>
      </defs>

      <path
        d="M560 900 L640 800 L735 742 L800 640 L880 590 L930 468 L1015 415 L1085 330 L1200 292 L1300 318 L1395 280 L1490 335 L1600 312 V900 Z"
        fill="url(#rock)"
      />
      <path
        d="M930 468 L960 560 L925 640 M1085 330 L1060 420 M1395 280 L1420 390 L1390 470 M1490 335 L1530 480 L1505 610"
        fill="none"
        stroke="#3a2513"
        strokeWidth="3"
      />
      <path d="M0 900 V835 Q420 770 820 778 T1600 762 V900 Z" fill="#0a0604" />

      <g className="tomb-light">
        <circle cx="1170" cy="630" r="430" fill="url(#halo)" />
        <path d="M1090 772 H1250 L1420 900 H860 Z" fill="url(#spill)" />
      </g>
      <path
        d="M1086 774 V622 Q1090 528 1170 522 Q1250 528 1254 622 V774 Z"
        fill="url(#door)"
      />
      <circle cx="1356" cy="668" r="112" fill="url(#stone)" />
      <circle cx="1356" cy="668" r="76" fill="none" stroke="#5e3b1c" strokeWidth="3" opacity="0.6" />
    </svg>
  );
}
