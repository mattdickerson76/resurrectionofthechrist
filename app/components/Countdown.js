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
      <p className="font-display text-4xl text-flame sm:text-6xl">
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
    <div
      role="timer"
      aria-label="Countdown to Part One, May 6, 2027"
      className="w-full max-w-4xl"
    >
      <dl className="grid grid-cols-4 divide-x divide-gold/50">
        {units.map(([label, value]) => (
          <div key={label} className="flex flex-col-reverse px-1">
            <dt className="mt-3 font-display text-xs font-medium hero-text text-linen min-[360px]:text-sm sm:text-lg">{label}</dt>
            <dd className="font-display text-3xl font-medium leading-none tabular-nums text-flame drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)] min-[360px]:text-4xl sm:text-6xl lg:text-7xl">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
