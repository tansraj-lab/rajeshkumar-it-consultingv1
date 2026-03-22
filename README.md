# RajeshKumar IT Consulting - Next.js Website

This is a deploy-ready Next.js website for RajeshKumar IT Consulting with:

- modern landing page
- responsive design with Tailwind CSS
- working contact form backend using Nodemailer
- SEO-ready metadata
- robots.txt and sitemap generation
- schema markup for Google rich results

## 1. Install

```bash
npm install
```

## 2. Configure environment variables

Copy `.env.example` to `.env.local` and update the values.

```bash
cp .env.example .env.local
```

Recommended SMTP settings:

- Outlook/Hotmail via SMTP relay or Microsoft 365 SMTP account
- Gmail with app password
- Brevo / SendGrid SMTP

## 3. Run locally

```bash
npm run dev
```

Open `http://localhost:3000`

## 4. Deploy to Vercel

1. Push the folder to GitHub
2. Import the repository into Vercel
3. Add the environment variables from `.env.example`
4. Deploy

## 5. Contact form backend

The form posts to:

- `POST /api/contact`

Required environment variables:

- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASS`
- `CONTACT_TO_EMAIL`
- `CONTACT_FROM_EMAIL`
- `SITE_URL`

## 6. SEO setup included

Already configured:

- page title and meta description
- keywords
- canonical URL support
- Open Graph tags
- Twitter card tags
- robots.txt
- sitemap.xml
- JSON-LD structured data

## 7. Google ranking checklist

After deployment:

1. Connect your custom domain
2. Add the site to Google Search Console
3. Submit `https://your-domain.com/sitemap.xml`
4. Add your business to Google Business Profile if relevant
5. Create a LinkedIn company page and link back to your site
6. Add service/location keywords naturally in future blog or case-study pages

## 8. Recommended domain names

- rajeshkumaritconsulting.com
- rajeshkumarit.com
- rk-itconsulting.com

## 9. Recommended next improvements

- add a portfolio/case studies page
- add LinkedIn profile link
- add Google Analytics or Plausible
- add testimonials
- add success page after form submission
