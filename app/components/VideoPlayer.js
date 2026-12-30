'use client';

import Image from 'next/image';
import { useState } from 'react';

// Shows a still picture until the visitor presses play. YouTube's player is
// large, so waiting to load it keeps pages fast, above all on phones.
export default function VideoPlayer({ id, title, large = false }) {
  const [playing, setPlaying] = useState(false);
  // Not every video has a high-resolution picture. YouTube sends a tiny grey
  // one instead, and then we use the standard size.
  const [size, setSize] = useState('maxresdefault');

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
      className="video-still group relative block h-full w-full overflow-hidden"
    >
      <Image
        unoptimized
        src={`https://i.ytimg.com/vi/${id}/${size}.jpg`}
        alt={`Video thumbnail: ${title}`}
        fill
        onLoad={(event) => {
          if (event.currentTarget.naturalWidth <= 120) setSize('hqdefault');
        }}
        onError={() => setSize('hqdefault')}
        className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
      />
      <span
        className={`absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-pitch ring-4 ring-pitch/50 transition-colors group-hover:bg-flame ${
          large ? 'h-16 w-16 sm:h-24 sm:w-24' : 'h-16 w-16'
        }`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={`ml-1 fill-current ${large ? 'h-8 w-8 sm:h-11 sm:w-11' : 'h-8 w-8'}`}
        >
          <path d="M7 4v16l13-8z" />
        </svg>
      </span>
    </button>
  );
}
