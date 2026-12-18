
import type { Metadata } from 'next';

import { getSiteUrl, LK_URL } from '@/lib/site-url';

import HomeMotion from '../components/HomeMotion';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Journey from '../components/Journey';
import StoryContact from '../components/StoryContact';

import {
  About,
  ClientStats,
  Hiring,
  QuoteBand,
  ResultsIndustries,
  Standards,
} from '../components/ContentBlocks';

// ======================================================
// FIRSTNOTCH SOLUTIONS — HOMEPAGE SEO
// ======================================================

const SITE_NAME = 'FirstNotch Solutions';

// ======================================================
// DOMAIN-SPECIFIC NEXT.JS METADATA
// ======================================================

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await getSiteUrl();

  const isSriLanka = siteUrl === LK_URL;

  // ====================================================
  // DOMAIN-SPECIFIC SEO TITLE
  // ====================================================

  const seoTitle = isSriLanka
    ? 'FirstNotch Solutions Sri Lanka | BPO & IT Services'
    : 'FirstNotch Solutions | BPO & Global Outsourcing Services';

  // ====================================================
  // DOMAIN-SPECIFIC SEO DESCRIPTION
  // ====================================================

  const seoDescription = isSriLanka
    ? 'FirstNotch Solutions is a BPO company in Sri Lanka providing customer support, back office outsourcing, IT services and web development for local businesses.'
    : 'FirstNotch Solutions provides customer support outsourcing, back office operations and IT services from Sri Lanka to businesses worldwide. Book a free discovery call.';

  return {
    metadataBase: new URL(siteUrl),

    applicationName: SITE_NAME,

    // ==================================================
    // TITLE
    // ==================================================

    title: {
      absolute: seoTitle,
    },

    description: seoDescription,

    // ==================================================
    // SEO KEYWORDS
    // ==================================================

    keywords: [
      'FirstNotch Solutions',
      'FirstNotch Solutions Sri Lanka',
      'FirstNotchSolutions',
      'BPO company in Sri Lanka',
      'BPO services Sri Lanka',
      'Outsourcing to Sri Lanka',
      'Outsourcing company in Sri Lanka',
      'Customer support outsourcing',
      'Call center outsourcing Sri Lanka',
      'Back office outsourcing',
      'Data entry outsourcing',
      'Document processing services',
      'KYC and AML support',
      'IT services in Sri Lanka',
      'IT support Sri Lanka',
      'Web development Sri Lanka',
      'Offshore outsourcing',
    ],

    // ==================================================
    // DOMAIN-SPECIFIC CANONICAL URL
    // ==================================================

    alternates: {
      canonical: `${siteUrl}/`,
    },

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

      title: seoTitle,

      description: seoDescription,

      url: `${siteUrl}/`,
    },

    // ==================================================
    // X / TWITTER
    // ==================================================

    twitter: {
      card: 'summary',

      title: seoTitle,

      description: seoDescription,
    },
  };
}

// ======================================================
// HOMEPAGE
// ======================================================

export default function HomePage() {
  return (
    <HomeMotion>

      {/* Skip to Content */}

      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[110] -translate-y-24 rounded-full bg-white px-5 py-3 text-sm text-[#17191C] focus:translate-y-0"
      >
        Skip to content
      </a>

      {/* Existing Navbar */}

      <Navbar />

      <main
        id="main-content"
        tabIndex={-1}
        className="outline-none"
      >

        {/* Homepage Hero */}

        <Hero />

        {/* Statistics */}

        <ClientStats />

        {/* ORIGINAL WHY OUTSOURCE SECTION */}

        <About />

        {/* Services */}

        <Services />

        <QuoteBand index={0} />

        {/* Standards */}

        <Standards />

        <QuoteBand index={1} />

        {/* Hiring */}

        <Hiring />

        <QuoteBand index={2} />

        {/* Journey */}

        <Journey />

        <QuoteBand index={3} />

        {/* Results and Industries */}

        <ResultsIndustries />

        <QuoteBand index={4} />

        {/* Contact and Footer */}

        <StoryContact />

      </main>

    </HomeMotion>
  );
}
