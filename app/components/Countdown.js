'use client';

import { useEffect, useState } from 'react';
import { partOneRelease } from '../data/site';

const target = new Date(partOneRelease).getTime();

export default function Countdown() {
  // Starts empty so the server and browser render the same thing.
  const [now, setNow] = useState(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  if (now !== null && now >= target) {
    return (
      <p className="font-display text-3xl text-flame">
        Part One&apos;s release day has arrived.
      </p>
    );
  }

  const seconds = now === null ? null : Math.floor((target - now) / 1000);
  const show = (value) =>
    seconds === null ? '--' : String(value).padStart(2, '0');

  const units = [
    ['Days', show(Math.floor(seconds / 86400))],
    ['Hours', show(Math.floor(seconds / 3600) % 24)],
    ['Minutes', show(Math.floor(seconds / 60) % 60)],
    ['Seconds', show(seconds % 60)],
  ];

  return (
    <div role="timer" aria-label="Countdown to Part One, May 6, 2027">
      <dl className="grid max-w-lg grid-cols-4 divide-x divide-gold/30">
        {units.map(([label, value]) => (
          <div
            key={label}
            className="flex flex-col-reverse px-3 first:pl-0 sm:px-6 sm:first:pl-0"
          >
            <dt className="mt-1 text-sm text-ash sm:text-base">{label}</dt>
            <dd className="font-display text-4xl tabular-nums text-flame sm:text-6xl">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
