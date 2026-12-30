import { Cinzel, Lora } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import JsonLd from './components/JsonLd';
import SiteFooter from './components/SiteFooter';
import SiteHeader from './components/SiteHeader';
import UnofficialBanner from './components/UnofficialBanner';
import { siteSchema } from './lib/schema';
import { siteName, siteUrl } from './lib/seo';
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

// Each page sets its own title and description. These are the shared parts.
export const metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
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
        <JsonLd data={siteSchema} />
        {/* Stays on screen while scrolling, on every page */}
        <div className="sticky top-0 z-50 shadow-[0_10px_30px_rgba(7,5,4,0.85)]">
          <UnofficialBanner />
          <SiteHeader />
        </div>
        {children}
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
