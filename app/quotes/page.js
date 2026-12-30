import QuoteList from '../components/QuoteList';
import { quotesIntro, quotesNote } from '../data/quotes';

export const metadata = {
  title: 'In Mel’s Words | Resurrection of the Christ - Unofficial Fan Site',
  description:
    'What Mel Gibson has said about the films in public interviews, collected with sources by an unofficial fan site.',
};

export default function QuotesPage() {
  return (
    <main className="wrap pb-8 pt-16 sm:pt-24">
      <h1 className="text-4xl leading-tight sm:text-5xl">In Mel&rsquo;s Words</h1>
      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-linen sm:text-xl sm:leading-relaxed">
        {quotesIntro}
      </p>
      <p className="mb-16 mt-8 max-w-3xl border-l-2 border-gold pl-5 leading-relaxed text-linen">
        {quotesNote}
      </p>
      <QuoteList spacious />
    </main>
  );
}
