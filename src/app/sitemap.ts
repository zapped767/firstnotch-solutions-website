import type { MetadataRoute } from 'next';
import { headers } from 'next/headers';

export const dynamic = 'force-dynamic';

const COM_URL = 'https://www.firstnotch-solutions.com';
const LK_URL = 'https://www.firstnotchsolutions.lk';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const headersList = await headers();

  const host = headersList.get('host')?.toLowerCase() || '';

  const BASE_URL =
    host === 'www.firstnotchsolutions.lk' ||
    host === 'firstnotchsolutions.lk'
      ? LK_URL
      : COM_URL;

  const routes = [
    // HOME
    '/',

    // MAIN SERVICES
    '/services',

    // CUSTOMER SUPPORT
    '/services/customer-support-outsourcing',
    '/services/customer-support-outsourcing/inbound-call-support',
    '/services/customer-support-outsourcing/outbound-call-support',
    '/services/customer-support-outsourcing/customer-service',
    '/services/customer-support-outsourcing/customer-retention',
    '/services/customer-support-outsourcing/complaint-query-handling',

    // BPO & BACK OFFICE
    '/services/bpo-back-office-outsourcing',
    '/services/bpo-back-office-outsourcing/data-entry-processing',
    '/services/bpo-back-office-outsourcing/document-processing',
    '/services/bpo-back-office-outsourcing/data-verification-validation',
    '/services/bpo-back-office-outsourcing/compliance-kyc-aml-support',
    '/services/bpo-back-office-outsourcing/lead-generation',
    '/services/bpo-back-office-outsourcing/back-office-operations',
    '/services/bpo-back-office-outsourcing/virtual-assistant-services',

    // IT SERVICES
    '/services/it-services',
    '/services/it-services/web-development',
    '/services/it-services/website-maintenance',
    '/services/it-services/it-support',
    '/services/it-services/technical-support',

    // COMPANY PAGES
    '/about',
    '/how-we-hire',
    '/work-with-us',
    '/book-a-free-call',

    // CULTURE
    '/culture',
    '/culture/celebrations',
    '/culture/learning',
    '/culture/our-people',
    '/culture/teamwork',
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
  }));
}