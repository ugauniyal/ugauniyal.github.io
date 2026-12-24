# ugauniyal.github.io

Personal portfolio of **Utkarsh Gauniyal**, a software engineer focused on backend systems, mobile apps, and cloud infrastructure.

Live at **https://ugauniyal.github.io**

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) with **static export** for GitHub Pages
- **TypeScript** (strict)
- **CSS Modules** plus global design tokens (`src/app/globals.css`)
- [`next/font`](https://nextjs.org/docs/app/api-reference/components/font) for self-hosted Google Fonts (Hanken Grotesk, Inter, JetBrains Mono)
- [Lucide](https://lucide.dev) SVG icons
- ESLint (`eslint-config-next`) and Prettier

## Getting started

Requires Node.js **20.9+** (22 LTS recommended, see `.nvmrc`).

```bash
npm install
npm run dev        # http://localhost:3000
```

## Scripts

| Script              | Description                                             |
| ------------------- | ------------------------------------------------------- |
| `npm run dev`       | Start the development server                            |
| `npm run build`     | Build the static site into `out/`                       |
| `npm run preview`   | Serve the built `out/` folder locally                   |
| `npm run lint`      | Lint with ESLint (`lint:fix` to auto-fix)               |
| `npm run typecheck` | Type-check with `tsc`                                   |
| `npm run format`    | Format with Prettier (`format:check` to verify only)    |
| `npm run check`     | Typecheck, lint, format check, and build (what CI runs) |

## Project structure

```
src/
├── app/                   # Routes, layout, metadata (App Router)
│   ├── layout.tsx         # Root layout: fonts, SEO metadata, navbar, footer
│   ├── page.tsx           # Home page
│   ├── projects/          # /projects page
│   ├── not-found.tsx      # 404 page
│   ├── sitemap.ts         # /sitemap.xml
│   ├── robots.ts          # /robots.txt
│   ├── work/[slug]/       # Case-study template, one static page per MDX file
│   ├── og.png/route.tsx   # /og.png social preview card, generated at build time
│   └── icon.svg           # Favicon
├── assets/
│   ├── fonts/             # TTFs used only to render the social card (SIL OFL)
│   └── projects/          # Optimized project screenshots (WebP)
├── content/work/          # Case studies, one MDX file each (frontmatter + write-up)
├── components/
│   ├── case-study/        # MDX element styles and <ClientQuote>
│   ├── layout/            # Navbar (client component) and Footer
│   ├── sections/          # Home page sections
│   └── ui/                # Reusable building blocks (cards, headings, grids)
├── data/                  # All site content, typed (edit these to update the site)
├── hooks/                 # Client-side hooks (scroll-spy)
└── lib/                   # Helpers, incl. pageMetadata() for canonical + social tags
```

### Updating content

All copy lives in `src/data/`:

- `site.ts`: name, email, social links, navigation, and `sitePages` (the sitemap is built from it)
- `testimonials.ts`, `services.ts`, `process.ts`, `experience.ts`, `profile.ts`: testimonials, services, process steps, roles, metrics, and the hero code snippet

### Case studies (MDX)

Each project is one file in `src/content/work/`, and the file name is its URL: `manastha.mdx` becomes `/work/manastha/`. The frontmatter drives the project cards, the case-study header, the results band and the closing call to action; the body is the write-up. Adding a file adds the card, the page and the sitemap entry.

```mdx
---
title: Card title
headline: The case study's h1
sector: Healthcare
summary: Text on the project card.
intro: Lead paragraph, also the meta description.
order: 1 # position in every list
featured: true # optional: the wide card on the home page
company: { name: Manastha, url: https://manastha.ca/ } # optional; never name a service company's client
role: Software engineer # optional, my role on this project
status: Development phase # optional, for work that isn't a measurable live product
stack: [Next.js, Firebase] # optional, shown as tags
image: therapy-platform # optional, a key from `images` in src/lib/case-studies.ts
imageAlt: Screenshot of the Manastha website home page # required with image; say if it's an illustration
icon: HeartPulse # shown when there is no image, a key from `icons`
results: # 1 to 4
  - { value: 83 → 100, label: Google PageSpeed score }
teaser: One line for the "next case study" card
cta: { title: Closing question?, body: One or two sentences. }
---

## The problem
```

- Markdown tables (GFM) render as before/after tables; a `>` blockquote renders as a pull note.
- `<ClientQuote author="Vikrant Yadav" />` embeds a quote from `src/data/testimonials.ts`.
- Frontmatter is validated with zod at build time: a missing field, a typo or an unknown image/icon fails the build with the file and field named.
- To add a screenshot, put a compressed `.webp` (around 1200px wide) in `src/assets/projects/` and register it in `images` in `src/lib/case-studies.ts`.

### Adding a page

1. Export `metadata = pageMetadata({ title, description, path: '/your-page/' })` from the page. That sets its canonical URL plus Open Graph and Twitter tags with the social card.
2. Add `{ path: '/your-page/', priority }` to `sitePages` in `src/data/site.ts` so it appears in `/sitemap.xml`.

## Deployment

Pushing to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which type-checks, lints, checks formatting, builds, and deploys `out/` to GitHub Pages. Pull requests run the same checks without deploying.

> In the repository settings, **Pages → Build and deployment → Source** must be set to **GitHub Actions**.
