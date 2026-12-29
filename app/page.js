import Countdown from './components/Countdown';
import HeroScene from './components/HeroScene';
import SiteHeader from './components/SiteHeader';
import {
  cast,
  clips,
  communityUrl,
  comparison,
  crew,
  lastChecked,
  navLinks,
  news,
  questions,
  readings,
} from './data/site';

function External({ href, className = 'text-link', children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

function Hero() {
  return (
    <section id="top" className="hero-sky relative overflow-hidden">
      <HeroScene />
      <div className="wrap relative pb-80 pt-14 sm:pb-96 sm:pt-20 lg:flex lg:min-h-[44rem] lg:flex-col lg:justify-center lg:py-20">
        <h1 className="max-w-2xl text-5xl leading-[1.05] sm:text-7xl">
          Resurrection of the Christ
        </h1>
        <p className="mt-5 max-w-xl text-xl leading-relaxed text-linen sm:text-2xl">
          The stone is moved. The wait is nearly over.
        </p>
        <div className="mt-10">
          <p className="mb-4 text-gold">Part One opens May 6, 2027</p>
          <Countdown />
        </div>
        <p className="mt-10 max-w-xl text-base">
          This page is made by fans. It is not the film&apos;s official website.
        </p>
      </div>
    </section>
  );
}

function News() {
  const [lead, ...rest] = news;
  return (
    <section id="news" className="section">
      <div className="wrap">
        <h2 className="section-title">Latest news</h2>
        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-20">
          <article>
            <p className="text-base">{lead.date}</p>
            <h3 className="mt-3 text-3xl leading-snug sm:text-4xl">{lead.title}</h3>
            <p className="mt-5 leading-relaxed">{lead.text}</p>
            <p className="mt-5">
              <External href={lead.url}>Read it at {lead.source}</External>
            </p>
          </article>
          <div className="divide-y divide-edge border-y border-edge">
            {rest.map((item) => (
              <article key={item.title} className="py-7">
                <p className="text-base">{item.date}</p>
                <h3 className="mt-1 text-2xl leading-snug">{item.title}</h3>
                <p className="mt-2 leading-relaxed">{item.text}</p>
                <p className="mt-3 text-base">
                  <External href={item.url}>Read it at {item.source}</External>
                </p>
              </article>
            ))}
          </div>
        </div>
        <p className="mt-10 text-base">Last checked {lastChecked}.</p>
      </div>
    </section>
  );
}

function Trailers() {
  return (
    <section id="trailers" className="section bg-tomb">
      <div className="wrap">
        <h2 className="section-title">Trailers and clips</h2>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {clips.map((clip) => (
            <article key={clip.title}>
              <div className="aspect-video overflow-hidden border border-edge bg-pitch">
                {clip.youtubeId ? (
                  <iframe
                    className="h-full w-full"
                    src={`https://www.youtube-nocookie.com/embed/${clip.youtubeId}`}
                    title={clip.title}
                    loading="lazy"
                    allow="encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                  />
                ) : (
                  <div className="flex h-full items-center justify-center p-6 text-center">
                    <p className="max-w-xs font-display text-2xl leading-snug text-gold">
                      {clip.status}
                    </p>
                  </div>
                )}
              </div>
              <h3 className="mt-5 text-2xl">{clip.title}</h3>
              <p className="mt-2 leading-relaxed">{clip.text}</p>
            </article>
          ))}
        </div>
        <p className="mt-12 max-w-2xl border-l-2 border-gold pl-5 leading-relaxed">
          <strong className="text-linen">Watch out for fakes.</strong> Many
          videos labeled as trailers for this film are fan-made concepts, even
          when the title says &ldquo;official.&rdquo; Check who posted a video
          before you share it.
        </p>
      </div>
    </section>
  );
}

function Cast() {
  return (
    <section id="cast" className="section">
      <div className="wrap">
        <h2 className="section-title text-center">Cast and characters</h2>
        <dl className="mx-auto mt-14 max-w-4xl space-y-10 sm:space-y-9">
          {cast.map((person) => (
            <div
              key={person.role}
              className="text-center sm:grid sm:grid-cols-2 sm:gap-10 sm:text-left"
            >
              <dt className="text-xl sm:pt-1 sm:text-right">{person.role}</dt>
              <dd>
                <span className="block font-display text-3xl leading-tight text-linen">
                  {person.actor}
                </span>
                <span className="mx-auto mt-2 block max-w-xs text-base sm:mx-0">
                  {person.note}
                </span>
              </dd>
            </div>
          ))}
        </dl>
        <dl className="mx-auto mt-16 grid max-w-4xl gap-6 border-t border-edge pt-10 text-center sm:grid-cols-3">
          {crew.map((person) => (
            <div key={person.job}>
              <dt className="text-base">{person.job}</dt>
              <dd className="mt-1 text-linen">{person.name}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Scripture() {
  return (
    <section id="scripture" className="section bg-tomb">
      <div className="wrap grid gap-14 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <div>
          <div className="lg:sticky lg:top-40">
            <h2 className="section-title">Scripture and background</h2>
            <blockquote className="mt-10 font-display text-3xl leading-snug text-flame">
              &ldquo;Why seek ye the living among the dead? He is not here, but
              is risen.&rdquo;
            </blockquote>
            <p className="mt-4">Luke 24:5-6, King James Version</p>
            <p className="mt-8 max-w-md leading-relaxed">
              These passages tell the story from the burial to the Ascension.
              They are a reading guide, not a list of confirmed scenes.
            </p>
          </div>
        </div>
        <ol className="divide-y divide-edge border-y border-edge">
          {readings.map((reading) => (
            <li key={reading.ref} className="py-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="text-2xl">{reading.moment}</h3>
                <External
                  href={`https://www.biblegateway.com/passage/?search=${encodeURIComponent(reading.ref)}&version=KJV`}
                >
                  {reading.ref}
                </External>
              </div>
              <p className="mt-2 leading-relaxed">{reading.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Parts() {
  return (
    <section id="parts" className="section">
      <div className="wrap">
        <h2 className="section-title">Part One vs Part Two</h2>
        <p className="mt-5 max-w-2xl leading-relaxed">
          One story, two films, and just over a year between them.
        </p>
        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-0 md:divide-x md:divide-edge">
          {[
            { key: 'one', name: 'Part One', year: '2027' },
            { key: 'two', name: 'Part Two', year: '2028' },
          ].map((part) => (
            <article key={part.key} className="md:first:pr-12 md:last:pl-12">
              <h3 className="flex items-baseline justify-between gap-4 text-3xl sm:text-4xl">
                {part.name}
                <span className="text-gold">{part.year}</span>
              </h3>
              <dl className="mt-6 divide-y divide-edge border-t border-edge">
                {comparison.map((row) => (
                  <div key={row.label} className="py-4 md:min-h-28 lg:min-h-24">
                    <dt className="text-base">{row.label}</dt>
                    <dd className="mt-1 text-linen">{row[part.key]}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
        <p className="mt-8 text-base">
          Dates are the announced US dates and can change. Last checked{' '}
          {lastChecked}.
        </p>
      </div>
    </section>
  );
}

function Community() {
  return (
    <section id="community" className="section bg-tomb">
      <div className="wrap">
        <h2 className="section-title">Community and discussion</h2>
        <p className="mt-5 max-w-2xl leading-relaxed">
          Questions to take to your friends, your parish or your group chat.
          Believers, skeptics and film lovers are all welcome here.
        </p>
        <ul className="mt-12 grid gap-10 md:grid-cols-3">
          {questions.map((question) => (
            <li
              key={question}
              className="border-t-2 border-gold pt-5 font-display text-2xl leading-snug text-linen"
            >
              {question}
            </li>
          ))}
        </ul>
        <div className="mt-12">
          {communityUrl ? (
            <External
              href={communityUrl}
              className="inline-block rounded bg-gold px-6 py-3 font-bold text-pitch transition-colors hover:bg-flame"
            >
              Join the discussion
            </External>
          ) : (
            <p>Our discussion board is not open yet. The link will appear here.</p>
          )}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div id="disclaimer" className="bg-gold text-pitch">
        <div className="wrap grid gap-6 py-14 sm:py-16 lg:grid-cols-[2fr_3fr] lg:gap-20">
          <h2 className="text-4xl leading-tight text-pitch sm:text-5xl">
            This is not the official site
          </h2>
          <div className="space-y-4 font-medium leading-relaxed">
            <p>
              This is an independent website made by fans. It is not affiliated
              with, authorized by, endorsed by or sponsored by Mel Gibson, Icon
              Productions, Lionsgate, or anyone else involved in making or
              releasing the films.
            </p>
            <p>
              Film titles, names and trademarks belong to their owners and are
              used here only to identify the films we discuss. We do not sell
              tickets or merchandise, and we do not speak for the production.
              For official information, go to the studio directly.
            </p>
          </div>
        </div>
      </div>
      <div className="wrap flex flex-col gap-6 py-10 text-base lg:flex-row lg:items-center lg:justify-between">
        <p>Resurrection of the Christ - Unofficial Fan Site</p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-flame"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <News />
        <Trailers />
        <Cast />
        <Scripture />
        <Parts />
        <Community />
      </main>
      <Footer />
    </>
  );
}
