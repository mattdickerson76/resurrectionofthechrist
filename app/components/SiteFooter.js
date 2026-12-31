import Link from 'next/link';
import { footerCopy } from '../data/guide';
import { allLinks } from '../data/site';
import GuideForm from './GuideForm';

export default function SiteFooter() {
  return (
    <footer>
      <div className="border-t border-gold/40 bg-tomb">
        <div className="wrap grid gap-6 py-12 sm:py-14 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <h2 className="text-2xl leading-tight sm:text-3xl">
              {footerCopy.headline}
            </h2>
            <p className="mt-3 leading-relaxed text-linen">
              {footerCopy.subheadline}
            </p>
          </div>
          <div>
            <GuideForm button={footerCopy.button} />
            <p className="small mt-3">{footerCopy.disclaimer}</p>
          </div>
        </div>
      </div>
      <div id="disclaimer" className="bg-gold text-pitch">
        <div className="wrap grid gap-6 py-14 sm:py-16 lg:grid-cols-[2fr_3fr] lg:gap-20">
          <h2 className="text-3xl leading-tight text-pitch sm:text-4xl">
            This is not the official site
          </h2>
          <div className="space-y-4 font-medium leading-relaxed">
            <p>
              This is an independent website made by fans. It is not affiliated
              with, authorized by, endorsed by or sponsored by Mel Gibson, Icon
              Productions, Lionsgate, or anyone else involved in making or
              releasing the films.
            </p>
            <p>
              Film titles, names and trademarks belong to their owners and are
              used here only to identify the films we discuss. We do not sell
              tickets or merchandise, and we do not speak for the production.
              For official information, go to the studio directly. Every source we
              use is listed on our{' '}
              <Link href="/resources" className="font-bold underline underline-offset-4">
                Resources page
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
      <div className="wrap flex flex-col gap-6 py-10 small">
        <p>Resurrection of the Christ - Unofficial Fan Site</p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3">
          {allLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-flame"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
