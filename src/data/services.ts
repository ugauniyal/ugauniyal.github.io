export interface Service {
  title: string;
  description: string;
}

export const services: readonly Service[] = [
  {
    title: 'Build the whole product',
    description:
      'Web app, mobile app, API, database, deployment. One engineer end to end, so nothing falls between people.',
  },
  {
    title: 'Payments & booking',
    description:
      'Checkout, subscriptions, refunds, calendar sync, availability. The parts where a bug costs you money or a double‑booked customer.',
  },
  {
    title: 'Speed & search ranking',
    description:
      'Core Web Vitals, server rendering, technical SEO. If Google is reading an empty page, that is lost revenue with a known fix.',
  },
  {
    title: 'Scaling what exists',
    description:
      'Data pipelines, caching, queues, real‑time connections. Taking a product that works at 100 users to one that works at 100,000.',
  },
  {
    title: 'Agentic AI workflows',
    description:
      'The repetitive research, writing and data‑chasing your team does by hand, turned into workflows that run on their own, with a person checking the output, not producing it.',
  },
  {
    title: 'Agency overflow',
    description:
      'Dropped into an existing codebase on your terms, your stack, your process. No ramp‑up theatre.',
  },
];
