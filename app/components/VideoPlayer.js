'use client';

import Image from 'next/image';
import { useState } from 'react';

// Shows a still picture until the visitor presses play. YouTube's player is
// large, so waiting to load it keeps pages fast, above all on phones.
export default function VideoPlayer({ id, title }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        className="h-full w-full"
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
        title={title}
        referrerPolicy="strict-origin-when-cross-origin"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen; web-share"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play video: ${title}`}
      className="group relative block h-full w-full"
    >
      <Image
        unoptimized
        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        alt={`Video thumbnail: ${title}`}
        fill
        className="object-cover opacity-80 transition-opacity group-hover:opacity-100"
      />
      <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-pitch shadow-lg transition-colors group-hover:bg-flame sm:h-20 sm:w-20">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-1 h-8 w-8 fill-current">
          <path d="M7 4v16l13-8z" />
        </svg>
      </span>
    </button>
  );
}
