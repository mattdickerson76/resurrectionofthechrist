// Structured data (JSON-LD) that tells search engines what each page is.
// It describes this site as an independent fan site. Nothing here should ever
// present the site as the film's own, or outside articles as our own.
import { cast, partOneRelease, partTwoRelease } from '../data/site';
import { imdbUrl } from '../data/gallery';
import { absoluteUrl, siteName, siteUrl } from './seo';

const siteId = `${siteUrl}/#website`;
const publisherId = `${siteUrl}/#publisher`;

// On every page.
export const siteSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': siteId,
      url: `${siteUrl}/`,
      name: siteName,
      description:
        'An independent fan site about the two-part film. Not affiliated with the filmmakers, studios or rights holders.',
      inLanguage: 'en-US',
      publisher: { '@id': publisherId },
    },
    {
      '@type': 'Organization',
      '@id': publisherId,
      name: siteName,
      url: `${siteUrl}/`,
      logo: absoluteUrl('/images/site-icon.png'),
      description:
        'Independent fan publisher. Not affiliated with, authorized by or endorsed by Mel Gibson, Icon Productions or Lionsgate.',
    },
  ],
};

function movie({ name, datePublished, sameAs }) {
  return {
    '@type': 'Movie',
    name,
    datePublished,
    director: { '@type': 'Person', name: 'Mel Gibson' },
    actor: cast.map((person) => ({
      '@type': 'PerformanceRole',
      characterName: person.role,
      actor: { '@type': 'Person', name: person.actor },
    })),
    ...(sameAs ? { sameAs } : {}),
  };
}

// The films a page is about. They are described, not claimed.
export const films = [
  movie({
    name: 'The Resurrection of the Christ: Part One',
    datePublished: partOneRelease,
    sameAs: [
      imdbUrl,
      'https://en.wikipedia.org/wiki/The_Resurrection_of_the_Christ:_Part_One',
    ],
  }),
  movie({
    name: 'The Resurrection of the Christ: Part Two',
    datePublished: partTwoRelease,
    sameAs: [
      'https://en.wikipedia.org/wiki/The_Resurrection_of_the_Christ:_Part_Two',
    ],
  }),
];

// One page, plus its place in the site. type can be WebPage, CollectionPage
// or FAQPage. extra adds anything specific to that page.
export function pageSchema({ type = 'WebPage', name, description, path, extra }) {
  const url = absoluteUrl(path);
  const graph = [
    {
      '@type': type,
      '@id': `${url}#webpage`,
      url,
      name,
      description,
      inLanguage: 'en-US',
      isPartOf: { '@id': siteId },
      publisher: { '@id': publisherId },
      ...extra,
    },
  ];
  if (path !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name, item: url },
      ],
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

// News links. Each article is credited to the outlet that published it.
export function newsListSchema(stories) {
  return {
    '@type': 'ItemList',
    numberOfItems: stories.length,
    itemListElement: stories.map((story, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'NewsArticle',
        name: story.title,
        url: story.url,
        datePublished: story.date,
        publisher: { '@type': 'Organization', name: story.source },
      },
    })),
  };
}
