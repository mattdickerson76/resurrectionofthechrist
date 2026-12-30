import Link from 'next/link';

const pages = {
  news: ['/news', 'News', 'Every headline we have found, newest first.'],
  cast: ['/cast', 'Cast & Characters', 'Who plays whom, from Jesus to Pilate.'],
  faq: ['/faq', 'Questions & Answers', 'Release dates, story, filming and more.'],
  videos: ['/videos', 'Videos & Interviews', 'Previews and conversations about the films.'],
  quotes: ['/quotes', 'In Mel’s Words', 'What Mel Gibson has said, with sources.'],
  scripture: ['/#scripture', 'Scripture', 'The Bible passages behind the story.'],
  community: ['/community', 'Community', 'Share your theories with other fans.'],
};

// Links to other parts of the site, shown at the end of each page.
// Example: <RelatedLinks show={['news', 'cast', 'faq']} />
export default function RelatedLinks({ show }) {
  return (
    <nav aria-labelledby="related" className="mt-20 border-t border-edge pt-12 sm:mt-28">
      <h2 id="related" className="text-2xl sm:text-3xl">
        Keep exploring
      </h2>
      <ul className="mt-6 grid gap-8 sm:grid-cols-3">
        {show.map((key) => {
          const [href, label, text] = pages[key];
          return (
            <li key={key}>
              <Link href={href} className="text-link text-lg font-semibold">
                {label}
              </Link>
              <p className="small mt-2">{text}</p>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
