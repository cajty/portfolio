import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { cookies } from 'next/headers';
import localFont from 'next/font/local';
import { Analytics } from '@vercel/analytics/next';
import { Providers } from './providers';
import { BRAND_COLORS, SITE_NAME, SITE_URL } from '@/lib/brand';
import { DEFAULT_LANGUAGE, LANGUAGE_COOKIE, LANGUAGE_STORAGE_KEY, parseLanguage } from '@/i18n/config';
import './globals.css';

const atkinsonHyperlegible = localFont({
  src: [
    { path: './fonts/atkinson-hyperlegible-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/atkinson-hyperlegible-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-atkinson',
  display: 'swap',
  fallback: ['Verdana', 'Tahoma', 'Arial', 'sans-serif'],
});

const TITLE = `${SITE_NAME} — Full-stack and applied AI engineer`;
const DESCRIPTION =
  'Ayoub Belyamane is a full-stack and applied AI engineer in Rabat, Morocco. The portfolio covers FastAPI and Spring Boot microservices, React and Next.js apps, and large language model (LLM) workflows.';
const OG_IMAGE = '/brand/og-image.jpg';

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
  openGraph: {
    type: 'website',
    url: '/',
    siteName: SITE_NAME,
    title: TITLE,
    description:
      'See FastAPI and Spring Boot microservices, React and Next.js apps, and large language model (LLM) workflows.',
    locale: 'en_US',
    images: [
      {
        url: OG_IMAGE,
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
      'See FastAPI and Spring Boot microservices, React and Next.js apps, and large language model (LLM) workflows.',
    images: [OG_IMAGE],
  },
};

export const viewport: Viewport = {
  themeColor: BRAND_COLORS.primary600,
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE_NAME,
  jobTitle: 'Full-stack and applied AI engineer',
  url: `${SITE_URL}/`,
  image: `${SITE_URL}${OG_IMAGE}`,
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
    name: 'YouCode, Mohammed VI Polytechnic University',
  },
  knowsAbout: [
    'FastAPI',
    'Spring Boot',
    'React',
    'Next.js',
    'LangChain',
    'LangGraph',
    'PostgreSQL',
    'Amazon Web Services (AWS)',
  ],
};

const themeScript = `try{var t=window.localStorage.getItem('portfolio-theme');var d=t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d){document.documentElement.classList.add('dark')}}catch(e){}`;
const languageScript = `try{var c=document.cookie.match(/(?:^|; )${LANGUAGE_COOKIE}=(en|fr)/);if(!c){var l=window.localStorage.getItem('${LANGUAGE_STORAGE_KEY}');if(l==='en'||l==='fr'){document.documentElement.lang=l}}}catch(e){}`;
const readerScript = `try{var r=document.documentElement;var s=JSON.parse(window.localStorage.getItem('portfolio-reader-options')||'{}');if(s.scale==='large'||s.scale==='x-large'){r.dataset.fontScale=s.scale}if(s.tint==='yellow'||s.tint==='blue'){r.dataset.tint=s.tint}if(s.font==='plain'){r.dataset.readerFont='plain'}}catch(e){}`;

export default async function RootLayout({ children }: { children: ReactNode }) {
  const cookieStore = await cookies();
  const savedLanguage = parseLanguage(cookieStore.get(LANGUAGE_COOKIE)?.value);
  const initialLanguage = savedLanguage ?? DEFAULT_LANGUAGE;

  return (
    <html
      lang={initialLanguage}
      className={atkinsonHyperlegible.variable}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: languageScript }} />
        <script dangerouslySetInnerHTML={{ __html: readerScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body>
        <Providers initialLanguage={initialLanguage} useStoredLanguage={!savedLanguage}>
          {children}
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
