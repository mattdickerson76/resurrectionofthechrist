import DisqusComments from '../components/DisqusComments';
import { communityNote } from '../data/site';

export const metadata = {
  title: 'Community | Resurrection of the Christ - Unofficial Fan Site',
  description:
    'Public fan discussion about the two films: plot theories, possible scenes and more. An unofficial fan site.',
};

export default function CommunityPage() {
  return (
    <main className="wrap py-16 sm:py-24">
      <h1 className="text-4xl leading-tight sm:text-5xl">Community</h1>
      <p className="mb-10 mt-8 max-w-3xl border-l-2 border-gold pl-5 text-lg leading-relaxed text-linen sm:mb-12 sm:text-xl sm:leading-relaxed">
        {communityNote}
      </p>
      <DisqusComments />
    </main>
  );
}
