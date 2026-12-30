import { quotes } from '../data/quotes';
import External from './External';

function Quote({ quote, large }) {
  return (
    <figure className={large ? 'mx-auto max-w-3xl text-center' : ''}>
      <span
        aria-hidden="true"
        className={`block select-none font-display leading-none text-gold ${
          large ? 'h-12 text-8xl sm:h-16 sm:text-9xl' : 'h-9 text-6xl'
        }`}
      >
        &ldquo;
      </span>
      <blockquote
        className={`text-pretty text-linen ${
          large
            ? 'text-xl leading-relaxed sm:text-3xl sm:leading-relaxed'
            : 'text-lg leading-relaxed'
        }`}
      >
        {quote.text}
      </blockquote>
      <figcaption className="small mt-5">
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
// On the homepage the first quote is large. The rest sit in pairs, or in a
// row that swipes sideways on phones. A leftover last quote is large too.
export default function QuoteList({ spacious = false }) {
  if (spacious) {
    return (
      <ul>
        {quotes.map((quote, index) => (
          <li key={quote.text}>
            {index > 0 && <div className="light-line mx-auto max-w-xl" />}
            <div className="py-14 sm:py-24">
              <Quote quote={quote} large />
            </div>
          </li>
        ))}
      </ul>
    );
  }

  const [first, ...others] = quotes;
  const last = others.length % 2 === 1 ? others.pop() : null;
  return (
    <>
      <Quote quote={first} large />
      <ul className="swipe my-16 sm:my-24 md:grid-cols-2 md:gap-x-20 md:gap-y-16">
        {others.map((quote) => (
          <li key={quote.text}>
            <Quote quote={quote} />
          </li>
        ))}
      </ul>
      {last && <Quote quote={last} large />}
    </>
  );
}
