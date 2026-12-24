export interface Role {
  company: string;
  period: string;
  title: string;
  context: string;
  highlights: readonly string[];
  /** Set once the matching case-study page exists. */
  caseStudyHref?: string;
}

export const experience: readonly Role[] = [
  {
    company: 'Darukaa.Earth',
    period: 'Feb 2026 - Present',
    title: 'Engineering Lead',
    context: 'Climate & biodiversity',
    caseStudyHref: '/work/field-operations-app/',
    highlights: [
      'Owned a field‑operations mobile app end to end, through to Play Store release. New staff now take 90 minutes to train instead of three days. Built the device and asset tracking system behind it, and cut repeat report times from over two minutes to about one second.',
      'Also built the AI side: species identification from camera‑trap and underwater images on Google Vertex AI, and agentic workflows that handle marketing research and grant paperwork the team used to do by hand.',
    ],
  },
  {
    company: 'Manastha',
    period: 'May 2025 - Feb 2026',
    title: 'Software Engineer',
    context: 'Online therapy',
    caseStudyHref: '/work/manastha/',
    highlights: [
      'Built the payment system, the booking engine, three role‑based dashboards and the mobile app. Tripled site speed and took the practice from chasing payments by hand to collecting them at the moment of booking.',
    ],
  },
  {
    company: 'Tech Mahindra',
    period: 'Mar 2024 - May 2025',
    title: 'Software Engineer',
    context: 'Manufacturing client',
    caseStudyHref: '/work/multilingual-factory-comms/',
    highlights: [
      'Built a real‑time chat app connecting factory workers and managers across languages: live translation, speech in and out, and messages that keep working when the signal drops. Plus an internal chatbot that answers company‑policy questions instantly.',
    ],
  },
  {
    company: 'Urban Company',
    period: 'Jan 2024 - Mar 2024',
    title: 'Backend Developer',
    context: 'Internship',
    highlights: [
      'Built region‑by‑region performance dashboards with role‑based access, so each team saw its own numbers and only its own numbers.',
    ],
  },
];
