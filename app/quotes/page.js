import JsonLd from '../components/JsonLd';
import RelatedLinks from '../components/RelatedLinks';
import { films, pageSchema } from '../lib/schema';
import { pageMetadata } from '../lib/seo';
import QuoteList from '../components/QuoteList';
import { quotesIntro, quotesNote } from '../data/quotes';

const page = {
  title: 'Mel Gibson on the Resurrection',
  description:
    'What Mel Gibson has said about The Resurrection of the Christ: hell, other realms, the Gospels and why he believes. Each quote with its source.',
  path: '/quotes',
};

export const metadata = pageMetadata(page);

export default function QuotesPage() {
  return (
    <main className="wrap pb-8 pt-16 sm:pt-24">
      <JsonLd
        data={pageSchema({
          ...page,
          name: 'In Mel’s Words',
          type: 'CollectionPage',
          extra: { about: films },
        })}
      />
      <h1 className="text-4xl leading-tight sm:text-5xl">In Mel&rsquo;s Words: Mel Gibson on the Resurrection</h1>
      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-linen sm:text-xl sm:leading-relaxed">
        {quotesIntro}
      </p>
      <p className="mb-16 mt-8 max-w-3xl border-l-2 border-gold pl-5 leading-relaxed text-linen">
        {quotesNote}
      </p>
      <QuoteList spacious />
      <RelatedLinks show={['videos', 'scripture', 'community']} />
    </main>
  );
}
