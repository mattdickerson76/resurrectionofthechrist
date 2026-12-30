// News links live in news.js. Most other text you may update is in this file.

export const lastChecked = 'December 29, 2026';

// Part One's announced US release date, as year-month-day. The countdown shows
// the days left until this date in US Eastern time.
export const partOneRelease = '2027-05-06';

export const navLinks = [
  { href: '/videos', label: 'Videos' },
  { href: '/quotes', label: 'Quotes' },
  { href: '/news', label: 'News' },
  { href: '/#scripture', label: 'Scripture' },
  { href: '/#cast', label: 'Cast' },
  { href: '/community', label: 'Community' },
  { href: '/#parts', label: 'Part 1 vs 2' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/resources', label: 'Resources' },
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

// Disqus comments, shown on the homepage and on /community.
export const disqusShortname = 'resurrectionofthechrist';

// These tell Disqus which conversation to show. Keep them the same, even if the
// site moves to a new address, or the comments will start over in a new thread.
export const disqusPage = {
  identifier: 'community',
  url: 'https://resurrectionofthechrist-beta.vercel.app/community',
  title: 'Community - Resurrection of the Christ Unofficial Fan Site',
};

export const communityNote =
  'Fan discussion about the films, plot theories, possible scenes, and more. Comments are public. This is an unofficial fan site.';

export const questions = [
  'Should the film show what happened between Friday and Sunday, or leave it unseen?',
  'Which resurrection appearance do you most want to see on screen?',
  'Does a completely new cast change how you will watch it next to the 2004 film?',
];
