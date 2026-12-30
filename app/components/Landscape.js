'use client';

import Image from 'next/image';

// Unsplash resizes the photo itself, so phones get a small file and no
// extra Next.js configuration is needed.
function unsplashLoader({ src, width }) {
  return `${src}?auto=format&fit=crop&w=${width}&q=75`;
}

export default function Landscape({
  photo,
  priority = false,
  sizes = '100vw',
  className = '',
}) {
  return (
    <Image
      loader={unsplashLoader}
      src={photo.src}
      alt={photo.alt}
      fill
      priority={priority}
      sizes={sizes}
      className={`object-cover ${className}`}
    />
  );
}
