import Image from 'next/image';
import { imdbUrl } from '../data/gallery';
import External from './External';

export default function GalleryGrid({ images, featureFirst = false }) {
  return (
    <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((image, index) => {
        const featured = featureFirst && index === 0;
        return (
          <li
            key={index}
            className={featured ? 'sm:col-span-2 lg:col-span-3' : ''}
          >
            <figure>
              <div
                className={`relative overflow-hidden border border-edge bg-tomb ${
                  featured ? 'aspect-[3/2] sm:aspect-[21/9]' : 'aspect-[3/2]'
                }`}
              >
                {image.src ? (
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    priority={featured}
                    sizes={
                      featured
                        ? '(min-width: 1152px) 1088px, 100vw'
                        : '(min-width: 1024px) 352px, (min-width: 640px) 50vw, 100vw'
                    }
                    className={
                      image.fit === 'contain' ? 'object-contain' : 'object-cover'
                    }
                  />
                ) : (
                  <div className="hero-sky flex h-full items-center justify-center">
                    <p className="font-display text-2xl text-gold">
                      Image coming soon
                    </p>
                  </div>
                )}
              </div>
              <figcaption className="mt-4 border-l-2 border-gold pl-4">
                <span className="block font-display text-xl text-linen">
                  {image.title}
                </span>
                <span className="mt-1 block font-semibold text-linen">
                  {image.credit}
                </span>
                <External
                  href={imdbUrl}
                  className="text-link inline-block py-1 font-bold"
                >
                  View on IMDb
                </External>
              </figcaption>
            </figure>
          </li>
        );
      })}
    </ul>
  );
}
