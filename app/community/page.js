import JsonLd from '../components/JsonLd';
import Prompts from '../components/Prompts';
import RelatedLinks from '../components/RelatedLinks';
import { films, pageSchema } from '../lib/schema';
import { pageMetadata } from '../lib/seo';
import DisqusComments from '../components/DisqusComments';
import { communityNote } from '../data/site';

const page = {
  title: 'Resurrection of the Christ Discussion',
  description:
    'Join the public fan discussion of The Resurrection of the Christ. Share plot theories, possible scenes and hopes for Mel Gibson’s two films.',
  path: '/community',
};

export const metadata = pageMetadata(page);

export default function CommunityPage() {
  return (
    <main className="wrap py-16 sm:py-24">
      <JsonLd
        data={pageSchema({
          ...page,
          name: 'Community',
          extra: { about: films },
        })}
      />
      <h1 className="text-4xl leading-tight sm:text-5xl">Community: Fan Discussion of the Films</h1>
      <p className="mb-10 mt-8 max-w-3xl border-l-2 border-gold pl-5 text-lg leading-relaxed text-linen sm:mb-12 sm:text-xl sm:leading-relaxed">
        {communityNote}
      </p>
      <div className="mb-10 sm:mb-12">
        <Prompts headingLevel="h2" />
      </div>
      <DisqusComments />
      <RelatedLinks show={['quotes', 'scripture', 'faq']} />
    </main>
  );
}
