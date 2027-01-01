import type { Metadata, Viewport } from 'next';
import { Barlow, Big_Shoulders_Stencil } from 'next/font/google';
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION, IDENTITY, CONTACT } from '@/lib/constants';
import './globals.css';

const bigShoulders = Big_Shoulders_Stencil({
  subsets: ['latin'],
  variable: '--font-big-shoulders',
  display: 'swap',
  weight: '900',
  adjustFontFallback: false, // next/font has no metrics for this one
});

const barlow = Barlow({
  subsets: ['latin'],
  variable: '--font-barlow',
  display: 'swap',
  weight: ['400', '500', '600'],
});

export const viewport: Viewport = {
  themeColor: '#ff8a2a',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s | ${IDENTITY.name}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'Shashwat Singh',
    'Software Engineer',
    'AI Systems Developer',
    'Competitive Robotics Engineer',
    'Portfolio',
    'Full Stack Developer',
    'Combat Robotics',
    'AI',
    'Cloud Infrastructure',
  ],
  authors: [{ name: IDENTITY.name }],
  creator: IDENTITY.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    siteName: IDENTITY.name,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  alternates: {
    canonical: SITE_URL,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: IDENTITY.name,
    url: SITE_URL,
    jobTitle: IDENTITY.roles,
    description: SITE_DESCRIPTION,
    sameAs: [
      CONTACT.github,
      CONTACT.linkedin,
    ],
  };

  return (
    <html
      lang="en"
      className={`${bigShoulders.variable} ${barlow.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
