import { videos, watchUrl } from '../data/videos';
import External from './External';

function Video({ video, large, headingLevel }) {
  const Heading = headingLevel;
  return (
    <article className="flex h-full min-w-0 flex-col">
      <Heading
        className={`mb-4 ${large ? 'text-2xl leading-snug sm:text-3xl' : 'text-lg leading-snug sm:text-xl'}`}
      >
        {video.title}
      </Heading>
      <div className="mt-auto">
        <div className="aspect-video overflow-hidden rounded-sm bg-black ring-1 ring-gold/30">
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
        <p className="small mt-3 flex flex-wrap justify-between gap-x-4 gap-y-1">
          <span>Posted by {video.channel}</span>
          <External href={watchUrl(video.id)}>Watch on YouTube</External>
        </p>
      </div>
    </article>
  );
}

// spacious = the roomier, fully stacked layout used on the /videos page.
// On the homepage the first video leads, and on phones the rest sit in a row
// that swipes sideways.
export default function VideoGrid({ spacious = false }) {
  if (spacious) {
    return (
      <ul className="grid gap-x-12 gap-y-16 sm:gap-y-20 lg:grid-cols-2">
        {videos.map((video, index) => (
          <li key={video.id} className={index === 0 ? 'lg:col-span-2' : ''}>
            <Video video={video} large={index === 0} headingLevel="h2" />
          </li>
        ))}
      </ul>
    );
  }

  const [lead, ...rest] = videos;
  return (
    <>
      <Video video={lead} large headingLevel="h3" />
      <ul className="swipe mt-14 md:mt-16 md:grid-cols-2 md:gap-x-10 md:gap-y-16">
        {rest.map((video) => (
          <li key={video.id}>
            <Video video={video} headingLevel="h3" />
          </li>
        ))}
      </ul>
    </>
  );
}
