import type { MetadataRoute } from 'next';
import { headers } from 'next/headers';

export const dynamic = 'force-dynamic';

const COM_URL = 'https://www.firstnotch-solutions.com';
const LK_URL = 'https://www.firstnotchsolutions.lk';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const headersList = await headers();

  const host = headersList.get('host')?.toLowerCase() || '';

  const SITE_URL =
    host === 'www.firstnotchsolutions.lk' ||
    host === 'firstnotchsolutions.lk'
      ? LK_URL
      : COM_URL;

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },

    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}