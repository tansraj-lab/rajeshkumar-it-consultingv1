import './globals.css';

const siteUrl = process.env.SITE_URL || 'https://www.rajeshkumaritconsulting.com';
const title = 'RajeshKumar IT Consulting | Azure, Power BI & Business Analysis';
const description = 'RajeshKumar IT Consulting delivers Azure consulting, Power BI dashboards, data integration, and business analysis services for modern organizations.';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    'Azure consultant Switzerland',
    'Power BI consultant Switzerland',
    'Business analyst Switzerland',
    'Azure Power BI consulting',
    'RajeshKumar IT Consulting',
  ],
  applicationName: 'RajeshKumar IT Consulting',
  authors: [{ name: 'Rajesh Kumar' }],
  creator: 'Rajesh Kumar',
  publisher: 'RajeshKumar IT Consulting',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    title,
    description,
    siteName: 'RajeshKumar IT Consulting',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
