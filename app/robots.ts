import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const siteAddress = process.env.NEXT_PUBLIC_SITE_URL
    || process.env.VERCEL_PROJECT_PRODUCTION_URL
    || process.env.VERCEL_URL;
  const sitemap = siteAddress
    ? `${siteAddress.startsWith('http') ? siteAddress : `https://${siteAddress}`}/sitemap.xml`
    : undefined;

  return {
    rules: {userAgent:'*',allow:'/'},
    ...(sitemap ? {sitemap} : {})
  };
}
