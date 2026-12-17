import type { MetadataRoute } from 'next';

import { siteConfig, sitePages } from '@/data/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  // The site is rebuilt on every deploy, so the build time is the last change.
  const lastModified = new Date();

  return sitePages.map(({ path, priority }) => ({
    url: new URL(path, siteConfig.url).href,
    lastModified,
    changeFrequency: 'monthly',
    priority,
  }));
}
