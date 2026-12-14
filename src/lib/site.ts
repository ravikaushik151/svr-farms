import { headers } from 'next/headers';

/**
 * Resolves the canonical origin (.com vs .in) from the incoming request Host header.
 */
export async function getRequestSiteOrigin(): Promise<string> {
  const headersList = await headers();
  const host = (
    headersList.get('x-forwarded-host') ||
    headersList.get('host') ||
    ''
  ).toLowerCase();

  if (host.includes('littleenglandfarms.in')) {
    return 'https://www.littleenglandfarms.in';
  }

  return 'https://www.littleenglandfarms.com';
}
