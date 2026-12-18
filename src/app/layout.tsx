
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

import { getSiteUrl, COM_URL } from '@/lib/site-url';

import { Poppins } from 'next/font/google';

import ScrollReset from '@/components/ScrollReset';
import WebsiteIntro from '@/components/WebsiteIntro';
import FirstNotchAIChat from '@/components/ai-chat/FirstNotchAIChat';

import './globals.css';

// ======================================================
// FIRSTNOTCH SOLUTIONS — GLOBAL FONT
// ======================================================

const poppins = Poppins({
  subsets: ['latin'],

  weight: [
    '300',
    '400',
    '500',
    '600',
    '700',
  ],

  display: 'swap',

  variable: '--font-poppins',
});

// ======================================================
// GLOBAL SEO CONFIGURATION
// ======================================================

const SITE_NAME = 'FirstNotch Solutions';

const SITE_TITLE =
  'BPO Company in Sri Lanka | Outsourcing by FirstNotch';

const SITE_DESCRIPTION =
  'FirstNotch is a BPO company in Sri Lanka. We handle customer support, back office and IT services for businesses here and overseas. Book a free discovery call.';

// Primary organization identity
const SITE_URL = COM_URL;

// ======================================================
// DOMAIN-SPECIFIC GLOBAL METADATA
// ======================================================

export async function generateMetadata(): Promise<Metadata> {
  const currentSiteUrl = await getSiteUrl();

  return {
    metadataBase: new URL(currentSiteUrl),

    applicationName: SITE_NAME,

    // ==================================================
    // BING WEBMASTER TOOLS VERIFICATION
    // ==================================================

    verification: {
      other: {
        'msvalidate.01':
          '2B2519FE42C184FB4EBDB8189D2E0742',
      },
    },

    // ==================================================
    // TITLE
    // ==================================================

    title: {
      default: SITE_TITLE,

      template: '%s | FirstNotch Solutions',
    },

    description: SITE_DESCRIPTION,

    keywords: [
      'BPO company in Sri Lanka',
      'BPO services Sri Lanka',
      'Outsourcing services Sri Lanka',
      'Customer support outsourcing',
      'Call center outsourcing',
      'Back office outsourcing',
      'Data entry services Sri Lanka',
      'Document processing services',
      'IT services Sri Lanka',
      'Web development Sri Lanka',
      'IT support services',
      'Offshore outsourcing',
      'FirstNotch Solutions',
    ],

    authors: [
      {
        name: SITE_NAME,
        url: currentSiteUrl,
      },
    ],

    creator: SITE_NAME,

    publisher: SITE_NAME,

    category: 'Business Process Outsourcing',

    // ==================================================
    // CANONICAL
    // ==================================================
    // Canonical URLs are defined individually on each page.
    // Do not assign the homepage canonical globally.

    // ==================================================
    // SEARCH ENGINE CRAWLING
    // ==================================================

    robots: {
      index: true,

      follow: true,

      googleBot: {
        index: true,

        follow: true,

        'max-image-preview': 'large',

        'max-snippet': -1,

        'max-video-preview': -1,
      },
    },

    // ==================================================
    // OPEN GRAPH
    // ==================================================

    openGraph: {
      type: 'website',

      locale: 'en_GB',

      siteName: SITE_NAME,

      title: SITE_TITLE,

      description: SITE_DESCRIPTION,
    },

    // ==================================================
    // X / TWITTER
    // ==================================================

    twitter: {
      card: 'summary',

      title: SITE_TITLE,

      description: SITE_DESCRIPTION,
    },

    // ==================================================
    // FORMAT DETECTION
    // ==================================================

    formatDetection: {
      email: false,

      address: false,

      telephone: false,
    },
  };
}

// ======================================================
// VIEWPORT
// ======================================================

export const viewport: Viewport = {
  width: 'device-width',

  initialScale: 1,

  themeColor: '#FFFFFF',
};

// ======================================================
// ORGANIZATION STRUCTURED DATA
// ======================================================

const organizationSchema = {
  '@context': 'https://schema.org',

  '@type': 'Organization',

  '@id': `${SITE_URL}/#organization`,

  name: 'FirstNotch Solutions (Pvt) Ltd',

  alternateName: 'FirstNotch Solutions',

  url: SITE_URL,

  logo: {
    '@type': 'ImageObject',

    url: `${SITE_URL}/icon.png`,
  },

  description:
    'A BPO company in Sri Lanka providing customer support, back office outsourcing and IT services.',

  address: {
    '@type': 'PostalAddress',

    streetAddress:
      'No 1A, 1/1 R A De Mel Mawatha',

    addressLocality: 'Colombo 4',

    addressCountry: 'LK',
  },

  contactPoint: {
    '@type': 'ContactPoint',

    telephone: '+94-77-222-1966',

    email: 'info@firstnotch-solutions.com',

    contactType: 'sales',

    availableLanguage: [
      'English',
      'Sinhala',
      'Tamil',
      'Hindi',
    ],
  },
};

// ======================================================
// DOMAIN-SPECIFIC WEBSITE STRUCTURED DATA
// ======================================================

function createWebsiteSchema(currentSiteUrl: string) {
  return {
    '@context': 'https://schema.org',

    '@type': 'WebSite',

    '@id': `${currentSiteUrl}/#website`,

    url: currentSiteUrl,

    name: 'FirstNotch Solutions',

    alternateName: 'FirstNotch',

    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
  };
}

// ======================================================
// ROOT LAYOUT
// ======================================================

export default async function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const currentSiteUrl = await getSiteUrl();

  const websiteSchema =
    createWebsiteSchema(currentSiteUrl);

  return (
    <html lang="en-GB">

      <head>
        {/* CLOUDINARY CONNECTION OPTIMIZATION */}

        <link
          rel="preconnect"
          href="https://res.cloudinary.com"
        />

        <link
          rel="dns-prefetch"
          href="https://res.cloudinary.com"
        />
      </head>

      <body
        className={`${poppins.variable} ${poppins.className} m-0 antialiased`}
      >

        {/* ================================================
            ORGANIZATION STRUCTURED DATA
        ================================================= */}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              organizationSchema
            ).replace(/</g, '\\u003c'),
          }}
        />

        {/* ================================================
            WEBSITE STRUCTURED DATA
        ================================================= */}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              websiteSchema
            ).replace(/</g, '\\u003c'),
          }}
        />

        {/* ================================================
            SCROLL RESET
        ================================================= */}

        <ScrollReset />

        {/* ================================================
            RESPONSIVE FIRSTNOTCH INTRO VIDEO

            Desktop / Laptop / Tablet : 16:9
            Mobile                    : 9:16

            Video selection is handled in WebsiteIntro.tsx.
        ================================================= */}

        <WebsiteIntro />

        {/* ================================================
            WEBSITE CONTENT
        ================================================= */}

        {children}

        {/* ================================================
            FIRSTNOTCH AI CHAT
        ================================================= */}

        <FirstNotchAIChat />

      </body>

    </html>
  );
}
