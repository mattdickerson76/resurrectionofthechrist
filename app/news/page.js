import JsonLd from '../components/JsonLd';
import RelatedLinks from '../components/RelatedLinks';
import { films, newsListSchema, pageSchema } from '../lib/schema';
import { pageMetadata } from '../lib/seo';
import NewsList, { TopStory } from '../components/NewsList';
import { allNews, homeNews, newsNote } from '../data/news';
import { lastChecked } from '../data/site';

const page = {
  title: 'Resurrection of the Christ News',
  description:
    'The latest news on Mel Gibson’s Passion of the Christ sequel: release dates, cast, filming and interviews, with links to the original reporting.',
  path: '/news',
};

export const metadata = pageMetadata(page);

export default function NewsPage() {
  const topStory = homeNews[0] ?? allNews[0];
  const stories = allNews.filter((story) => story !== topStory);
  const years = [...new Set(stories.map((story) => story.date.slice(0, 4)))];

  return (
    <main className="wrap py-12 sm:py-16">
      <JsonLd
        data={pageSchema({
          ...page,
          name: 'News',
          type: 'CollectionPage',
          extra: { about: films, mainEntity: newsListSchema(allNews) },
        })}
      />
      <div className="text-center">
        <h1 className="text-4xl leading-tight sm:text-5xl">Resurrection of the Christ News</h1>
        <p className="mt-3 small">{newsNote}</p>
      </div>

      <div className="mt-8">
        <TopStory story={topStory} headingLevel="h2" />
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
      <RelatedLinks show={['cast', 'faq', 'community']} />
    </main>
  );
}
