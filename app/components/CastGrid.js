import { cast } from '../data/site';
import Icon from './Icon';

// One card per actor. detailed = the longer version used on /cast.
export default function CastGrid({ detailed = false }) {
  const Heading = detailed ? 'h2' : 'h3';
  return (
    <ul
      className={`grid gap-5 sm:grid-cols-2 sm:gap-6 ${detailed ? '' : 'lg:grid-cols-3'}`}
    >
      {cast.map((person) => (
        <li key={person.role} className="card flex flex-col overflow-hidden">
          <div className="cast-niche flex items-end justify-center">
            <span className="arch flex items-center justify-center text-flame">
              <Icon name={person.icon} className="h-12 w-12" />
            </span>
          </div>
          <div className="flex-1 px-6 pb-8 pt-6 text-center">
            <Heading className="text-2xl leading-snug">
              {person.actor}{' '}
              <span className="mt-1 block font-body text-lg font-semibold text-gold">
                as {person.role}
              </span>
            </Heading>
            <p className="mt-3 leading-relaxed text-linen">{person.note}</p>
            {detailed && (
              <>
                <p className="mt-3 leading-relaxed">{person.about}</p>
                {person.in2004 && (
                  <p className="small mt-5 border-t border-edge pt-4">
                    In 2004: {person.in2004}
                  </p>
                )}
              </>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
