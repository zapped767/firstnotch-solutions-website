import { headers } from 'next/headers';

export const COM_URL =
  'https://www.firstnotch-solutions.com';

export const LK_URL =
  'https://www.firstnotchsolutions.lk';

export async function getSiteUrl(): Promise<string> {
  const headersList = await headers();

  const host = (headersList.get('host') || '')
    .toLowerCase()
    .split(':')[0];

  if (
    host === 'firstnotchsolutions.lk' ||
    host === 'www.firstnotchsolutions.lk'
  ) {
    return LK_URL;
  }

  return COM_URL;
}