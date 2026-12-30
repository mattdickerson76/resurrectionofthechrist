import JsonLd from '../components/JsonLd';
import RelatedLinks from '../components/RelatedLinks';
import { films, pageSchema } from '../lib/schema';
import { pageMetadata } from '../lib/seo';
import VideoGrid from '../components/VideoGrid';
import { videosNote } from '../data/videos';

const page = {
  title: 'Resurrection of the Christ Videos',
  description:
    'Watch previews, a making-of documentary and Mel Gibson interviews about The Resurrection of the Christ, credited to the channels that posted them.',
  path: '/videos',
};

export const metadata = pageMetadata(page);

export default function VideosPage() {
  return (
    <main className="wrap py-16 sm:py-24">
      <JsonLd
        data={pageSchema({
          ...page,
          name: 'Videos and Interviews',
          type: 'CollectionPage',
          extra: { about: films },
        })}
      />
      <h1 className="text-4xl leading-tight sm:text-5xl">
        Resurrection of the Christ Videos &amp; Interviews
      </h1>
      <p className="mb-16 mt-8 max-w-3xl border-l-2 border-gold pl-5 text-lg leading-relaxed text-linen sm:text-xl sm:leading-relaxed sm:mb-20">
        {videosNote}
      </p>
      <VideoGrid spacious />
      <RelatedLinks show={['quotes', 'news', 'cast']} />
    </main>
  );
}
