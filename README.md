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
│   ├── seo/               # <JsonLd>, structured data for search engines
│   └── ui/                # Reusable building blocks (cards, headings, grids)
├── data/                  # All site content, typed (edit these to update the site)
├── hooks/                 # Client-side hooks (scroll-spy, theme)
└── lib/                   # Helpers, incl. pageMetadata(), JSON-LD and the theme script
```

### Updating content

All copy lives in `src/data/`:

- `site.ts`: name, email, social links, navigation, and `sitePages` (the sitemap is built from it)
- `testimonials.ts`, `services.ts`, `process.ts`, `experience.ts`, `profile.ts`: testimonials, services, process steps, roles, metrics, and the hero code snippet

### Light and dark themes

Every colour is a token in `src/app/globals.css`, written as `light-dark(light, dark)`. The page follows the visitor's system setting until they use the sun/moon toggle in the navbar; that choice is saved in `localStorage` and applied by a small script in `<head>` before first paint, so there is no flash of the other theme. Without JavaScript the system setting still applies and the toggle is hidden.

- Add new colours as tokens with both values, never as a raw hex in a component.
- `--color-accent` is the accent for text, links and thin rules (amber on light, yellow on dark). `--color-accent-fill` is the brand yellow behind dark text (buttons, selection).
- The Cal.com calendar takes its palette from `src/components/booking/cal.ts`. Cal.com reads the theme only when it loads, so the inline calendar on `/contact` reloads when the theme flips.

### Case studies (MDX)

Each project is one file in `src/content/work/`, and the file name is its URL: `manastha.mdx` becomes `/work/manastha/`. The frontmatter drives the project cards, the case-study header, the results band and the closing call to action; the body is the write-up. Adding a file adds the card, the page and the sitemap entry.

```mdx
---
title: Card title
headline: The case study's h1
sector: Healthcare
summary: Text on the project card.
intro: Lead paragraph under the headline.
seoTitle: Search result title # up to 41 characters; the site name is added after it
seoDescription: Search result text # up to 160 characters
published: '2026-12-24' # quoted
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
- To add a screenshot, put two compressed 16:9 `.webp` files in `src/assets/projects/`, `name.webp` (2400px wide) and `name-small.webp` (1200px wide, for cards and phones), and register both in `images` in `src/lib/case-studies.ts`.

### Structured data (JSON-LD)

`src/lib/structured-data.ts` describes the site to search engines: a `Person` on the home page, and an `Article` plus a `BreadcrumbList` on every case study. It is built from `src/data/` and the case-study frontmatter, so there is nothing separate to maintain. `jobTitle` and `worksFor` come from the first entry in `experience.ts`.

### Adding a page

1. Export `metadata = pageMetadata({ title, description, path: '/your-page/' })` from the page. That sets its canonical URL plus Open Graph and Twitter tags with the social card.
2. Add `{ path: '/your-page/', priority }` to `sitePages` in `src/data/site.ts` so it appears in `/sitemap.xml`.

## Deployment

Pushing to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which type-checks, lints, checks formatting, builds, and deploys `out/` to GitHub Pages. Pull requests run the same checks without deploying.

> In the repository settings, **Pages → Build and deployment → Source** must be set to **GitHub Actions**.
