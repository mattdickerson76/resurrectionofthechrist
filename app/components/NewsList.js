import External from './External';
import Icon from './Icon';
import { formatDate } from '../data/news';

function Meta({ story }) {
  return (
    <p className="small flex flex-wrap items-baseline gap-x-3">
      <span className="font-bold text-gold">{story.source}</span>
      <time dateTime={story.date}>{formatDate(story.date)}</time>
    </p>
  );
}

// The large card above the others.
export function TopStory({ story, headingLevel: Heading = 'h3' }) {
  return (
    <article className="card card-link group flex items-center justify-between gap-6 px-6 py-8 sm:px-10 sm:py-11">
      <div>
        <Meta story={story} />
        <Heading className="mt-3 max-w-4xl font-body text-2xl font-bold leading-tight sm:text-4xl sm:leading-tight">
          <External href={story.url} className="news-link">
            {story.title}
          </External>
        </Heading>
      </div>
      <Icon name="out" className="card-arrow hidden h-10 w-10 sm:block" />
    </article>
  );
}

// Compact cards. The whole card is the link.
export default function NewsList({ stories }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
      {stories.map((story) => (
        <li
          key={story.url}
          className="card card-link group flex items-start justify-between gap-3 px-5 py-4"
        >
          <div>
            <Meta story={story} />
            <p className="mt-1.5 text-[1.0625rem] font-semibold leading-snug">
              <External href={story.url} className="news-link">
                {story.title}
              </External>
            </p>
          </div>
          <Icon name="out" className="card-arrow mt-0.5 h-5 w-5" />
        </li>
      ))}
    </ul>
  );
}
