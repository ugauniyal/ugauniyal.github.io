export interface Metric {
  value: string;
  /** Full explanation, shown on wider screens. */
  detail: string;
  /** Condensed explanation for the two-column mobile grid. */
  shortDetail: string;
}

export const metrics: readonly Metric[] = [
  {
    value: '3× faster',
    detail: 'Site load, 7.4s to 2.3s, so fewer visitors leave before the page appears',
    shortDetail: 'Site load, 7.4s to 2.3s',
  },
  {
    value: '70% lower',
    detail: 'Monthly cloud bill for data queries, after rebuilding the pipeline',
    shortDetail: 'Monthly cloud bill for data queries',
  },
  {
    value: '90+',
    detail: 'Google PageSpeed Insights scores for performance and SEO on the sites I ship',
    shortDetail: 'PageSpeed score, performance and SEO',
  },
  {
    value: '2 min → 1 sec',
    detail: 'Report load time, so the team stopped waiting on the software',
    shortDetail: 'Report load time',
  },
];

/**
 * The hero's editor panel renders this object as TypeScript source.
 * Keep lines short: the panel is ~46 characters wide before it scrolls.
 */
export const developerProfile = {
  fileName: 'utkarsh.ts',
  variableName: 'utkarsh',
  typeName: 'Engineer',
  fields: {
    role: 'Engineering Lead',
    company: 'Darukaa.Earth',
    experience: { value: 5, comment: 'years' },
    clients: 'across the globe',
  },
  stack: {
    web: ['Next.js', 'React Native'],
    backend: ['Node.js', 'Spring', 'FastAPI'],
    data: ['Postgres', 'Mongo', 'Redis'],
    cloud: ['AWS', 'GCP', 'Kubernetes'],
  },
  ships: ['fast', 'findable', 'scalable'],
} as const;
