'use client';

import { useEffect, useState } from 'react';
import { partOneRelease } from '../data/site';

const DAY = 24 * 60 * 60 * 1000;

const easternDate = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/New_York',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
});

// Calendar days from today's date in US Eastern time to the release date.
// Comparing dates, not hours, keeps daylight saving changes from shifting it.
function daysUntilRelease() {
  const parts = {};
  for (const { type, value } of easternDate.formatToParts(new Date())) {
    parts[type] = Number(value);
  }
  const today = Date.UTC(parts.year, parts.month - 1, parts.day);
  const [year, month, day] = partOneRelease.split('-').map(Number);
  return Math.round((Date.UTC(year, month - 1, day) - today) / DAY);
}

export default function Countdown() {
  // Starts empty so the server and browser render the same thing.
  const [days, setDays] = useState(null);

  useEffect(() => {
    const update = () => setDays(daysUntilRelease());
    update();
    // Changes at midnight Eastern on a page left open, and right away when a
    // visitor comes back to the tab.
    const id = setInterval(update, 30 * 1000);
    document.addEventListener('visibilitychange', update);
    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  if (days !== null && days <= 0) {
    return (
      <p className="hero-title font-display text-4xl text-flame sm:text-6xl">
        {days === 0
          ? 'Part One opens today'
          : 'Part One is now in theaters'}
      </p>
    );
  }

  return (
    <>
      <p className="hero-text mb-2 text-balance text-base italic leading-relaxed text-linen sm:text-2xl">
        The stone is moved. The wait is nearly over.
      </p>
      <p className="hero-title flex items-baseline justify-center gap-3 font-display font-medium leading-none sm:gap-5">
        <span className="text-7xl tabular-nums text-flame sm:text-8xl lg:text-9xl">
          {days ?? '--'}
        </span>
        <span className="text-3xl text-linen sm:text-5xl">
          {days === 1 ? 'Day' : 'Days'}
        </span>
      </p>
      <div className="light-line mt-4 w-72 sm:mt-5 sm:w-[28rem]" />
      <p className="hero-text mt-4 text-lg font-semibold text-flame sm:text-xl">
        until Part One opens on May&nbsp;6,&nbsp;2027
      </p>
    </>
  );
}
