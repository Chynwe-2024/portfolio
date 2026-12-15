# Chinwendu Adiole — Product Design Portfolio

Portfolio website for Chinwendu Adiole, UI/UX designer, built from the “🌐 Portfolio” page of the Figma design file.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · React Router · Motion · Lucide icons

## Features

- Home page from Figma: Hero, About, Selected Work, Process, Services and Contact
- Full case studies for all five projects (Fundex, LearnFlix, Silky, Chopwell, Maison) at `/work/:slug`. A project added to the list without a case study shows a “coming soon” page.
- Sticky navigation with active-section highlighting and an accessible mobile menu
- Smooth scrolling to sections, also across pages
- Scroll-reveal animations that respect `prefers-reduced-motion`
- Page titles and descriptions per page, semantic HTML, skip link, keyboard and screen-reader support

## Getting started

Requires Node.js 20+.

```bash
npm install
npm run dev       # dev server at http://localhost:5173
npm run build     # type-check and build into dist/
npm run preview   # serve the production build locally
npm run lint      # lint with oxlint
```

## Editing content

- **[`src/data/site.ts`](src/data/site.ts):** profile, email and social links, plus all home page copy
- **[`src/data/caseStudies/index.ts`](src/data/caseStudies/index.ts):** the project list behind the home cards (`projects`), and `caseStudies`, the finished case studies keyed by slug
- **[`src/types/caseStudy.ts`](src/types/caseStudy.ts):** the case study data model (hero, snapshot, numbered sections made of blocks)

Each case study has its own file in [`src/data/caseStudies/`](src/data/caseStudies/), for example `fundex.ts`. Sections are lists of blocks (text, cards, gallery, feature, quote, image, button and more) rendered by [`src/components/caseStudy/`](src/components/caseStudy/). Prototype buttons link to the public Figma prototype (`figma.com/proto/...`), so its share setting must allow anyone with the link.

Colours and fonts are Tailwind theme tokens in [`src/styles/index.css`](src/styles/index.css). They match the Figma `pf/*` variables: navy, cobalt, coral, ivory, soft-blue and muted.

### Images

Images live in `public/images/<project>/` as WebP. To convert PNG or JPG exports:

```bash
node scripts/to-webp.mjs <input-dir> public/images/<project> [maxWidth]
```

## Project structure

```
src/
├── assets/icons/ # Arrow and dot icons from Figma
├── components/   # Navbar, Footer, Button, ProjectCard, SectionLabel, Reveal…
├── data/         # site.ts (home copy), caseStudies/ (projects + case studies)
├── hooks/        # usePageMeta, useActiveSection
├── layouts/      # RootLayout (nav, footer, scroll handling)
├── pages/        # Home, CaseStudy, NotFound
├── sections/     # Home sections: Hero, About, Work, Process, Services, Contact
├── styles/       # Global styles and theme tokens
├── types/        # Case study data model
├── App.tsx       # Router
└── main.tsx      # Entry point
```

## Deployment (Vercel)

The site is deployed to the Vercel project `chinwendu-adiole-portfolio` (https://chinwendu-adiole-portfolio.vercel.app) with the Vercel CLI. The project is not connected to GitHub, so pushing does not deploy. To publish, run `vercel deploy --prod` from the project root. To deploy on every push instead, connect the repository in the Vercel project settings under Git.

`vercel.json` configures:

- Build command: `npm run build`
- Output directory: `dist`
- A rewrite of all routes to `index.html` so client-side routes such as `/work/fundex` work on refresh

To deploy a fork: import the repository at [vercel.com/new](https://vercel.com/new). The Vite preset is detected automatically, and no environment variables are required.
