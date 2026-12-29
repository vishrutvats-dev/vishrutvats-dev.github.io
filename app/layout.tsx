import type { Metadata, Viewport } from 'next';
import { Red_Hat_Display, Red_Hat_Text } from 'next/font/google';
import type { ReactNode } from 'react';
import './globals.css';

const display = Red_Hat_Display({ subsets: ['latin'], weight: ['500', '700', '800'], variable: '--font-display' });
const text = Red_Hat_Text({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-text' });

const title = 'Vishrut Vats | Full-stack engineer';

export const metadata: Metadata = {
  metadataBase: new URL('https://vishrutvats-dev.github.io'),
  title,
  description:
    'Vishrut Vats is a full-stack engineer in Bengaluru building banking products with React, Next.js, Python and FastAPI. AWS Certified Solutions Architect, Professional.',
  alternates: { canonical: '/' },
  openGraph: { title, description: 'Banking products with React, Next.js, Python and FastAPI.', type: 'website', url: '/' },
};

export const viewport: Viewport = { themeColor: '#16181d', viewportFit: 'cover' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
