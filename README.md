## Tech Stack

- [Next.js 16](https://nextjs.org) and React 19
- TypeScript
- Tailwind CSS v4
- Deployed on [Vercel](https://vercel.com)

## Features

- Responsive single-page layout with light and dark themes
- Experience timeline, filterable projects and skill breakdowns
- Downloadable resume and a visit counter
- Static prerendering, SEO metadata and a generated social preview image
- Keyboard navigation, skip link and reduced-motion support

## Getting Started

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Create a production build with `npm run build`.

## Project Structure

```
app/          layout, page, global styles and metadata routes
components/   layout, page sections and UI building blocks
data/         portfolio.ts, all site content
lib/          shared helpers
assets/       images
public/       static files, including the resume
```

© 2026 Hazam Liaqat. All rights reserved.
