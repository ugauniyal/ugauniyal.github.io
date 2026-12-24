# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** founders and agencies anywhere in the world deciding whether to hire Utkarsh as a freelance full-stack engineer for a project. They often arrive from a cold email or a LinkedIn message, give the page a minute or two, and want to know: has he shipped this kind of thing, can I trust him with the whole build, and how do I start a conversation.
- **Secondary:** recruiters and hiring managers looking him up for full-time roles. The same evidence (shipped work, roles, results) has to read well for them without the page turning into a CV.

## Product Purpose

A personal portfolio site that turns a curious visitor into a conversation. Success is a booked call (Cal.com) or an email (pre-filled "Project inquiry" subject). The site carries the proof: shipped projects, measurable results, roles and what clients said.

## Positioning

One engineer who owns the whole build: web, mobile, backend and the infrastructure underneath, then makes it fast and findable. Not a handover chain, not an agency bench. Three years of work across product companies and enterprise clients (Darukaa.Earth, Manastha, Tech Mahindra, Urban Company).

## Operating Context

- Visitors evaluate on desktop and phone, often straight from an outreach message.
- Hosted on GitHub Pages as a static export (Next.js App Router, `output: 'export'`); no server, no form backend.
- Booking runs on Cal.com (`siteConfig.cal`, event `ugauniyal/intro`): "Book a call" buttons open the calendar in a modal, `/contact` shows it inline, and each button is still a plain link to the Cal.com page if the embed cannot load. Email (`ugauniyal@outlook.com`) stays offered alongside.
- A one-page PDF (`siteConfig.onePagerUrl`) is planned; while `null`, its row is hidden.

## Capabilities and Constraints

- Single home page (hero, metrics, work, services, process, experience, testimonial, contact footer) plus `/projects`, `/contact` (booking) and a 404.
- Case studies live in `src/content/work/*.mdx` and render at `/work/<slug>/`; every project card links to one.
- No portrait photo yet (`profile.photo` is `null`).
- Must keep working without JavaScript and with reduced motion.
- Light and dark themes: the site follows the visitor's system setting, with a navbar toggle that remembers their choice. Both themes must meet WCAG AA; the brand yellow is a fill behind dark text, never text on light paper.
- **Undecided:** one-pager PDF.

## Brand Commitments

- Name: Utkarsh Gauniyal. Current role: Engineering Lead at Darukaa.Earth. The lead title belongs to Darukaa.Earth only; every other role and freelance project is credited as what it was (e.g. Software Engineer at Manastha and Tech Mahindra).
- Never name clients of service companies (e.g. Tech Mahindra's clients). Name the employer and describe the client generically ("a manufacturing client").
- Works with clients across the globe; do not narrow the market to specific countries or advertise timezone overlap.
- Voice: plain, specific, first person, results over adjectives. No em dashes in copy (they read as machine-written). No availability or "open for work" badges.
- The site must not look like a generic AI-generated template.

## Evidence on Hand

- Case studies (`src/content/work/`): Manastha therapy platform (featured), field operations app, market intelligence terminal, multilingual factory comms, order delivery lifecycle. Screenshots in `src/assets/projects/` for three of them.
- Measured numbers exist for Manastha (PageSpeed 83 to 100, LCP 7.4s to 2.3s, FCP 4.0s to 0.6s), the field operations app (training 3 days to 90 min, repeat reports 2+ min to about 1 sec) and the market intelligence terminal (117,562 companies covered in total, not a daily figure, 70% lower data-query bill). Factory comms (Tech Mahindra) was delivered to the client and usage data stayed with them, so it will never have numbers. The order and delivery app only reached its development phase, so it has no production numbers either. Do not invent any for them.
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
