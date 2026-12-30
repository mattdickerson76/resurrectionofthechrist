// NEWS LINKS. This is the only file you need to edit to update the news.
//
// To add a story, copy one block, paste it anywhere in the list and change it:
//
//   {
//     date: '2027-01-15',            year-month-day, always two digits
//     source: 'Variety',
//     title: 'Short headline here',
//     url: 'https://...',
//     home: true,                    leave this line out for /news only
//   },
//
// Stories sort themselves, newest first. The homepage shows the 10 newest
// stories marked home: true, so older ones drop off by themselves. The newest
// of those is also the large top story.

const homepageLimit = 10;

const stories = [
  // 2026
  {
    date: '2026-12-23',
    source: 'Screen Rant',
    title: 'Why the new films are unlikely to beat box office records',
    url: 'https://screenrant.com/mel-gibson-passion-of-the-christ-biggest-r-rated-movie-resurrection/',
  },
  {
    date: '2026-12-16',
    source: 'Variety',
    title: 'Italian theater owners “very impressed” by early footage',
    url: 'https://variety.com/2026/film/global/mel-gibson-resurrection-of-the-christ-buzz-rai-cinema-lineup-1236973783/',
    home: true,
  },
  {
    date: '2026-11-23',
    source: 'ChurchLeaders',
    title: 'Caviezel tells Raymond Arroyo about losing the role',
    url: 'https://churchleaders.com/news/2225255-jim-caviezel-not-returning-as-jesus.html',
  },
  {
    date: '2026-11-20',
    source: 'Variety',
    title: 'RAI Cinema and Leone Film Group buy Italian rights',
    url: 'https://variety.com/2026/film/global/mel-gibson-resurrection-italy-rai-cinema-leone-film-group-1236954099/',
    home: true,
  },
  {
    date: '2026-11-13',
    source: 'Fox News',
    title: 'Caviezel will “always” be disappointed he isn’t in follow-up',
    url: 'https://www.foxnews.com/entertainment/jim-caviezel-says-hell-always-disappointed-he-isnt-passion-follow-up-hasnt-talked-mel-gibson',
    home: true,
  },
  {
    date: '2026-09-09',
    source: 'Movieguide',
    title: 'What Gibson means by “different realms”',
    url: 'https://www.movieguide.org/news-articles/mel-gibsons-resurrection-of-the-christ-enters-different-realms.html',
  },
  {
    date: '2026-09-08',
    source: 'Crosswalk',
    title: 'Moses and David will appear, Gibson says',
    url: 'https://www.crosswalk.com/headlines/contributors/michael-foust/mel-gibson-shares-new-resurrection-of-the-christ-details-other-realms-moses-and-david.html',
  },
  {
    date: '2026-09-03',
    source: 'The Christian Post',
    title: 'Gibson’s vision: other realms and the “Hell of the just”',
    url: 'https://www.christianpost.com/news/mel-gibson-says-resurrection-will-explore-different-realms.html',
    home: true,
  },
  {
    date: '2026-07-21',
    source: 'Cleveland.com',
    title: 'Writer recalls the conditions Gibson set for the script',
    url: 'https://www.cleveland.com/news/2026/07/the-resurrection-of-the-christ-writer-shares-mel-gibsons-unexpected-warning.html',
  },
  {
    date: '2026-07-19',
    source: 'Fox News',
    title: 'Randall Wallace reveals Gibson’s dark spiritual warning',
    url: 'https://www.foxnews.com/entertainment/resurrection-christ-writer-reveals-mel-gibson-dark-spiritual-warning-passion-sequel',
    home: true,
  },
  {
    date: '2026-07-01',
    source: 'Variety',
    title: '“The Passion” returns to theaters with a sneak peek',
    url: 'https://variety.com/2026/film/news/mel-gibson-passion-of-the-christ-theaterical-release-resurrection-of-the-christ-sneak-peek-1236800050/',
    home: true,
  },
  {
    date: '2026-07-01',
    source: 'CBN News',
    title: '4K “Passion” run set for September 10 to 17',
    url: 'https://cbn.com/news/entertainment/passion-christ-getting-theatrical-re-release-ahead-highly-anticipated-sequel',
  },
  {
    date: '2026-07-01',
    source: 'The A.V. Club',
    title: 'A wry take on the re-release and its teaser',
    url: 'https://www.avclub.com/passion-of-the-christ-rerelease-sneak-peek-resurrection',
  },
  {
    date: '2026-05-22',
    source: 'The Washington Times',
    title: 'First image shows Jaakko Ohtonen as Jesus',
    url: 'https://www.washingtontimes.com/news/2026/may/22/mel-gibson-unveils-first-look-resurrection-christ-delays-release/',
    home: true,
  },
  {
    date: '2026-05-22',
    source: 'Variety',
    title: 'Gibson unveils first look and delays both films',
    url: 'https://au.variety.com/2026/film/global/resurrection-of-the-christ-first-look-release-date-delay-mel-gibson-36851',
  },
  {
    date: '2026-05-21',
    source: 'Deadline',
    title: 'New dates: Part One May 6, 2027; Part Two May 25, 2028',
    url: 'https://deadline.com/2026/05/lionsgate-the-resurrection-of-the-christ-new-release-dates-1236918193/',
    home: true,
  },
  {
    date: '2026-05-21',
    source: 'EWTN News',
    title: 'Production wraps after 134 days in Italy',
    url: 'https://www.ewtnnews.com/world/us/release-dates-for-mel-gibson-s-resurrection-of-the-christ-announced',
    home: true,
  },
  {
    date: '2026-05-21',
    source: 'The Hollywood Reporter',
    title: 'First look at the new Jesus as the release moves',
    url: 'https://www.hollywoodreporter.com/movies/movie-news/mel-gibson-resurrection-of-the-christ-jesus-1236603859/',
  },
  {
    date: '2026-05-21',
    source: 'MovieWeb',
    title: 'First look arrives along with a delay',
    url: 'https://movieweb.com/ressurection-of-the-christ-mel-gibson-first-look/',
  },
  {
    date: '2026-05-02',
    source: 'Collider',
    title: 'Cameras stop rolling on the sequel',
    url: 'https://collider.com/the-official-sequel-to-one-of-the-most-divisive-movies-ever-made-has-wrapped-filming/',
  },
  {
    date: '2026-04-13',
    source: 'Finestre sull’Arte',
    title: 'Pisticci and Craco confirmed as filming locations',
    url: 'https://www.finestresullarte.info/en/cinema-theater-and-tv/mel-gibson-returns-to-italy-pisticci-and-craco-matera-set-of-the-resurrection-of-christ',
  },
  {
    date: '2026-02-23',
    source: 'Beliefnet',
    title: 'Reports say Archbishop Viganò is advising Gibson',
    url: 'https://www.beliefnet.com/columnists/idolchatter/2026/02/mel-gibson-seeks-counsel-from-excommunicated-archbishop-on-resurrection-of-the-christ.html',
  },
  {
    date: '2026-02-18',
    source: 'TRM',
    title: 'Filming starts in Matera (in Italian)',
    url: 'https://www.trmtv.it/cultura/2026_02_18/525096.html',
  },

  // 2025
  {
    date: '2025-10-21',
    source: 'Deadline',
    title: 'Likely the biggest budget at the American Film Market',
    url: 'https://deadline.com/2025/10/mel-gibson-resurrection-christ-big-budget-angels-demons-1236592967/',
  },
  {
    date: '2025-10-18',
    source: 'Aleteia',
    title: 'Meet the actors in the lead roles',
    url: 'https://aleteia.org/2025/10/18/here-are-the-actors-playing-jesus-and-mary-in-the-passion-of-the-christ-sequel/',
  },
  {
    date: '2025-10-15',
    source: 'The Christian Post',
    title: 'Filming begins with a new Jesus',
    url: 'https://www.christianpost.com/news/mel-gibson-begins-filming-the-resurrection-of-the-christ.html',
  },
  {
    date: '2025-10-15',
    source: 'Metro',
    title: 'Recasting draws a backlash',
    url: 'https://metro.co.uk/2025/10/15/mel-gibson-faces-backlash-blasphemous-recast-passion-christ-sequel-24430372/',
  },
  {
    date: '2025-10-14',
    source: 'Variety',
    title: 'Cast revealed: Ohtonen as Jesus, Garriga as Magdalene',
    url: 'https://variety.com/2025/film/global/mel-gibson-resurrection-of-the-christ-new-jesus-mary-magdalene-1236552209/',
    home: true,
  },
  {
    date: '2025-10-10',
    source: 'The Hollywood Reporter',
    title: 'Caviezel won’t return as Jesus',
    url: 'https://www.hollywoodreporter.com/movies/movie-news/passion-of-the-christ-jim-caviezel-resurrection-mel-gibson-1236398258/',
  },
  {
    date: '2025-10-09',
    source: 'Page Six',
    title: 'Sequel will star an all-new cast',
    url: 'https://pagesix.com/2025/10/09/entertainment/mel-gibson-passion-of-the-christ-sequel-stars-new-cast/',
  },
  {
    date: '2025-08-05',
    source: 'The Hollywood Reporter',
    title: 'One sequel becomes two films',
    url: 'https://www.hollywoodreporter.com/movies/movie-news/mel-gibson-resurrection-of-the-christ-broken-into-two-films-1236337980/',
  },
  {
    date: '2025-05-15',
    source: 'The Hollywood Reporter',
    title: 'Lionsgate signs on as studio partner',
    url: 'https://www.hollywoodreporter.com/movies/movie-news/mel-gibson-the-resurrection-of-the-christ-lionsgate-1236218179/',
  },
  {
    date: '2025-03-26',
    source: 'Deadline',
    title: 'Rome’s Cinecittà Studios says cameras roll in summer',
    url: 'https://deadline.com/2025/03/the-resurrection-of-the-christ-mel-gibson-cinecitta-studios-1236350864/',
  },
  {
    date: '2025-01-10',
    source: 'Variety',
    title: 'Gibson tells Joe Rogan he hopes to shoot next year',
    url: 'https://variety.com/2025/film/global/mel-gibson-passion-of-the-christ-sequel-production-1236271551/',
  },

  // Earlier
  {
    date: '2020-09-25',
    source: 'Aleteia',
    title: 'Caviezel, at the time, expects to play Jesus again',
    url: 'https://aleteia.org/2020/09/25/jim-caviezel-to-play-jesus-again-in-sequel-to-the-passion-of-christ/',
  },
  {
    date: '2016-06-09',
    source: 'The Hollywood Reporter',
    title: 'Where it began: a “Passion” sequel is in the works',
    url: 'https://www.hollywoodreporter.com/news/general-news/mel-gibson-planning-passion-christ-901299/',
  },
];

// Everything below runs by itself.

export const newsNote =
  'News aggregated from public sources. This is an unofficial fan site.';

export const allNews = [...stories].sort((a, b) =>
  b.date.localeCompare(a.date)
);

export const homeNews = allNews
  .filter((story) => story.home)
  .slice(0, homepageLimit);

// '2026-12-16' becomes 'Dec 16, 2026'
export function formatDate(date) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
