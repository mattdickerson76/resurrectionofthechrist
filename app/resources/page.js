import Link from 'next/link';
import External from '../components/External';
import {
  coverage,
  quoteSources,
  references,
  resourcesIntro,
} from '../data/resources';
import { lastChecked } from '../data/site';
import { videos, watchUrl } from '../data/videos';

export const metadata = {
  title: 'Resources | Resurrection of the Christ - Unofficial Fan Site',
  description:
    'Every source this unofficial fan site uses, with direct links to the original pages.',
};

const sourceLink = 'text-link text-lg font-semibold';

function hostname(url) {
  return new URL(url).hostname.replace('www.', '');
}

function SourceList({ items }) {
  return (
    <ul className="mt-6 divide-y divide-edge border-y border-edge">
      {items.map((item) => (
        <li
          key={item.url}
          className="py-5 md:grid md:grid-cols-[2fr_3fr] md:gap-10"
        >
          <div>
            <External href={item.url} className={sourceLink}>
              {item.name}
            </External>
            <p className="mt-1 break-words small">{hostname(item.url)}</p>
          </div>
          <p className="mt-2 leading-relaxed md:mt-0">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

export default function ResourcesPage() {
  return (
    <main className="wrap py-16 sm:py-24">
      <h1 className="text-4xl leading-tight sm:text-5xl">Resources</h1>
      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-linen sm:text-xl sm:leading-relaxed">
        {resourcesIntro}
      </p>

      <section className="mt-16">
        <h2 className="text-2xl sm:text-3xl">Where our information comes from</h2>
        <SourceList items={references} />
      </section>

      <section className="mt-16">
        <h2 className="text-2xl sm:text-3xl">News sources by headline</h2>
        <p className="mt-4 leading-relaxed">
          The biggest stories are below. Every article we link to is on our{' '}
          <Link href="/news" className="text-link font-semibold">
            News page
          </Link>
          .
        </p>
        <ul className="mt-6 divide-y divide-edge border-y border-edge">
          {coverage.map((story) => (
            <li key={story.title} className="py-7">
              <h3 className="text-lg leading-snug sm:text-xl">{story.title}</h3>
              <p className="mt-1 small">{story.date}</p>
              <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
                {story.sources.map((source) => (
                  <li key={source.url}>
                    <External href={source.url} className={sourceLink}>
                      {source.name}
                    </External>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl sm:text-3xl">Mel Gibson interviews</h2>
        <SourceList items={quoteSources} />
      </section>

      <section className="mt-16">
        <h2 className="text-2xl sm:text-3xl">Videos</h2>
        <ul className="mt-6 divide-y divide-edge border-y border-edge">
          {videos.map((video) => (
            <li key={video.id} className="py-5">
              <External href={watchUrl(video.id)} className={sourceLink}>
                {video.title}
              </External>
              <p className="mt-1 small">
                Posted on YouTube by {video.channel}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-6 small">Last checked {lastChecked}.</p>
      </section>
    </main>
  );
}
