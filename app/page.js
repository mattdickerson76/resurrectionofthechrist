import Image from 'next/image';
import Link from 'next/link';
import Countdown from './components/Countdown';
import DisqusComments from './components/DisqusComments';
import External from './components/External';
import GalleryGrid from './components/GalleryGrid';
import HeroScene from './components/HeroScene';
import JsonLd from './components/JsonLd';
import Landscape from './components/Landscape';
import NewsList, { TopStory } from './components/NewsList';
import PhotoCredit from './components/PhotoCredit';
import QuoteList from './components/QuoteList';
import VideoGrid from './components/VideoGrid';
import { galleryNote, images } from './data/gallery';
import { allNews, homeNews, newsNote } from './data/news';
import { scripturePhoto } from './data/photos';
import { quotesNote } from './data/quotes';
import {
  cast,
  communityNote,
  comparison,
  crew,
  lastChecked,
  questions,
  readings,
} from './data/site';
import { videosNote } from './data/videos';
import { films, pageSchema } from './lib/schema';
import { pageMetadata } from './lib/seo';

const page = {
  title: 'Resurrection of the Christ: Unofficial Mel Gibson Film Guide',
  description:
    'Fan guide to The Resurrection of the Christ, Mel Gibson’s Passion of the Christ sequel: release dates, cast, news, videos and scripture. Unofficial.',
  path: '/',
};

export const metadata = pageMetadata(page);

function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[max(34rem,calc(100svh-8rem))] xl:min-h-[max(36rem,calc(100svh-5.75rem))] flex-col overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="hero-stage">
          <Image
            src="/images/hero-empty-tomb.jpg"
            alt="An open rock tomb with its round stone rolled aside, among olive trees, with the walls of ancient Jerusalem glowing at dawn"
            fill
            priority
            sizes="(max-aspect-ratio: 1/1) 150vh, 100vw"
            className="hero-image object-cover"
          />
        </div>
        <div className="hero-shade absolute inset-0" />
      </div>

      <div className="mx-auto flex w-full max-w-[90rem] flex-1 flex-col items-center justify-between gap-44 px-5 pb-5 pt-6 text-center sm:px-8 md:gap-48">
        <div>
          <p className="inline-block rounded border-2 border-gold bg-pitch/90 px-4 py-2 font-bold leading-none text-gold">
            Unofficial Fan Site
          </p>
          <h1 className="hero-title mt-4 text-4xl font-semibold leading-[1.05] min-[380px]:text-[2.6rem] sm:text-6xl xl:text-7xl 2xl:text-[5.25rem]">
            Resurrection of&nbsp;the&nbsp;Christ
            <span className="mt-2 block font-body text-base font-semibold leading-snug tracking-normal text-flame sm:text-xl">
              A fan guide to Mel Gibson&rsquo;s two&#8209;part film
            </span>
          </h1>
          <p className="hero-text mt-2 text-balance text-lg italic leading-relaxed text-linen sm:text-xl">
            The stone is moved. The wait is nearly over.
          </p>
        </div>

        <div className="flex w-full flex-col items-center">
          <Countdown />
          <p className="hero-text mt-4 text-sm text-linen/80">
            Hero illustration created with AI
          </p>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="wrap pt-20 sm:pt-32">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="section-title">About the films</h2>
        <p className="lede mt-6">
          <em>The Resurrection of the Christ</em> is Mel Gibson&rsquo;s sequel
          to <em>The Passion of the Christ</em>, told in two parts. Jaakko
          Ohtonen plays Jesus in a{' '}
          <Link href="/cast" className="text-link">
            new cast
          </Link>
          . Part One opens on May 6, 2027, and Part Two on May 25, 2028.
        </p>
        <p className="mt-5 leading-relaxed">
          This unofficial fan site follows the films from the outside, with{' '}
          <Link href="/news" className="text-link">
            the latest news
          </Link>
          ,{' '}
          <Link href="/videos" className="text-link">
            videos and interviews
          </Link>
          ,{' '}
          <Link href="/quotes" className="text-link">
            Gibson&rsquo;s own words
          </Link>{' '}
          and{' '}
          <Link href="#scripture" className="text-link">
            the Bible passages
          </Link>{' '}
          behind the story. New here? Start with the{' '}
          <Link href="/faq" className="text-link">
            questions and answers
          </Link>
          .
        </p>
      </div>
    </section>
  );
}

function Videos() {
  return (
    <section id="videos" className="section">
      <div className="wrap">
        <div className="mb-12 grid gap-6 sm:mb-20 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 className="section-title">Videos &amp; Interviews</h2>
          <p className="small border-l-2 border-gold pl-5 text-linen">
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
        <p className="small mx-auto mb-16 mt-6 max-w-2xl text-center text-linen sm:mb-24">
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
  const [topStory, ...stories] = homeNews;

  return (
    <section id="news" className="stone relative py-16 sm:py-24">
      <div className="wrap">
        <h2 className="section-title text-center">Latest news on the films</h2>
        <p className="mt-3 text-center small">{newsNote}</p>
        <div className="mt-8">
          <TopStory story={topStory} />
        </div>
        <div className="mt-5">
          <NewsList stories={stories} />
        </div>
        <p className="mt-8 text-center">
          <Link href="/news" className="text-link font-bold">
            See all {allNews.length} headlines
          </Link>
        </p>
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
          <h2 className="text-3xl sm:text-4xl">Gallery</h2>
          <p className="small max-w-xl text-linen">{galleryNote}</p>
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
        <blockquote className="text-balance text-3xl leading-snug text-linen sm:text-5xl sm:leading-snug">
          &ldquo;Why seek ye the living among the dead? He is not here, but is
          risen.&rdquo;
        </blockquote>
        <figcaption className="mt-8 text-lg text-flame">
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
          <h2 className="section-title">The Resurrection of Jesus in Scripture</h2>
          <p className="mt-6 leading-relaxed">
            These passages tell the story from the burial to the Ascension. They
            are a reading guide, not a list of confirmed scenes.
          </p>
        </div>
        <ol className="mt-16 grid gap-x-16 gap-y-10 sm:gap-y-16 md:grid-cols-2 lg:gap-x-28">
          {readings.map((reading, index) => (
            <li
              key={reading.ref}
              className={
                index === readings.length - 1 && index % 2 === 0
                  ? 'md:col-span-2 md:mx-auto md:max-w-xl md:text-center'
                  : ''
              }
            >
              <h3 className="text-xl sm:text-2xl">{reading.moment}</h3>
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
            <dt className="text-lg text-gold sm:text-xl">{lead.role}</dt>
            <dd className="mt-2">
              <span className="block font-display text-4xl font-medium leading-tight text-linen sm:text-6xl">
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
                <dt className="text-gold sm:pt-1.5 sm:text-right">
                  {person.role}
                </dt>
                <dd>
                  <span className="block font-display text-xl font-medium leading-tight text-linen sm:text-2xl">
                    {person.actor}
                  </span>
                  <span className="mx-auto mt-2 block max-w-xs small sm:mx-0">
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
              <dt className="small">{person.job}</dt>
              <dd className="mt-1 text-lg text-linen">{person.name}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-14 text-center">
          <Link href="/cast" className="button">
            Meet the cast
          </Link>
        </p>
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
              className={`max-w-2xl text-pretty text-xl italic leading-relaxed text-linen sm:text-3xl sm:leading-relaxed ${
                index % 2 === 1 ? 'lg:ml-auto lg:text-right' : ''
              }`}
            >
              {question}
            </li>
          ))}
        </ul>
        <p className="mb-6 mt-16 max-w-3xl leading-relaxed sm:mt-20">
          {communityNote}
        </p>
        <DisqusComments lazy />
        <p className="mt-6">
          <Link href="/community" className="text-link font-bold">
            Open the full discussion page
          </Link>
        </p>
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
                <span className="block text-6xl leading-none text-gold lg:text-7xl">
                  {part.year}
                </span>
                <span className="mt-3 block text-2xl">{part.name}</span>
              </h3>
              <dl className="mt-10 space-y-6">
                {comparison.map((row) => (
                  <div key={row.label} className="md:min-h-[5.5rem]">
                    <dt className="small">{row.label}</dt>
                    <dd className="text-balance text-lg leading-snug text-linen">
                      {row[part.key]}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
        <p className="mt-12 text-center small">
          Dates are the announced US dates and can change. Last checked{' '}
          {lastChecked}.{' '}
          <Link href="/faq" className="text-link">
            Release dates and other questions
          </Link>
        </p>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <JsonLd data={pageSchema({ ...page, name: page.title, extra: { about: films } })} />
      <Hero />
      <About />
      <Videos />
      <Quotes />
      <News />
      <Gallery />
      <Scripture />
      <Cast />
      <Community />
      <Parts />
    </main>
  );
}
