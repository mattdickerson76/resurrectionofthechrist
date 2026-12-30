import JsonLd from '../components/JsonLd';
import RelatedLinks from '../components/RelatedLinks';
import { films, pageSchema } from '../lib/schema';
import { pageMetadata } from '../lib/seo';
import GalleryGrid from '../components/GalleryGrid';
import { galleryNote, images } from '../data/gallery';

const page = {
  title: 'Resurrection of the Christ Images',
  description:
    'Images from The Resurrection of the Christ, Mel Gibson’s two-part film, credited to their owners and shown for reference by an unofficial fan site.',
  path: '/gallery',
};

export const metadata = pageMetadata({
  ...page,
  // Stays out of search results until the first picture is added.
  index: images.some((image) => image.src),
});

export default function GalleryPage() {
  return (
    <main className="wrap py-16 sm:py-24">
      <JsonLd
        data={pageSchema({
          ...page,
          name: 'Gallery',
          type: 'CollectionPage',
          extra: { about: films },
        })}
      />
      <h1 className="text-4xl leading-tight sm:text-5xl">Resurrection of the Christ Gallery</h1>
      <p className="mb-14 mt-6 max-w-2xl text-lg leading-relaxed text-linen sm:text-xl sm:leading-relaxed">
        {galleryNote}
      </p>
      <GalleryGrid images={images} featureFirst />
      <RelatedLinks show={['cast', 'videos', 'news']} />
    </main>
  );
}
