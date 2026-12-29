import './globals.css';

export const metadata = {
  title: 'Resurrection of the Christ - Unofficial Fan Site',
  description:
    'An unofficial, fan-made website. Not affiliated with or endorsed by the official production.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0c0b0a',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
