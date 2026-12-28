# Hazam Liaqat's Portfolio

Personal portfolio of **Hazam Liaqat**, AI Engineer: LLM agents, computer vision, speech AI and machine learning that ships.

Built with **Next.js 16**, **React 19**, **TypeScript** and **Tailwind CSS v4**, and deployed on **Vercel**.

## Features

- Hero with rotating titles, quick stats and a portrait
- About, experience timeline, filterable projects, skills, achievements and contact sections
- Light and dark themes that remember the visitor's choice
- Fully static: every page is prerendered at build time
- Responsive from phones to wide screens, keyboard accessible, and respects reduced-motion settings
- SEO metadata, a generated social preview image, sitemap and robots.txt

## Editing the content

All of the site's text lives in one file: [`portfolio-starter/data/portfolio.ts`](portfolio-starter/data/portfolio.ts).
Change it and the whole site updates. No component changes needed.

| To change | Edit |
| --- | --- |
| Name, titles, headline, links | `profile` |
| About paragraphs and focus areas | `about`, `focusAreas` |
| Jobs and internships | `experience` |
| Projects (grouped and filterable) | `projects`, `projectGroups` |
| Skills and the usage bars | `skillCategories`, `usageBars` |
| Achievements | `achievements` |
| Education (hidden while empty) | `education` |

Optional extras:

- **Email:** set `profile.email` to show it in the Connect card and Contact section.
- **CV download:** put `resume.pdf` in `portfolio-starter/public/` and set `profile.resumeUrl` to `"/resume.pdf"` to add a "Download CV" button.
- **Photo:** replace `portfolio-starter/assets/headshot.jpg`.

## Running locally

```bash
cd portfolio-starter
npm install
npm run dev
```

Then open http://localhost:3000.

Other commands: `npm run build` (production build), `npm start` (serve the build) and `npm run typecheck`.

## Project structure

```
portfolio-starter/
  app/            layout, page, global styles, social image, icon, sitemap, robots
  components/
    layout/       navbar and footer
    sections/     one component per page section
    ui/           icons, theme toggle, typewriter, reveal-on-scroll
  data/           portfolio.ts, all site content
  lib/            site URL, navigation and date helpers
  assets/         headshot
```

## Deployment

The site deploys on Vercel from the `main` branch. The Vercel project uses:

- **Root directory:** `portfolio-starter`
- **Framework preset:** Next.js

Every push to `main` triggers a new production deployment.
