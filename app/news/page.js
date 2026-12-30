import NewsList, { TopStory } from '../components/NewsList';
import { allNews, homeNews, newsNote } from '../data/news';
import { lastChecked } from '../data/site';

export const metadata = {
  title: 'News | Resurrection of the Christ - Unofficial Fan Site',
  description:
    'Headlines about The Resurrection of the Christ, linked to the original reporting. An unofficial fan site.',
};

export default function NewsPage() {
  const topStory = homeNews[0] ?? allNews[0];
  const stories = allNews.filter((story) => story !== topStory);
  const years = [...new Set(stories.map((story) => story.date.slice(0, 4)))];

  return (
    <main className="wrap py-12 sm:py-16">
      <div className="text-center">
        <h1 className="text-4xl leading-tight sm:text-5xl">News</h1>
        <p className="mt-3 small">{newsNote}</p>
      </div>

      <div className="mt-8">
        <TopStory story={topStory} />
      </div>

      {years.map((year) => (
        <section key={year} className="mt-10">
          <h2 className="border-b border-edge pb-2 text-2xl text-gold">
            {year}
          </h2>
          <div className="mt-3">
            <NewsList
              stories={stories.filter((story) => story.date.startsWith(year))}
            />
          </div>
        </section>
      ))}

      <p className="mt-12 small">
        Last checked {lastChecked}. Headlines are shortened in our own words.
        Each link opens the original article.
      </p>
    </main>
  );
}
