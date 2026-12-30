// News links live in news.js. Most other text you may update is in this file.

export const lastChecked = 'December 29, 2026';

// Part One's announced US release date, as year-month-day. The countdown shows
// the days left until this date in US Eastern time.
export const partOneRelease = '2027-05-06';
export const partTwoRelease = '2028-05-25';

// The top menu.
export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/news', label: 'News' },
  { href: '/videos', label: 'Videos' },
  { href: '/cast', label: 'Cast' },
  { href: '/quotes', label: 'Quotes' },
  { href: '/#scripture', label: 'Scripture' },
  { href: '/faq', label: 'FAQ' },
  { href: '/community', label: 'Community' },
];

// The phone menu and the footer have more room, so they also show these.
export const allLinks = [
  ...navLinks,
  { href: '/#parts', label: 'Part 1 vs 2' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/resources', label: 'Resources' },
  { href: '/#signup', label: 'Email updates' },
];

// EMAIL SIGNUP. Paste the address your form service gives you, for example
// 'https://formspree.io/f/abcdwxyz'. While this is empty, the form shows but
// tells visitors that signups are not open yet.
export const signupEndpoint = '';

// note is the short line on the homepage. about is the text on /cast.
// in2004 is who played the part in The Passion of the Christ. icon is a drawing
// from components/Icon.js.
export const cast = [
  {
    role: 'Jesus',
    icon: 'cross',
    actor: 'Jaakko Ohtonen',
    note: 'The Finnish actor succeeds Jim Caviezel in the role.',
    in2004: 'Jim Caviezel',
    about: 'Ohtonen is from Finland. He is known for the historical dramas The Last Kingdom and Vikings: Valhalla. Variety broke the news of his casting in October 2025, and Lionsgate released the first image of him as Jesus in May 2026.',
  },
  {
    role: 'Mary Magdalene',
    icon: 'jar',
    actor: 'Mariela Garriga',
    note: 'In John 20, the first to meet the risen Jesus.',
    in2004: 'Monica Bellucci',
    about: 'Garriga is a Cuban actress who played Marie in the last two Mission: Impossible films. In all four Gospels, Mary Magdalene is among the first to find the tomb empty.',
  },
  {
    role: 'Mary, mother of Jesus',
    icon: 'star',
    actor: 'Kasia Smutniak',
    note: 'At the cross in John 19, and with the disciples in Acts 1.',
    in2004: 'Maia Morgenstern',
    about: 'Smutniak was born in Poland and starred in the Roman drama Domina.',
  },
  {
    role: 'Peter',
    icon: 'key',
    actor: 'Pier Luigi Pasino',
    note: 'He denies Jesus three times, then runs to the empty tomb.',
    in2004: 'Francesco De Vito',
    about: 'Pasino is an Italian actor seen in the Netflix series The Law According to Lidia Poët. After the Resurrection, Peter is restored by Jesus beside the Sea of Galilee in John 21.',
  },
  {
    role: 'Pontius Pilate',
    icon: 'column',
    actor: 'Riccardo Scamarcio',
    note: 'The Roman governor who orders the crucifixion.',
    in2004: 'Hristo Shopov',
    about: 'Scamarcio is an Italian film star. In Matthew 27, Pilate also agrees to a guard on the tomb.',
  },
  {
    role: 'Abraham',
    icon: 'tent',
    actor: 'Rupert Everett',
    note: 'The patriarch of Genesis, listed in the cast by film databases.',
    about: 'Everett is an English actor. Variety first reported his part as undisclosed. If the listing is right, a patriarch who lived long before Jesus would fit Gibson’s talk of a story that moves beyond earthly time.',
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
    icon: 'sealed',
    ref: 'John 19:38-42',
    text: 'Joseph of Arimathea and Nicodemus lay the body in a new tomb in a garden.',
  },
  {
    moment: 'Among the dead',
    icon: 'descent',
    ref: '1 Peter 3:18-20',
    text: 'A short, much-debated passage behind the tradition that Christ descended to the dead.',
  },
  {
    moment: 'The empty tomb',
    icon: 'open',
    ref: 'Mark 16:1-8',
    text: 'Three women arrive at sunrise and find the stone already rolled away.',
  },
  {
    moment: 'In the garden',
    icon: 'olive',
    ref: 'John 20:11-18',
    text: 'Mary Magdalene mistakes Jesus for the gardener until he says her name.',
  },
  {
    moment: 'The road to Emmaus',
    icon: 'road',
    ref: 'Luke 24:13-35',
    text: 'Two travelers walk beside a stranger and recognize him as he breaks bread.',
  },
  {
    moment: 'Thomas',
    icon: 'hand',
    ref: 'John 20:24-29',
    text: 'The disciple who asked for proof is invited to touch the wounds.',
  },
  {
    moment: 'The Ascension',
    icon: 'ascend',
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
