import type { Metadata } from 'next';

import { siteConfig } from '@/data/site';

/**
 * Social preview card, generated at build time by `src/app/og.png/route.tsx`.
 * It is a route rather than the `opengraph-image.tsx` convention because a
 * static export writes that convention without a file extension, and GitHub
 * Pages would serve it as `application/octet-stream`, which crawlers reject.
 */
export const OG_IMAGE = {
  url: '/og.png',
  width: 1200,
  height: 630,
  type: 'image/png',
  alt: `${siteConfig.name}, full-stack engineer for founders and agencies`,
} as const;

interface PageMetadataOptions {
  /** Page title; the root layout's template adds the site name. Omit for the home page. */
  title?: string;
  description?: string;
  /** Path with a trailing slash (the export uses `trailingSlash: true`), e.g. `/projects/`. */
  path: `/${string}`;
}

/**
 * Canonical URL plus Open Graph and Twitter tags for one page.
 * Next.js replaces (does not merge) a parent's `openGraph`/`twitter` objects,
 * so every page builds the complete set here instead of inheriting parts.
 */
export function pageMetadata({
  title,
  description = siteConfig.description,
  path,
}: PageMetadataOptions): Metadata {
  const socialTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.title;

  return {
    ...(title && { title }),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: siteConfig.name,
      url: path,
      title: socialTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      creator: siteConfig.twitterHandle,
      title: socialTitle,
      description,
      images: [OG_IMAGE],
    },
  };
}
