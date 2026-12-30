// SEO settings and helpers shared by every page.

// The address search engines should treat as the real one.
export const siteUrl = 'https://www.resurrectionofthechrist.com';
export const siteName = 'Resurrection of the Christ - Unofficial Fan Site';

const socialImage = {
  url: '/images/social-card-shroud.jpg',
  width: 1200,
  height: 630,
  alt: 'An empty tomb with the stone rolled away and Jerusalem at dawn. Text: Resurrection of the Christ, Unofficial Fan Site.',
};

export function absoluteUrl(path) {
  return new URL(path, siteUrl).toString();
}

// Builds the title, description, canonical address and sharing tags for a page.
// Pass index: false to keep a page out of search results.
export function pageMetadata({ title, description, path, index = true }) {
  const fullTitle = path === '/' ? title : `${title} | Unofficial Fan Site`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    ...(index ? {} : { robots: { index: false, follow: true } }),
    openGraph: {
      type: 'website',
      siteName,
      locale: 'en_US',
      url: path,
      title: fullTitle,
      description,
      images: [socialImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [{ url: socialImage.url, alt: socialImage.alt }],
    },
  };
}
