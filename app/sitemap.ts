import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteAddress = process.env.NEXT_PUBLIC_SITE_URL
    || process.env.VERCEL_PROJECT_PRODUCTION_URL
    || process.env.VERCEL_URL;
  if (!siteAddress) return [];

  const baseUrl = siteAddress.startsWith('http') ? siteAddress : `https://${siteAddress}`;
  return [{url:baseUrl,lastModified:new Date(),changeFrequency:'monthly',priority:1}];
}
