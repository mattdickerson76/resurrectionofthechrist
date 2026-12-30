import External from './External';
import { formatDate } from '../data/news';

// The large headline above the list.
export function TopStory({ story, headingLevel: Heading = 'h3' }) {
  return (
    <div className="border-y border-gold/50 py-6 text-center sm:py-8">
      <p className="small">
        <time dateTime={story.date}>{formatDate(story.date)}</time>{' '}
        <span className="font-semibold text-gold">{story.source}</span>
      </p>
      <Heading className="mx-auto mt-2 max-w-4xl font-body text-2xl font-bold leading-tight sm:text-4xl sm:leading-tight">
        <External
          href={story.url}
          className="underline decoration-gold/60 decoration-2 underline-offset-4 transition-colors hover:text-flame"
        >
          {story.title}
        </External>
      </Heading>
    </div>
  );
}

// Compact links: date, source, headline. One column on phones, two on desktop.
// Read down the first column, then the second.
export default function NewsList({ stories }) {
  return (
    <ul className="lg:columns-2 lg:gap-14">
      {stories.map((story) => (
        <li key={story.url} className="break-inside-avoid py-2 leading-snug lg:py-1.5">
          <time
            dateTime={story.date}
            className="whitespace-nowrap text-sm text-ash"
          >
            {formatDate(story.date)}
          </time>{' '}
          <span className="text-sm font-semibold text-gold">
            {story.source}
          </span>{' '}
          <span aria-hidden="true">—</span>{' '}
          <External href={story.url} className="news-link">
            {story.title}
          </External>
        </li>
      ))}
    </ul>
  );
}
