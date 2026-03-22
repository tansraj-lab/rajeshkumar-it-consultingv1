export default function sitemap() {
  const siteUrl = process.env.SITE_URL || 'https://www.rajeshkumaritconsulting.com';

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
