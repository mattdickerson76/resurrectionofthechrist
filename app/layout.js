import { Cinzel, Lora } from 'next/font/google';
import SiteFooter from './components/SiteFooter';
import SiteHeader from './components/SiteHeader';
import UnofficialBanner from './components/UnofficialBanner';
import './globals.css';

// Headings: Cinzel, a free typeface drawn from Roman inscriptions.
const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-cinzel',
  display: 'swap',
});

// Body text, quotes and small text: Lora, a book serif that reads easily.
const lora = Lora({
  subsets: ['latin'],
  variable: '--font-lora',
  display: 'swap',
});

const title = 'Resurrection of the Christ - Unofficial Fan Site';
const description =
  'An unofficial, fan-made guide to the two-part film: countdown, news, cast and scripture. Not affiliated with or endorsed by the filmmakers or studios.';

export const metadata = {
  metadataBase: new URL('https://resurrectionofthechrist-beta.vercel.app'),
  title,
  description,
  openGraph: { title, description, url: '/', type: 'website' },
  twitter: { card: 'summary', title, description },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#070504',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cinzel.variable} ${lora.variable}`}>
      <body>
        {/* Stays on screen while scrolling, on every page */}
        <div className="sticky top-0 z-50">
          <UnofficialBanner />
          <SiteHeader />
        </div>
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
