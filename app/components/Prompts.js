import { questions } from '../data/site';
import Icon from './Icon';

// The discussion questions. Each one leads down to the comments.
export default function Prompts({ headingLevel: Heading = 'h3' }) {
  return (
    <ul className="grid gap-5 lg:grid-cols-3 lg:gap-6">
      {questions.map((question) => (
        <li key={question} className="prompt group relative flex flex-col p-7 sm:p-8">
          <Icon name="speech" className="h-10 w-10 text-gold" />
          <Heading className="mt-5 flex-1 font-body text-xl font-semibold leading-snug sm:text-2xl sm:leading-snug">
            {question}
          </Heading>
          <a
            href="#comments"
            className="mt-7 inline-flex items-center gap-2 font-bold text-gold transition-colors after:absolute after:inset-0 group-hover:text-flame"
          >
            Share your answer
            <Icon name="down" className="h-4 w-4" />
          </a>
        </li>
      ))}
    </ul>
  );
}
