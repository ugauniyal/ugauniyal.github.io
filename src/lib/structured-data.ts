import { experience } from '@/data/experience';
import { developerProfile } from '@/data/profile';
import { siteConfig } from '@/data/site';
import type { Project } from '@/lib/case-studies';

/**
 * schema.org descriptions of the site for search engines, rendered as JSON-LD
 * by `<JsonLd>`. Everything is derived from the content in `src/data/` and the
 * case-study frontmatter, so it cannot drift from what the pages say.
 */
export type JsonLdObject = { '@type': string } & Record<string, unknown>;

const absoluteUrl = (path: string): string => new URL(path, siteConfig.url).href;

const PERSON_ID = absoluteUrl('/#person');

/** Who the site is about. Ties it to the profiles in `siteConfig.socials`. */
export function personJsonLd(): JsonLdObject {
  const [currentRole] = experience;

  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: siteConfig.name,
    url: absoluteUrl('/'),
    description: siteConfig.description,
    jobTitle: currentRole.title,
    worksFor: { '@type': 'Organization', name: currentRole.company },
    knowsAbout: Object.values(developerProfile.stack).flat(),
    sameAs: siteConfig.socials.map((social) => social.href),
  };
}

export function caseStudyJsonLd(project: Project): JsonLdObject {
  return {
    '@type': 'Article',
    headline: project.headline,
    description: project.seoDescription,
    url: absoluteUrl(project.href),
    mainEntityOfPage: absoluteUrl(project.href),
    datePublished: project.published,
    ...(project.image && { image: [absoluteUrl(project.image.src)] }),
    author: { '@type': 'Person', '@id': PERSON_ID, name: siteConfig.name, url: absoluteUrl('/') },
  };
}

/** The trail from the top of the site down to the current page, in order. */
export function breadcrumbJsonLd(trail: readonly { name: string; path: string }[]): JsonLdObject {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(({ name, path }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: absoluteUrl(path),
    })),
  };
}
