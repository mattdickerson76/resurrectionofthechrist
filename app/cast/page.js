import Link from 'next/link';
import JsonLd from '../components/JsonLd';
import RelatedLinks from '../components/RelatedLinks';
import { cast, crew, lastChecked } from '../data/site';
import { films, pageSchema } from '../lib/schema';
import { pageMetadata } from '../lib/seo';

const page = {
  title: 'Resurrection of the Christ Cast',
  description:
    'Who is in The Resurrection of the Christ? Meet Jaakko Ohtonen as Jesus, Mariela Garriga as Mary Magdalene and the rest of Mel Gibson’s new cast.',
  path: '/cast',
};

export const metadata = pageMetadata(page);

export default function CastPage() {
  return (
    <main className="wrap py-16 sm:py-24">
      <JsonLd
        data={pageSchema({
          ...page,
          name: 'Cast and Characters',
          extra: { about: films },
        })}
      />
      <h1 className="text-4xl leading-tight sm:text-5xl">
        Resurrection of the Christ Cast &amp; Characters
      </h1>
      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-linen sm:text-xl sm:leading-relaxed">
        Mel Gibson has recast every main role from{' '}
        <em>The Passion of the Christ</em> (2004). Here is who plays whom, who
        came before them, and where each character appears in the Bible.
      </p>

      <ul className="mt-14 divide-y divide-edge border-y border-edge">
        {cast.map((person) => (
          <li
            key={person.role}
            className="py-9 md:grid md:grid-cols-[2fr_3fr] md:gap-12"
          >
            <div>
              <h2 className="text-2xl leading-snug sm:text-3xl">
                {person.actor}{' '}
                <span className="mt-1 block font-body text-lg font-normal text-gold">
                  as {person.role}
                </span>
              </h2>
              {person.in2004 && (
                <p className="small mt-3">In 2004: {person.in2004}</p>
              )}
            </div>
            <div className="mt-4 space-y-3 leading-relaxed md:mt-0">
              <p className="text-linen">{person.note}</p>
              <p>{person.about}</p>
            </div>
          </li>
        ))}
      </ul>

      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl sm:text-3xl">Why the cast changed</h2>
        <p className="mt-4 leading-relaxed">
          The story continues just after the crucifixion, but the first film
          came out more than twenty years ago. A source told Variety that making
          the original actors look younger with digital effects would have been
          very costly. You can find the original reports on our{' '}
          <Link href="/news" className="text-link">
            News page
          </Link>
          .
        </p>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl sm:text-3xl">Behind the camera</h2>
        <dl className="mt-6 grid gap-6 sm:grid-cols-3">
          {crew.map((person) => (
            <div key={person.job}>
              <dt className="small">{person.job}</dt>
              <dd className="mt-1 text-lg text-linen">{person.name}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 small">
          Compiled by fans from public reports. Last checked {lastChecked}.
        </p>
      </section>

      <RelatedLinks show={['news', 'scripture', 'faq']} />
    </main>
  );
}
