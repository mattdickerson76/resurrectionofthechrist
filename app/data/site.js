// Everything you are likely to update lives in this file.

export const lastChecked = 'December 29, 2026';

// Midnight Eastern Time on Part One's announced US release date.
export const partOneRelease = '2027-05-06T00:00:00-04:00';

export const navLinks = [
  { href: '/videos', label: 'Videos' },
  { href: '/quotes', label: 'Quotes' },
  { href: '/#news', label: 'News' },
  { href: '/#trailers', label: 'Trailers' },
  { href: '/#cast', label: 'Cast' },
  { href: '/#scripture', label: 'Scripture' },
  { href: '/#community', label: 'Community' },
  { href: '/#parts', label: 'Part 1 vs 2' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/resources', label: 'Resources' },
];

// Newest first. Each item becomes a card.
export const news = [
  {
    date: 'July 1, 2026',
    title: 'The Passion returns to theaters with a look at the sequel',
    text: 'Lionsgate and Fathom Entertainment announced a remastered 4K run of the 2004 film for September 10 to 17, with a behind-the-scenes preview of Part One attached.',
    source: 'CBN News',
    url: 'https://cbn.com/news/entertainment/passion-christ-getting-theatrical-re-release-ahead-highly-anticipated-sequel',
  },
  {
    date: 'May 21, 2026',
    title: 'Both films get new release dates',
    text: 'Part One moved from Good Friday to May 6, 2027. Part Two moved a full year, to May 25, 2028.',
    source: 'Deadline',
    url: 'https://deadline.com/2026/05/lionsgate-the-resurrection-of-the-christ-new-release-dates-1236918193/',
  },
  {
    date: 'May 21, 2026',
    title: 'Filming wraps in Italy, and a first image arrives',
    text: 'The shoot took 134 days, in locations including Rome, Matera and Craco. The first still shows Jaakko Ohtonen as Jesus.',
    source: 'The Washington Times',
    url: 'https://www.washingtontimes.com/news/2026/may/22/mel-gibson-unveils-first-look-resurrection-christ-delays-release/',
  },
  {
    date: 'October 2025',
    title: 'A new cast is revealed',
    text: 'Jaakko Ohtonen takes over the role Jim Caviezel played in 2004, with Mariela Garriga as Mary Magdalene.',
    source: 'Variety',
    url: 'https://variety.com/2025/film/global/mel-gibson-resurrection-of-the-christ-new-jesus-mary-magdalene-1236552209/',
  },
];

// When an official video is out, paste the ID from its YouTube address
// (the part after "v=") and it will play on the page. Only use videos posted
// by the studio's own channel.
export const clips = [
  {
    title: 'Part One trailer',
    status: 'Not confirmed yet',
    text: 'We have not been able to confirm an official trailer. It will play here once the studio posts one.',
    youtubeId: '',
  },
  {
    title: 'Behind-the-scenes preview',
    status: 'Announced for theaters, September 2026',
    text: 'Announced as an extra for audiences at the 4K re-release of The Passion of the Christ.',
    youtubeId: '',
  },
];

export const cast = [
  {
    role: 'Jesus',
    actor: 'Jaakko Ohtonen',
    note: 'The Finnish actor succeeds Jim Caviezel in the role.',
  },
  {
    role: 'Mary Magdalene',
    actor: 'Mariela Garriga',
    note: 'In John 20, the first to meet the risen Jesus.',
  },
  {
    role: 'Mary, mother of Jesus',
    actor: 'Kasia Smutniak',
    note: 'At the cross in John 19, and with the disciples in Acts 1.',
  },
  {
    role: 'Peter',
    actor: 'Pier Luigi Pasino',
    note: 'He denies Jesus three times, then runs to the empty tomb.',
  },
  {
    role: 'Pontius Pilate',
    actor: 'Riccardo Scamarcio',
    note: 'The Roman governor who orders the crucifixion.',
  },
  {
    role: 'Abraham',
    actor: 'Rupert Everett',
    note: 'The patriarch of Genesis, listed in the cast by film databases.',
  },
];

export const crew = [
  { job: 'Director', name: 'Mel Gibson' },
  { job: 'Writers', name: 'Mel Gibson, Randall Wallace' },
  { job: 'Producers', name: 'Mel Gibson, Bruce Davey' },
];

export const readings = [
  {
    moment: 'The burial',
    ref: 'John 19:38-42',
    text: 'Joseph of Arimathea and Nicodemus lay the body in a new tomb in a garden.',
  },
  {
    moment: 'Among the dead',
    ref: '1 Peter 3:18-20',
    text: 'A short, much-debated passage behind the tradition that Christ descended to the dead.',
  },
  {
    moment: 'The empty tomb',
    ref: 'Mark 16:1-8',
    text: 'Three women arrive at sunrise and find the stone already rolled away.',
  },
  {
    moment: 'In the garden',
    ref: 'John 20:11-18',
    text: 'Mary Magdalene mistakes Jesus for the gardener until he says her name.',
  },
  {
    moment: 'The road to Emmaus',
    ref: 'Luke 24:13-35',
    text: 'Two travelers walk beside a stranger and recognize him as he breaks bread.',
  },
  {
    moment: 'Thomas',
    ref: 'John 20:24-29',
    text: 'The disciple who asked for proof is invited to touch the wounds.',
  },
  {
    moment: 'The Ascension',
    ref: 'Acts 1:1-11',
    text: 'Forty days on, Jesus is taken up. Both films are dated to open on Ascension Day.',
  },
];

export const comparison = [
  {
    label: 'US release date',
    one: 'Thursday, May 6, 2027',
    two: 'Thursday, May 25, 2028',
  },
  { label: 'Falls on', one: 'Ascension Day', two: 'Ascension Day' },
  {
    label: 'First planned for',
    one: 'March 26, 2027 (Good Friday)',
    two: 'May 6, 2027',
  },
  {
    label: 'Filming',
    one: 'Finished, spring 2026',
    two: 'Finished, shot alongside Part One',
  },
  {
    label: 'Story',
    one: 'Picks up after the crucifixion. Full plot not announced.',
    two: 'How the story divides between the films is not announced.',
  },
];

// Paste a link to your Discord, subreddit or forum and a join button appears.
export const communityUrl = '';

export const questions = [
  'Should the film show what happened between Friday and Sunday, or leave it unseen?',
  'Which resurrection appearance do you most want to see on screen?',
  'Does a completely new cast change how you will watch it next to the 2004 film?',
];
