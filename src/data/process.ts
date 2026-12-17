export interface ProcessStep {
  title: string;
  description: string;
}

export const processIntro = 'No surprises, no silent weeks. Most projects start at $3,000.';

export const processSteps: readonly ProcessStep[] = [
  {
    title: 'Call',
    description:
      "Twenty minutes. You tell me what you're trying to ship and what's in the way. I tell you honestly whether I'm the right person.",
  },
  {
    title: 'Scoped proposal',
    description:
      "One page within 24 hours: what I'll build, what it costs, how long, and what I need from you. Fixed price where the scope allows.",
  },
  {
    title: 'Weekly demos',
    description:
      'Something working in your hands every week. You redirect early instead of discovering a problem at the end.',
  },
  {
    title: 'Handover',
    description:
      "Documented, deployed, and walked through with whoever maintains it next, including if that's nobody technical.",
  },
];
