// Questions and answers on the /faq page. Keep answers short and factual.
// link is optional and points to a page on this site.
import { lastChecked } from './site';

export const faq = [
  {
    question: 'What is The Resurrection of the Christ?',
    answer:
      'It is a two-part biblical drama directed by Mel Gibson, and the follow-up to his 2004 film The Passion of the Christ. It picks up the story after the crucifixion. Lionsgate is releasing both parts with Gibson’s company, Icon Productions.',
    link: { href: '/#parts', label: 'Compare Part One and Part Two' },
  },
  {
    question: 'When does The Resurrection of the Christ come out?',
    answer:
      'Part One is dated for US theaters on Thursday, May 6, 2027. Part Two follows on Thursday, May 25, 2028. Both days are Ascension Day in their year.',
    link: { href: '/#top', label: 'See the countdown to Part One' },
  },
  {
    question: 'Why did the release dates change?',
    answer:
      'Part One was first planned for Good Friday, March 26, 2027, with Part Two on May 6, 2027. In May 2026 Lionsgate moved Part One to May 6, 2027, and Part Two to May 25, 2028, so the films now open about a year apart.',
    link: { href: '/news', label: 'Read the coverage' },
  },
  {
    question: 'Is it a sequel to The Passion of the Christ?',
    answer:
      'Yes. Gibson directed both, and the new story continues from the death of Jesus. The main roles have been recast, so none of the leads from 2004 return in the same parts.',
    link: { href: '/cast', label: 'See who plays whom' },
  },
  {
    question: 'Who plays Jesus?',
    answer:
      'Finnish actor Jaakko Ohtonen, known for The Last Kingdom, plays Jesus. Mariela Garriga plays Mary Magdalene.',
    link: { href: '/cast', label: 'Read about the cast' },
  },
  {
    question: 'Why isn’t Jim Caviezel returning as Jesus?',
    answer:
      'The new story begins just after the crucifixion, but more than twenty years have passed since the first film. A source told Variety that making the original cast look younger with digital effects would have been very costly. Caviezel told Fox News in November 2026 that he will always be disappointed.',
    link: { href: '/news', label: 'Find both articles' },
  },
  {
    question: 'Is The Resurrection of the Christ an Easter movie?',
    answer:
      'Its subject is the Easter story, but it does not open at Easter. Part One was first set for Good Friday 2027 and now opens on Ascension Day, when churches mark Jesus being taken up to heaven, forty days into the Easter season.',
    link: { href: '/#scripture', label: 'Read the passages behind the story' },
  },
  {
    question: 'What will the films show?',
    answer:
      'The full plot has not been announced. Gibson has said the story will go beyond the Gospel scenes at the tomb, into the time before creation and what he calls the Hell of the just and the Hell of the damned.',
    link: { href: '/quotes', label: 'Read what Gibson has said' },
  },
  {
    question: 'Where was it filmed?',
    answer:
      'In Italy, over 134 days. Work was based at Cinecittà Studios in Rome, with locations including Bari, Ginosa, Craco, Brindisi and Matera. Filming finished in spring 2026.',
    link: { href: '/news', label: 'See the production news' },
  },
  {
    question: 'Is there a trailer?',
    answer: `We had not found a full trailer from Lionsgate when we last checked, on ${lastChecked}. A behind-the-scenes sneak peek played with the 4K re-release of The Passion of the Christ in September 2026.`,
    link: { href: '/videos', label: 'Watch interviews and previews' },
  },
  {
    question: 'Is this the official website for the film?',
    answer:
      'No. This is an independent fan site with no connection to Mel Gibson, Icon Productions, Lionsgate or anyone else making the films. Our Resources page links to the film’s own website.',
    link: { href: '/resources', label: 'Open the Resources page' },
  },
];
