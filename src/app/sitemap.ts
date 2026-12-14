import type { MetadataRoute } from 'next';
import { getRequestSiteOrigin } from '@/lib/site';

export const dynamic = 'force-dynamic';

const BLOG_SLUGS = [
  '1-acre-land-for-sale-in-bangalore',
  '5-reasons-bangaloreans-love-farmland-near-hosur',
  '5-reasons-to-choose-farmland-luxury-retreats',
  '5-reasons-to-invest-in-vasudha-kalpataru-farmland',
  '5-upcoming-trends-in-future-of-farmland-investment',
  'agricultural-land-for-sale-in-bangalore',
  'agricultural-land-for-sale-near-bangalore-best-option',
  'agricultural-land-in-bangalore-cultivating-prosperity',
  'agricultural-land-in-hosur-a-investment-opportunity',
  'agricultural-land-near-bangalore',
  'agriculture-land-for-sale-in-hosur',
  'agriculture-land-in-hosur-secure-your-piece-of-nature',
  'agroforestry-on-farmland',
  'best-managed-farmland-near-bangalore',
  'best-managed-farmland-near-bangalore-2',
  'best-managed-farmland-near-bangalore-svr-farms',
  'best-managed-farmland-projects-with-ready-plantation',
  'best-real-estate-investment-farmland-2026',
  'biodiversity-in-agroforestry-farms',
  'buy-farmland-near-bangalore-checklist',
  'buying-farm-land-near-bangalore',
  'carbon-positive-farmland-5-powerful-reasons-to-invest',
  'common-mistakes-farmland-buyers-make-india',
  'cultivate-community-cultivate-dreams-with-our-unique-community-farmland-near-bangalore',
  'discover-green-vista-planet-your-premier-managed-farmland-near-bangalore',
  'everything-you-need-to-know-about-managed-farmlands',
  'experience-tranquility-invest-in-a-farm-house-in-hosur',
  'farm-land-for-sale-near-bangalore-7-reasons-to-buy',
  'farmland-in-bangalore',
  'farmland-investment-hosur-gated-plots',
  'farmland-near-hosur-greener-lifestyle-investment-2',
  'farmland-rules-for-non-farmers-in-karnataka-2025',
  'farmland-vs-flat-investment-bangalore-2026',
  'h2o-farms-smart-powerful-water-management-solution',
  'hosur-agricultural-land-own-fertile-land-today',
  'hosur-farm-land-for-sale-prime-agricultural-investment',
  'how-to-buy-farmland-near-bangalore',
  'how-to-grow-organic-vegetables-and-fruits-on-your-own-farmland',
  'how-to-invest-in-farmland',
  'individual-farmland-near-bangalore-explore',
  'invest-in-farmland-near-bangalore',
  'is-farmland-investment-in-india-is-good-in-2025',
  'leasing-out-managed-farmland-2025',
  'luxury-rural-living-in-india-farms-status-symbol',
  'managed-farm-plots-hosur-tamil-nadu',
  'managed-farmland-communities-future-of-rural-living',
  'managed-farmland-near-bangalore',
  'managed-farmland-near-bangalore-2',
  'managed-farmland-near-bangalore-2025-edition',
  'managed-farmland-near-bangalore-3',
  'managed-farmland-near-bangalore-hassle-free-farming',
  'managed-farmland-near-bangalore-in-2025',
  'managed-farmland-near-bangalore-weekend-farming',
  'managed-farmland-near-hosur-hassle-free-farm-ownership',
  'managed-farmland-near-hosur-investment-2',
  'managed-farmland-near-hosur-investment-benefits',
  'managed-farmland-vs-raw-land',
  'mango-farm-for-sale-in-hosur',
  'nri-farmland-investment-india',
  'organic-farming-why-invest-in-water-rich-farmland',
  'organic-farmland-near-bangalore-2025',
  'organic-farmland-near-bangalore-h2o-farms-by-svr-farms',
  'premium-managed-farmland-near-bangalore',
  'red-soil-farmlands-near-bangalore-svr-farms',
  'retirement-planning-farmland-investment-near-bangalore',
  'why-farmland-investment-in-south-bangalore',
  'why-managed-farmland-investment-in-bangalore',
  'why-managed-farmland-near-bangalore-next-investment',
  'why-you-should-invest-in-community-farming-in-bengaluru',
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = await getRequestSiteOrigin();
  const lastModified = new Date('2026-12-14T00:00:00Z');

  const staticRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
    priority: number;
  }> = [
    { path: '/', changeFrequency: 'daily', priority: 1.0 },
    { path: '/tamara', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/projects', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/location-advantages', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/why-thally', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/blogs', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/contact', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/careers', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/faq', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/testimonials', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/privacy-policy', changeFrequency: 'yearly', priority: 0.5 },
  ];

  const mainEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: route.path === '/' ? `${origin}/` : `${origin}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const blogEntries: MetadataRoute.Sitemap = BLOG_SLUGS.map((slug) => ({
    url: `${origin}/blogs/${slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.64,
  }));

  return [...mainEntries, ...blogEntries];
}
