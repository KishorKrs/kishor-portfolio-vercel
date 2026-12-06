# Kishor Sharma — Portfolio Website

Personal engineering portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, ready for zero-config deployment on **Vercel**.

## Features

- **Centralized Profile Data** (`src/data/profile.ts`) populated from Kishor Sharma's LinkedIn profile (`https://www.linkedin.com/in/kishorkumarsharma/`).
- **Dark & Light Theme Toggle** with system-preference fallback and flash-free initialization.
- **Filterable Projects Showcase** (`All`, `Data & Cloud`, `Full-Stack`, `3D & Systems`).
- **Interactive Career & Volunteering Timeline** with expandable details across all 9 roles.
- **Searchable Skills Matrix**, Education, Languages, Causes, and a static-friendly **Email Draft & Copy-to-Clipboard** contact section.
- **SEO & Vercel Ready**: includes `src/app/icon.svg`, `src/app/robots.ts`, `src/app/sitemap.ts`, OpenGraph metadata, and `vercel.json`.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploy to Vercel

### Option 1: Vercel CLI

```bash
npx vercel
```

For production deployment:

```bash
npx vercel --prod
```

### Option 2: Git Integration

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Optionally set `NEXT_PUBLIC_SITE_URL` in Vercel Project Environment Variables (e.g., `https://your-domain.vercel.app`) for canonical OpenGraph, `robots.txt`, and `sitemap.xml` URLs.
4. Click **Deploy** — Next.js is auto-detected.

## Customizing Content

Edit `src/data/profile.ts` to update metrics, roles, projects, skills, or contact links.
