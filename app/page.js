import Link from 'next/link';
import Countdown from './components/Countdown';
import External from './components/External';
import GalleryGrid from './components/GalleryGrid';
import HeroScene from './components/HeroScene';
import Landscape from './components/Landscape';
import PhotoCredit from './components/PhotoCredit';
import QuoteList from './components/QuoteList';
import VideoGrid from './components/VideoGrid';
import { galleryNote, images } from './data/gallery';
import { heroPhoto, scripturePhoto } from './data/photos';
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
    <section
      id="top"
      className="relative isolate flex min-h-[calc(100svh-5.75rem)] flex-col overflow-hidden"
    >
      <div className="arch-stage absolute inset-0 -z-10 overflow-hidden">
        <div className="arch-frame">
          <Landscape
            photo={heroPhoto}
            priority
            sizes="(max-aspect-ratio: 3/2) 150vh, 100vw"
            className="arch-photo"
          />
          <div className="arch-shadow absolute inset-0" />
          <div className="arch-light absolute inset-0" />
        </div>
        <div className="hero-shade absolute inset-0" />
      </div>

      <div className="wrap flex flex-1 flex-col items-center justify-between gap-48 pb-8 pt-8 text-center sm:gap-56 sm:pt-10">
        <div>
          <p className="inline-block rounded border-2 border-gold bg-pitch px-4 py-2 font-bold leading-none text-gold">
            Unofficial Fan Site
          </p>
          <h1 className="mt-5 text-4xl leading-none drop-shadow-[0_2px_24px_rgba(0,0,0,0.9)] min-[380px]:text-[2.75rem] sm:text-6xl xl:text-7xl">
            Resurrection of&nbsp;the&nbsp;Christ
          </h1>
          <p className="mt-5 text-xl leading-relaxed text-linen drop-shadow-[0_1px_8px_rgba(0,0,0,1)] sm:text-2xl">
            The stone is moved. The wait is nearly over.
          </p>
        </div>

        <div className="flex w-full flex-col items-center">
          <Countdown />
          <p className="mt-5 text-xl text-flame">
            until Part One opens on May&nbsp;6,&nbsp;2027
          </p>
          <div className="mt-5">
            <PhotoCredit photo={heroPhoto} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Videos() {
  return (
    <section id="videos" className="section">
      <div className="wrap">
        <div className="mb-14 grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 className="section-title">Videos &amp; Interviews</h2>
          <p className="border-l-2 border-gold pl-5 leading-relaxed text-linen">
            {videosNote}
          </p>
        </div>
        <VideoGrid />
        <p className="mt-14 text-center">
          <Link href="/videos" className="button">
            Open the videos page
          </Link>
        </p>
      </div>
    </section>
  );
}

function Quotes() {
  return (
    <section id="quotes" className="section quote-glow">
      <div className="wrap">
        <h2 className="section-title text-center">In Mel&rsquo;s Words</h2>
        <p className="mx-auto mb-20 mt-6 max-w-3xl text-center leading-relaxed text-linen">
          {quotesNote}
        </p>
        <QuoteList />
        <p className="mt-16 text-center">
          <Link href="/quotes" className="button">
            Open the quotes page
          </Link>
        </p>
      </div>
    </section>
  );
}

function News() {
  return (
    <section id="news" className="section stone">
      <div className="wrap">
        <h2 className="section-title">Latest news</h2>
        <ol className="mt-16 border-l border-gold/40">
          {news.map((item, index) => (
            <li
              key={item.title}
              className="relative pb-14 pl-7 last:pb-0 sm:pl-12 md:grid md:grid-cols-[10rem_1fr] md:gap-10 lg:pl-16"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[5px] top-2.5 h-[9px] w-[9px] rounded-full bg-gold"
              />
              <p className="text-gold">{item.date}</p>
              <div className="mt-2 max-w-2xl md:-mt-1">
                <h3
                  className={
                    index === 0
                      ? 'text-3xl leading-tight sm:text-5xl sm:leading-tight'
                      : 'text-2xl leading-snug sm:text-3xl'
                  }
                >
                  {item.title}
                </h3>
                <p className="mt-4 leading-relaxed">{item.text}</p>
                <p className="mt-3">
                  <External href={item.url}>Read it at {item.source}</External>
                </p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-14">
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
    <section id="trailers" className="section">
      <div className="wrap grid gap-14 lg:grid-cols-[2fr_3fr] lg:gap-24">
        <div>
          <h2 className="section-title">Trailers and clips</h2>
          <p className="mt-8 max-w-md leading-relaxed">
            <strong className="text-linen">Watch out for fakes.</strong> Many
            videos labeled as trailers for this film are fan-made concepts, even
            when the title says &ldquo;official.&rdquo; Check who posted a video
            before you share it.
          </p>
        </div>
        <div className="space-y-12">
          {clips.map((clip) => (
            <article key={clip.title}>
              {clip.youtubeId && (
                <div className="mb-6 aspect-video overflow-hidden border border-gold/40 bg-black">
                  <iframe
                    className="h-full w-full"
                    src={`https://www.youtube-nocookie.com/embed/${clip.youtubeId}`}
                    title={clip.title}
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                  />
                </div>
              )}
              <p className="text-gold">{clip.status}</p>
              <h3 className="mt-1 text-3xl leading-snug sm:text-4xl">
                {clip.title}
              </h3>
              <p className="mt-3 max-w-xl leading-relaxed">{clip.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  // Only finished images appear here. The gallery page shows every slot.
  const ready = images.filter((image) => image.src).slice(0, 3);
  return (
    <section id="gallery" className="pb-24 sm:pb-36">
      <div className="wrap">
        <div className="light-line" />
        <div className="grid items-center gap-8 py-12 lg:grid-cols-[auto_1fr_auto] lg:gap-14">
          <h2 className="text-4xl sm:text-5xl">Gallery</h2>
          <p className="max-w-xl leading-relaxed text-linen">{galleryNote}</p>
          <p>
            <Link href="/gallery" className="button">
              Open the gallery
            </Link>
          </p>
        </div>
        {ready.length > 0 && (
          <div className="pb-14">
            <GalleryGrid images={ready} />
          </div>
        )}
        <div className="light-line" />
      </div>
    </section>
  );
}

function Verse() {
  return (
    <div className="wrap grid items-center gap-6 lg:grid-cols-[6fr_5fr] lg:gap-4">
      <figure className="relative z-10 text-center lg:text-left">
        <blockquote className="font-display text-4xl leading-tight text-linen sm:text-6xl sm:leading-[1.15]">
          &ldquo;Why seek ye the living among the dead? He is not here, but is
          risen.&rdquo;
        </blockquote>
        <figcaption className="mt-8 text-xl text-flame">
          Luke 24:5-6, King James Version
        </figcaption>
      </figure>
      <div>
        <div className="relative mx-auto aspect-[3/4] w-full max-w-lg">
          <Landscape
            photo={scripturePhoto}
            sizes="(min-width: 1024px) 512px, 100vw"
            className="window-photo"
          />
          <div className="window-light absolute inset-0" />
        </div>
        <div className="text-center">
          <PhotoCredit photo={scripturePhoto} />
        </div>
      </div>
    </div>
  );
}

function Scripture() {
  return (
    <section id="scripture">
      <Verse />
      <div className="wrap pb-24 pt-20 sm:pb-36 sm:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="section-title">Scripture and background</h2>
          <p className="mt-6 leading-relaxed">
            These passages tell the story from the burial to the Ascension. They
            are a reading guide, not a list of confirmed scenes.
          </p>
        </div>
        <ol className="mt-16 grid gap-x-16 gap-y-12 md:grid-cols-2 lg:gap-x-24">
          {readings.map((reading, index) => (
            <li
              key={reading.ref}
              className={
                index === readings.length - 1 && index % 2 === 0
                  ? 'md:col-span-2 md:mx-auto md:max-w-xl md:text-center'
                  : ''
              }
            >
              <h3 className="text-3xl">{reading.moment}</h3>
              <p className="mt-2 leading-relaxed">{reading.text}</p>
              <p className="mt-2">
                <External
                  href={`https://www.biblegateway.com/passage/?search=${encodeURIComponent(reading.ref)}&version=KJV`}
                >
                  Read {reading.ref}
                </External>
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Cast() {
  const [lead, ...others] = cast;
  return (
    <section id="cast" className="section stone">
      <div className="wrap">
        <h2 className="section-title text-center">Cast and characters</h2>
        <dl className="mt-20">
          <div className="mx-auto max-w-3xl text-center">
            <dt className="text-2xl text-gold">{lead.role}</dt>
            <dd className="mt-2">
              <span className="block font-display text-5xl leading-none text-linen sm:text-7xl">
                {lead.actor}
              </span>
              <span className="mt-5 block">{lead.note}</span>
            </dd>
          </div>
          <div className="mx-auto mt-20 max-w-4xl space-y-10">
            {others.map((person) => (
              <div
                key={person.role}
                className="text-center sm:grid sm:grid-cols-2 sm:gap-10 sm:text-left"
              >
                <dt className="text-xl text-gold sm:pt-1 sm:text-right">
                  {person.role}
                </dt>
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
          </div>
        </dl>
        <div className="light-line mx-auto mt-20 max-w-4xl" />
        <dl className="mx-auto grid max-w-4xl gap-6 pt-10 text-center sm:grid-cols-3">
          {crew.map((person) => (
            <div key={person.job}>
              <dt className="text-base">{person.job}</dt>
              <dd className="mt-1 text-xl text-linen">{person.name}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Community() {
  return (
    <section id="community" className="section">
      <div className="wrap">
        <h2 className="section-title">Community and discussion</h2>
        <p className="lede mt-6 max-w-2xl">
          Questions to take to your friends, your parish or your group chat.
          Believers, skeptics and film lovers are all welcome here.
        </p>
        <ul className="mt-16 space-y-12">
          {questions.map((question, index) => (
            <li
              key={question}
              className={`max-w-3xl font-display text-3xl leading-snug text-linen sm:text-4xl sm:leading-snug ${
                index % 2 === 1 ? 'lg:ml-auto lg:text-right' : ''
              }`}
            >
              {question}
            </li>
          ))}
        </ul>
        <div className="mt-16">
          {communityUrl ? (
            <External href={communityUrl} className="button">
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

function Parts() {
  return (
    <section id="parts" className="hero-sky relative overflow-hidden">
      <HeroScene />
      <div className="wrap relative pb-[26rem] pt-24 sm:pb-[30rem] sm:pt-36">
        <div className="text-center">
          <h2 className="section-title">Part One vs Part Two</h2>
          <p className="lede mt-6">
            One story, two films, and just over a year between them.
          </p>
        </div>
        <div className="mt-16 grid gap-16 md:grid-cols-2 md:gap-10 lg:gap-16">
          {[
            { key: 'one', name: 'Part One', year: '2027' },
            { key: 'two', name: 'Part Two', year: '2028' },
          ].map((part) => (
            <article
              key={part.key}
              className="gate px-9 pb-10 pt-28 text-center sm:px-14 sm:pt-36"
            >
              <h3>
                <span className="block text-7xl leading-none text-gold lg:text-8xl">
                  {part.year}
                </span>
                <span className="mt-3 block text-3xl">{part.name}</span>
              </h3>
              <dl className="mt-10 space-y-6">
                {comparison.map((row) => (
                  <div key={row.label} className="md:min-h-[5.5rem]">
                    <dt className="text-base">{row.label}</dt>
                    <dd className="text-balance text-xl leading-snug text-linen">
                      {row[part.key]}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
        <p className="mt-12 text-center text-base">
          Dates are the announced US dates and can change. Last checked{' '}
          {lastChecked}.
        </p>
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
      <Scripture />
      <Cast />
      <Community />
      <Parts />
    </main>
  );
}
