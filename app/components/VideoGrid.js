import { videos, watchUrl } from '../data/videos';
import External from './External';
import VideoPlayer from './VideoPlayer';

function Video({ video, large, headingLevel: Heading }) {
  return (
    <article className="card flex h-full min-w-0 flex-col overflow-hidden">
      <div className="aspect-video bg-black">
        <VideoPlayer id={video.id} title={video.title} large={large} />
      </div>
      <div className={`flex-1 px-5 py-5 ${large ? 'sm:px-8 sm:py-7' : 'sm:px-6'}`}>
        <Heading
          className={large ? 'text-xl leading-snug sm:text-3xl' : 'text-xl leading-snug'}
        >
          {video.title}
        </Heading>
        <p className="small mt-3 flex flex-wrap justify-between gap-x-4 gap-y-1">
          <span>Posted by {video.channel}</span>
          <External href={watchUrl(video.id)}>Watch on YouTube</External>
        </p>
      </div>
    </article>
  );
}

// The first video leads at full width and the rest sit in pairs. On phones the
// homepage puts the rest in a row that swipes sideways. spacious stacks them
// instead, and is used on /videos.
export default function VideoGrid({ spacious = false }) {
  const [lead, ...rest] = videos;
  const headingLevel = spacious ? 'h2' : 'h3';
  return (
    <>
      <Video video={lead} large headingLevel={headingLevel} />
      <ul
        className={
          spacious
            ? 'mt-6 grid gap-6 md:mt-8 md:grid-cols-2 md:gap-8'
            : 'swipe mt-6 md:mt-8 md:grid-cols-2 md:gap-8'
        }
      >
        {rest.map((video) => (
          <li key={video.id}>
            <Video video={video} headingLevel={headingLevel} />
          </li>
        ))}
      </ul>
    </>
  );
}
