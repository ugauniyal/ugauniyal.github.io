import type { MetadataRoute } from 'next';

import { siteConfig, sitePages } from '@/data/site';
import { getProjects } from '@/lib/case-studies';

export const dynamic = 'force-static';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // The site is rebuilt on every deploy, so the build time is the last change.
  const lastModified = new Date();

  const caseStudies = (await getProjects()).map(({ href }) => ({ path: href, priority: 0.7 }));

  return [...sitePages, ...caseStudies].map(({ path, priority }) => ({
    url: new URL(path, siteConfig.url).href,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority,
  }));
}
