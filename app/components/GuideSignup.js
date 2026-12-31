import { giftCopy, homeCopy } from '../data/guide';
import GuideForm from './GuideForm';
import Icon from './Icon';

// Film updates signup on the homepage, with the free guide shown as the gift.
// The three arches stand for the three days: the sealed tomb, the silence, and
// the open tomb.
export default function GuideSignup() {
  return (
    <section id="guide" className="wrap py-16 sm:py-24">
      <div className="signup grid gap-10 overflow-hidden px-5 py-9 sm:px-10 sm:py-12 lg:grid-cols-2 lg:items-center lg:gap-14">
        <div>
          <h2 className="text-3xl leading-tight sm:text-[2.75rem] sm:leading-[1.15]">
            {homeCopy.headline}
          </h2>
          <p className="mb-7 mt-5 text-lg leading-relaxed text-linen">
            {homeCopy.support}
          </p>
          <GuideForm button={homeCopy.button} showLabel />
          <p className="small mt-5">{homeCopy.disclaimer}</p>
        </div>

        <div className="gift px-5 pb-8 text-center sm:px-8">
          <p className="mx-auto inline-flex items-center gap-2 rounded-b bg-gold px-4 py-2 font-bold leading-none text-pitch">
            <Icon name="gift" className="h-5 w-5" />
            {giftCopy.label}
          </p>
          <div aria-hidden="true" className="three-days mt-8 flex justify-center gap-3 sm:gap-5">
            {['sealed', 'descent', 'open'].map((name) => (
              <span key={name} className="arch flex items-center justify-center">
                <Icon name={name} className="h-10 w-10 sm:h-12 sm:w-12" />
              </span>
            ))}
          </div>
          <h3 className="mt-7 text-3xl leading-tight text-flame">
            {giftCopy.title}
          </h3>
          <p className="mt-2 font-semibold leading-snug text-linen">
            {giftCopy.subtitle}
          </p>
          <p className="mt-4 leading-relaxed">{giftCopy.text}</p>
        </div>
      </div>
    </section>
  );
}
