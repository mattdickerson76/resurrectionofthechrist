import Link from 'next/link';
import JsonLd from '../components/JsonLd';
import RelatedLinks from '../components/RelatedLinks';
import { faq } from '../data/faq';
import { lastChecked } from '../data/site';
import { films, pageSchema } from '../lib/schema';
import { pageMetadata } from '../lib/seo';

const page = {
  title: 'Resurrection of the Christ FAQ',
  description:
    'When does The Resurrection of the Christ come out? Who plays Jesus? Is it a Passion of the Christ sequel? Short, sourced answers from fans.',
  path: '/faq',
};

export const metadata = pageMetadata(page);

export default function FaqPage() {
  return (
    <main className="wrap py-16 sm:py-24">
      <JsonLd
        data={pageSchema({
          ...page,
          name: 'Questions and Answers',
          type: 'FAQPage',
          extra: {
            about: films,
            mainEntity: faq.map((item) => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: { '@type': 'Answer', text: item.answer },
            })),
          },
        })}
      />
      <h1 className="text-4xl leading-tight sm:text-5xl">
        Resurrection of the Christ: Questions &amp; Answers
      </h1>
      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-linen sm:text-xl sm:leading-relaxed">
        What we know about Mel Gibson&rsquo;s two films, gathered by fans from
        public reports. Last checked {lastChecked}.
      </p>

      <div className="mt-14 max-w-3xl divide-y divide-edge border-y border-edge">
        {faq.map((item) => (
          <section key={item.question} className="py-9">
            <h2 className="text-xl leading-snug sm:text-2xl">
              {item.question}
            </h2>
            <p className="mt-3 leading-relaxed">{item.answer}</p>
            <p className="mt-3">
              <Link href={item.link.href} className="text-link">
                {item.link.label}
              </Link>
            </p>
          </section>
        ))}
      </div>

      <RelatedLinks show={['news', 'cast', 'videos']} />
    </main>
  );
}
