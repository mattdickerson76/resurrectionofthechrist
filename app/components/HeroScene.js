// Original artwork: light spilling from an open tomb at dawn.
export default function HeroScene() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1600 420"
      preserveAspectRatio="xMidYMax slice"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-72 w-full overflow-visible sm:h-80"
    >
      <defs>
        <radialGradient id="door" cx="50%" cy="65%" r="65%">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset="0.45" stopColor="#ffdf9e" />
          <stop offset="1" stopColor="#e2932f" />
        </radialGradient>
        <radialGradient id="halo">
          <stop offset="0" stopColor="#ffc665" stopOpacity="0.7" />
          <stop offset="0.35" stopColor="#d97f22" stopOpacity="0.26" />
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
        d="M0 420 V330 L130 296 L250 312 L370 238 L455 222 L540 142 L625 118 L700 62 L790 44 L880 58 L965 38 L1050 96 L1130 116 L1210 196 L1320 226 L1440 296 L1600 316 V420 Z"
        fill="url(#rock)"
      />
      <path
        d="M540 142 L562 210 L538 268 M700 62 L684 116 M965 38 L984 98 L966 140 M1130 116 L1112 190 L1134 262"
        fill="none"
        stroke="#3a2513"
        strokeWidth="2.5"
      />
      <path d="M0 420 V372 Q420 332 800 340 T1600 366 V420 Z" fill="#0a0604" />

      <g className="tomb-light">
        <circle cx="800" cy="240" r="380" fill="url(#halo)" />
        <path d="M738 338 H862 L1010 420 H590 Z" fill="url(#spill)" />
      </g>
      <path
        d="M736 340 V212 Q740 138 800 132 Q860 138 864 212 V340 Z"
        fill="url(#door)"
      />
      <circle cx="946" cy="256" r="87" fill="url(#stone)" />
      <circle cx="946" cy="256" r="58" fill="none" stroke="#5e3b1c" strokeWidth="2.5" opacity="0.6" />
    </svg>
  );
}
