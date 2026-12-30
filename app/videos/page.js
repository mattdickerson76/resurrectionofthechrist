import VideoGrid from '../components/VideoGrid';
import { videosNote } from '../data/videos';

export const metadata = {
  title: 'Videos & Interviews | Resurrection of the Christ - Unofficial Fan Site',
  description:
    'Third-party YouTube videos and interviews about the film, collected by an unofficial fan site.',
};

export default function VideosPage() {
  return (
    <main className="wrap py-16 sm:py-24">
      <h1 className="text-4xl leading-tight sm:text-5xl">
        Videos &amp; Interviews
      </h1>
      <p className="mb-16 mt-8 max-w-3xl border-l-2 border-gold pl-5 text-lg leading-relaxed text-linen sm:text-xl sm:leading-relaxed sm:mb-20">
        {videosNote}
      </p>
      <VideoGrid spacious />
    </main>
  );
}
