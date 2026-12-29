import Link from 'next/link';
import Countdown from './components/Countdown';
import External from './components/External';
import GalleryGrid from './components/GalleryGrid';
import HeroScene from './components/HeroScene';
import QuoteList from './components/QuoteList';
import VideoGrid from './components/VideoGrid';
import { galleryNote, images } from './data/gallery';
import { quotesNote } from './data/quotes';
import {
  cast,
  clips,
  communityUrl,
  comparison,
  crew,
  lastChecked,
  news,
  questions,
  readings,
} from './data/site';
import { videosNote } from './data/videos';

function Hero() {
  return (
    <section id="top" className="hero-sky relative overflow-hidden">
      <HeroScene />
      <div className="wrap relative flex flex-col items-center pb-72 pt-12 text-center sm:pb-80 sm:pt-16">
        <p className="rounded border-2 border-gold bg-pitch px-4 py-2 font-bold leading-none text-gold">
          Unofficial Fan Site
        </p>
        <h1 className="mt-7 text-5xl leading-[1.05] sm:text-7xl">
          Resurrection of the Christ
        </h1>
        <p className="mt-5 text-xl leading-relaxed text-linen sm:text-2xl">
          The stone is moved. The wait is nearly over.
        </p>
        <Countdown />
        <p className="mt-6 text-xl text-gold">
          until Part One opens on May 6, 2027
        </p>
      </div>
    </section>
  );
}

function Videos() {
  return (
    <section id="videos" className="section bg-tomb">
      <div className="wrap">
        <h2 className="section-title">Videos &amp; Interviews</h2>
        <p className="mb-14 mt-6 max-w-3xl border-l-2 border-gold pl-5 leading-relaxed text-linen">
          {videosNote}
        </p>
        <VideoGrid />
        <Link
          href="/videos"
          className="mt-12 inline-block rounded bg-gold px-6 py-3 font-bold text-pitch transition-colors hover:bg-flame"
        >
          Open the videos page
        </Link>
      </div>
    </section>
  );
}

function Quotes() {
  return (
    <section id="quotes" className="section hero-sky">
      <div className="wrap">
        <h2 className="section-title text-center">In Mel&rsquo;s Words</h2>
        <p className="mx-auto mb-16 mt-6 max-w-3xl text-center leading-relaxed text-linen">
          {quotesNote}
        </p>
        <QuoteList />
        <p className="mt-14 text-center">
          <Link
            href="/quotes"
            className="inline-block rounded bg-gold px-6 py-3 font-bold text-pitch transition-colors hover:bg-flame"
          >
            Open the quotes page
          </Link>
        </p>
      </div>
    </section>
  );
}

function News() {
  return (
    <section id="news" className="section">
      <div className="wrap">
        <h2 className="section-title">Latest news</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {news.map((item) => (
            <article
              key={item.title}
              className="flex flex-col border border-edge bg-tomb p-6 sm:p-8"
            >
              <p className="text-base">{item.date}</p>
              <h3 className="mt-2 text-2xl leading-snug sm:text-3xl">
                {item.title}
              </h3>
              <p className="mb-6 mt-4 leading-relaxed">{item.text}</p>
              <p className="mt-auto">
                <External href={item.url}>Read it at {item.source}</External>
              </p>
            </article>
          ))}
        </div>
        <p className="mt-8">
          Last checked {lastChecked}.{' '}
          <Link href="/resources" className="text-link font-bold">
            See all our sources
          </Link>
        </p>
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

function Gallery() {
  // Only finished images appear here. The gallery page shows every slot.
  const ready = images.filter((image) => image.src).slice(0, 3);
  return (
    <section id="gallery" className="section">
      <div className="wrap">
        <h2 className="section-title">Gallery</h2>
        <p className="mt-5 max-w-2xl leading-relaxed text-linen">
          {galleryNote}
        </p>
        {ready.length > 0 && (
          <div className="mt-12">
            <GalleryGrid images={ready} />
          </div>
        )}
        <Link
          href="/gallery"
          className="mt-10 inline-block rounded bg-gold px-6 py-3 font-bold text-pitch transition-colors hover:bg-flame"
        >
          Open the gallery
        </Link>
      </div>
    </section>
  );
}

function Cast() {
  return (
    <section id="cast" className="section bg-tomb">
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
    <section id="scripture" className="section">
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

export default function Home() {
  return (
    <main>
      <Hero />
      <Videos />
      <Quotes />
      <News />
      <Trailers />
      <Gallery />
      <Cast />
      <Scripture />
      <Community />
      <Parts />
    </main>
  );
}
