import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Analytics } from '@vercel/analytics/next';
import { Providers } from './providers';
import './globals.css';

const SITE_URL = 'https://belyamaneayoub.vercel.app';
const TITLE = 'Ayoub Belyamane — Full-Stack & Applied AI Engineer';
const DESCRIPTION =
  'Ayoub Belyamane is a Full-Stack & Applied AI Engineer in Rabat, Morocco, building FastAPI and Spring Boot microservices, React/Next.js applications, and LLM-powered workflows.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/genetic-engineering-svgrepo-com.svg',
  },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Ayoub Belyamane',
    title: TITLE,
    description:
      'Scalable microservices and LLM-powered workflows with Spring Boot, FastAPI, and React/Next.js.',
    locale: 'en_US',
    alternateLocale: ['fr_FR'],
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: TITLE,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description:
      'Scalable microservices and LLM-powered workflows with Spring Boot, FastAPI, and React/Next.js.',
    images: ['/og-image.jpg'],
  },
};

export const viewport: Viewport = {
  themeColor: '#2563eb',
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Ayoub Belyamane',
  jobTitle: 'Full-Stack & Applied AI Engineer',
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/og-image.jpg`,
  email: 'mailto:Belyamaneayoub1@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Rabat',
    addressCountry: 'MA',
  },
  sameAs: [
    'https://github.com/cajty',
    'https://www.linkedin.com/in/belyamaneayoub',
  ],
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'YouCode (UM6P)',
  },
  knowsAbout: [
    'FastAPI',
    'Spring Boot',
    'React',
    'Next.js',
    'LangChain',
    'LangGraph',
    'PostgreSQL',
    'AWS',
  ],
};

const themeScript = `try{if(window.matchMedia('(prefers-color-scheme: dark)').matches){document.documentElement.classList.add('dark')}}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body>
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
