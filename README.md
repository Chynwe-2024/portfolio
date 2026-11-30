# Chinwendu Adiole — Product Design Portfolio

A fast, responsive, accessible portfolio website showcasing Chinwendu Adiole's product design work, including the **LearnFlix** case study.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · React Router · Motion · React Hook Form · Lucide icons

## Features

- Home page with Hero, Featured Work, About, Skills & Tools and Contact sections
- Case study pages at `/work/:slug`, generated from data
- Sticky navigation with active-section highlighting and an accessible mobile menu
- Smooth scrolling to sections, also across pages (e.g. *Back to work*)
- Contact form with validation (React Hook Form) that opens the visitor's email app, plus a copy-email button
- Scroll-reveal animations that respect `prefers-reduced-motion`
- SEO titles/descriptions per page, semantic HTML, skip link, keyboard and screen-reader support
- Custom 404 page and SPA rewrites for Vercel

## Getting started

Requires Node.js 20+.

```bash
npm install
npm run dev       # start the dev server at http://localhost:5173
npm run build     # type-check and build for production into dist/
npm run preview   # serve the production build locally
npm run lint      # lint with oxlint
```

## Editing content

All copy lives in **[`src/data/content.ts`](src/data/content.ts)**:

- `profile`: name, role, email, intro, about text
- `socials`: paste LinkedIn / Behance / Dribbble URLs; empty links are hidden automatically
- `skillGroups` and `tools`
- `projects`: each project automatically gets a card on the home page and a case study page

### Adding project images

Put exported images in `public/images/` (WebP recommended, about 1600×1000) and set them on the project:

```ts
cover: '/images/learnflix-cover.webp',
coverAlt: 'LearnFlix home screen showing featured course and category rows',
```

Without a `cover`, the site shows an illustrated, code-drawn preview of the interface.

## Project structure

```
src/
├── components/   # Reusable UI: Navbar, Footer, Button, ProjectCard, ProjectMedia, Reveal…
├── data/         # Site content (content.ts)
├── hooks/        # usePageMeta, useActiveSection
├── layouts/      # RootLayout (nav, footer, scroll handling)
├── pages/        # Home, CaseStudy, NotFound
├── sections/     # Home page sections: Hero, Work, About, Skills, Contact
├── styles/       # Global styles and Tailwind theme tokens
├── types/        # Shared TypeScript types
├── App.tsx       # Router
└── main.tsx      # Entry point
```

## Deployment (Vercel)

The site is deployed on Vercel and connected to this GitHub repository. Every push to `main` triggers a production deployment automatically, and other branches get preview deployments.

`vercel.json` configures:

- Build command: `npm run build`
- Output directory: `dist`
- A rewrite of all routes to `index.html` so client-side routes such as `/work/learnflix` work on refresh

To deploy a fork: import the repository at [vercel.com/new](https://vercel.com/new). The Vite preset is detected automatically, and no environment variables are required.
