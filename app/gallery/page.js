import GalleryGrid from '../components/GalleryGrid';
import { galleryNote, images } from '../data/gallery';

export const metadata = {
  title: 'Gallery | Resurrection of the Christ - Unofficial Fan Site',
  description:
    'Credited images related to the film, collected by an unofficial fan site for reference and commentary.',
};

export default function GalleryPage() {
  return (
    <main className="wrap py-16 sm:py-24">
      <h1 className="text-4xl leading-tight sm:text-5xl">Gallery</h1>
      <p className="mb-14 mt-6 max-w-2xl text-lg leading-relaxed text-linen sm:text-xl sm:leading-relaxed">
        {galleryNote}
      </p>
      <GalleryGrid images={images} featureFirst />
    </main>
  );
}
