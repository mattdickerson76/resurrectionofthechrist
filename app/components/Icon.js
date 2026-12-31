// Simple line drawings made for this site. Decorative, so screen readers
// skip them. Add a new one by adding a name and its lines below.
const paths = {
  // Cast
  cross: 'M24 8v32M15 18h18M10 8l4 4M38 8l-4 4M8 28l5-2M40 28l-5-2',
  jar: 'M17 7h14M20 7v6c-6 3-10 8-10 15 0 8 6 13 14 13s14-5 14-13c0-7-4-12-10-15V7M11 25h26',
  star: 'M24 6l4 14 14 4-14 4-4 14-4-14-14-4 14-4z',
  key: 'M24 16a8 8 0 1 1-16 0 8 8 0 0 1 16 0zM22 22l18 18M35 35l5-5M29 29l4-4',
  column: 'M11 7h26M15 7v6h18V7M18 13v23M24 13v23M30 13v23M14 36h20M10 41h28',
  tent: 'M22 12L5 40h34zM22 23l-6 17M22 23l6 17M39 7v8M35 11h8',
  // Scripture
  sealed: 'M9 40V22a15 15 0 0 1 30 0v18M5 40h38M33 30a9 9 0 1 1-18 0 9 9 0 0 1 18 0z',
  descent: 'M6 12h9v8h9v8h9v8h9M35 6v15M29 15l6 6 6-6',
  open: 'M6 40V22a10 10 0 0 1 20 0v18M3 40h42M43 32a8 8 0 1 1-16 0 8 8 0 0 1 16 0z',
  olive: 'M9 41c6-13 16-23 30-32M19 27c-6 1-9-2-10-8 6-1 10 2 10 8zM28 18c-5-2-7-6-5-11 5 1 8 6 5 11zM27 20c1 6 5 9 11 7-1-6-5-9-11-7zM18 30c1 6 5 9 11 7-1-6-5-9-11-7z',
  road: 'M19 8L7 41M29 8l12 33M24 9v5M24 20v6M24 33v7',
  hand: 'M16 27V13a3 3 0 0 1 6 0v10M22 22V10a3 3 0 0 1 6 0v12M28 23V13a3 3 0 0 1 6 0v15c0 8-4 13-11 13-5 0-8-3-10-7l-5-8a3 3 0 0 1 5-3l3 4',
  ascend: 'M13 33a7 7 0 0 1 0-14 11 11 0 0 1 21-2 8 8 0 0 1 2 16M24 42V24M18 30l6-6 6 6',
  // Interface
  speech: 'M7 9h34v23H23l-9 8v-8H7z',
  gift: 'M7 17h34v8H7zM10 25v16h28V25M24 17v24M24 17c-5 0-10-2-10-6s7-4 10 6c3-10 10-10 10-6s-5 6-10 6z',
  mail: 'M6 11h36v26H6zM6 12l18 15 18-15',
  out: 'M15 33l18-18M19 15h14v14',
  down: 'M24 9v30M13 28l11 11 11-11',
  menu: 'M7 13h34M7 24h34M7 35h34',
  close: 'M11 11l26 26M37 11L11 37',
};

export default function Icon({ name, className = 'h-6 w-6' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      <path d={paths[name]} />
    </svg>
  );
}
