# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** founders and agencies anywhere in the world deciding whether to hire Utkarsh as a freelance full-stack engineer for a project. They often arrive from a cold email or a LinkedIn message, give the page a minute or two, and want to know: has he shipped this kind of thing, can I trust him with the whole build, and how do I start a conversation.
- **Secondary:** recruiters and hiring managers looking him up for full-time roles. The same evidence (shipped work, roles, results) has to read well for them without the page turning into a CV.

## Product Purpose

A personal portfolio site that turns a curious visitor into a conversation. Success is an email (pre-filled "Project inquiry" subject) or a booked call. The site carries the proof: shipped projects, measurable results, roles and what clients said.

## Positioning

One engineer who owns the whole build: web, mobile, backend and the infrastructure underneath, then makes it fast and findable. Not a handover chain, not an agency bench. Five years of work across product companies and enterprise clients (Darukaa.Earth, Manastha, Tech Mahindra for GE Appliances, Urban Company).

## Operating Context

- Visitors evaluate on desktop and phone, often straight from an outreach message.
- Hosted on GitHub Pages as a static export (Next.js App Router, `output: 'export'`); no server, no form backend.
- Contact goes to `ugauniyal@outlook.com`. A scheduling link (`siteConfig.bookingUrl`) and a one-page PDF (`siteConfig.onePagerUrl`) are planned; while `null`, booking falls back to email and the PDF row is hidden.

## Capabilities and Constraints

- Single home page (hero, metrics, work, services, process, experience, testimonial, contact footer) plus `/projects` and a 404.
- Case-study pages do not exist yet; project cards only become links once `caseStudyHref` is set.
- No portrait photo yet (`profile.photo` is `null`).
- Must keep working without JavaScript and with reduced motion.
- **Undecided:** booking tool, one-pager PDF, case-study content.

## Brand Commitments

- Name: Utkarsh Gauniyal. Current role: Engineering Lead at Darukaa.Earth.
- Works with clients across the globe; do not narrow the market to specific countries or advertise timezone overlap.
- Voice: plain, specific, first person, results over adjectives. No em dashes in copy (they read as machine-written). No availability or "open for work" badges.
- The site must not look like a generic AI-generated template.

## Evidence on Hand

- Projects (`src/data/projects.ts`): Manastha therapy platform (featured), field operations app, market intelligence terminal, multilingual factory comms, order delivery lifecycle. Screenshots in `src/assets/` for three of them.
- Metrics (`src/data/profile.ts`): site load 7.4s to 2.3s, 70% lower data-query cloud bill, 90+ Google PageSpeed Insights scores, report load 2 min to 1 sec.
- Testimonials (`src/data/testimonials.ts`): Vikrant Yadav (Manastha), Vikas Verma, Saurabh Sharma.
- Roles (`src/data/experience.ts`).
- Absent, do not fabricate: client logos, pricing, extra testimonials, case-study numbers beyond those above.

## Product Principles

1. Proof before promise: every claim on the page points at shipped work or a measured result.
2. One clear next step: every path ends in contacting Utkarsh.
3. Clients first, employers second: write for the person buying a build, let recruiters read the same evidence.
4. Honest placeholders: missing assets degrade gracefully instead of being faked.

## Accessibility & Inclusion

WCAG 2.2 AA contrast, full keyboard navigation with a skip link, visible focus, reduced-motion support and a no-JS fallback.
