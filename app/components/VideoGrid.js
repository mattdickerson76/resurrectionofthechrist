import { videos, watchUrl } from '../data/videos';
import External from './External';

// spacious = the roomier layout used on the /videos page.
export default function VideoGrid({ spacious = false }) {
  const Heading = spacious ? 'h2' : 'h3';

  function itemClass(index) {
    return index === 0 ? 'lg:col-span-2' : '';
  }

  return (
    <ul
      className={
        spacious
          ? 'grid gap-x-12 gap-y-20 lg:grid-cols-2'
          : 'grid gap-x-8 gap-y-14 lg:grid-cols-2'
      }
    >
      {videos.map((video, index) => (
        <li
          key={video.id}
          className={`flex min-w-0 flex-col ${itemClass(index)}`}
        >
          <Heading
            className={`mb-4 leading-snug ${
              index === 0 ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'
            }`}
          >
            {video.title}
          </Heading>
          <div className="mt-auto">
            <div className="aspect-video overflow-hidden border border-gold/40 bg-black">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${video.id}`}
                title={video.title}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="encrypted-media; picture-in-picture; fullscreen; web-share"
                allowFullScreen
              />
            </div>
            <p
              className="mt-3 flex flex-col items-start gap-1 text-base sm:flex-row sm:justify-between"
            >
              <span>Posted by {video.channel}</span>
              <External href={watchUrl(video.id)}>Watch on YouTube</External>
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
