# Emad Ahmed Portfolio

A responsive Next.js App Router portfolio built with React, TypeScript, Tailwind CSS 4, GSAP, Motion, and Lenis.

## Run locally

Requires Node.js 20 or later.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Validate a production build with `npm run build`, then run it locally with `npm start`.

## Deploy to Vercel

The project uses the standard Next.js build and does not require a custom Vercel build configuration:

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the detected Next.js framework settings and deploy.

For production canonical metadata and the sitemap, set `NEXT_PUBLIC_SITE_URL` in Vercel's project environment variables to the production origin (for example, `https://your-domain.com`) and redeploy. Vercel's production project URL is used as a fallback when available.

## SEO

Page title, description, social metadata, canonical URL (when a production URL is configured), robots directives, `robots.txt`, and `sitemap.xml` are provided through the Next.js Metadata API and App Router metadata routes.

## Project structure

- `app/page.tsx` composes the page and coordinates shared interactions.
- `app/components/` contains the separate portfolio sections and reusable UI.
- `app/data.ts` contains project, service, tool, and FAQ content.
- `app/globals.css` contains global, responsive, and theme styles.
