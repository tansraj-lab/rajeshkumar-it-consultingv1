export default function robots() {
  const siteUrl = process.env.SITE_URL || 'https://www.rajeshkumaritconsulting.com';

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
