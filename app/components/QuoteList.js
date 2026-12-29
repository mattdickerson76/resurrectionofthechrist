import { quotes } from '../data/quotes';
import External from './External';

function Quote({ quote, large, centered }) {
  return (
    <figure className={centered ? 'mx-auto max-w-4xl text-center' : ''}>
      <span
        aria-hidden="true"
        className={`block select-none font-display leading-none text-gold ${
          large ? 'h-16 text-9xl sm:h-20 sm:text-[10rem]' : 'h-12 text-8xl'
        }`}
      >
        &ldquo;
      </span>
      <blockquote
        className={`text-pretty font-display text-linen ${
          large
            ? 'text-3xl leading-snug sm:text-4xl sm:leading-snug'
            : 'text-2xl leading-relaxed'
        }`}
      >
        {quote.text}
      </blockquote>
      <figcaption className="mt-6 text-base">
        &mdash; Mel Gibson, {quote.source}
        {quote.url && (
          <span className="mt-1 block">
            <External href={quote.url}>Read the source</External>
          </span>
        )}
      </figcaption>
    </figure>
  );
}

// spacious = one quote per row, used on the /quotes page.
// Otherwise the first quote is large and centered, the rest sit in pairs,
// and a leftover last quote is centered too.
export default function QuoteList({ spacious = false }) {
  if (spacious) {
    return (
      <ul className="divide-y divide-gold/30 border-t border-gold/30">
        {quotes.map((quote) => (
          <li key={quote.text} className="py-16 sm:py-24">
            <Quote quote={quote} large centered />
          </li>
        ))}
      </ul>
    );
  }

  const last = quotes.length - 1;
  return (
    <ul className="grid gap-x-16 gap-y-16 md:grid-cols-2 lg:gap-x-24">
      {quotes.map((quote, index) => {
        const wide = index === 0 || (index === last && last % 2 === 1);
        return (
          <li
            key={quote.text}
            className={
              wide ? 'py-4 md:col-span-2' : 'border-t border-gold/40 pt-10'
            }
          >
            <Quote quote={quote} large={wide} centered={wide} />
          </li>
        );
      })}
    </ul>
  );
}
