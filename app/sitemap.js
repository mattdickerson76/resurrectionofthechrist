import { images } from './data/gallery';
import { lastChecked } from './data/site';
import { absoluteUrl } from './lib/seo';

// Served at /sitemap.xml. Add new pages here.
const paths = [
  '/',
  '/news',
  '/cast',
  '/faq',
  '/videos',
  '/quotes',
  '/community',
  '/resources',
];

export default function sitemap() {
  // The gallery joins once it holds at least one picture.
  const all = images.some((image) => image.src) ? [...paths, '/gallery'] : paths;
  return all.map((path) => ({
    url: absoluteUrl(path),
    lastModified: new Date(`${lastChecked} UTC`),
  }));
}
