import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

import type { LucideIcon } from 'lucide-react';
import { ChartCandlestick, HeartPulse, Languages, Sprout, Truck } from 'lucide-react';
import type { StaticImageData } from 'next/image';
import { compileMDX } from 'next-mdx-remote/rsc';
import type { ReactElement } from 'react';
import { cache } from 'react';
import remarkGfm from 'remark-gfm';
import { z } from 'zod';

import factoryCommsImage from '@/assets/projects/factory-comms.webp';
import factoryCommsSmall from '@/assets/projects/factory-comms-small.webp';
import fieldOperationsImage from '@/assets/projects/field-operations.webp';
import fieldOperationsSmall from '@/assets/projects/field-operations-small.webp';
import fintechImage from '@/assets/projects/fintech-dashboard.webp';
import fintechSmall from '@/assets/projects/fintech-dashboard-small.webp';
import foodDeliveryImage from '@/assets/projects/food-delivery.webp';
import foodDeliverySmall from '@/assets/projects/food-delivery-small.webp';
import therapyImage from '@/assets/projects/therapy-platform.webp';
import { caseStudyComponents } from '@/components/case-study/mdx-components';

/** One `.mdx` file per case study; the file name is the URL slug. */
const CONTENT_DIR = path.join(process.cwd(), 'src/content/work');

/**
 * Frontmatter refers to screenshots and icons by name; these registries turn
 * the names into real imports (so images keep their blur placeholders).
 *
 * `small` is a 1200px-wide copy for project cards and phones. The static export
 * has no image server to resize on request, so both sizes are committed.
 */
const images = {
  'therapy-platform': { full: therapyImage, small: therapyImage }, // already 1200px wide
  'fintech-dashboard': { full: fintechImage, small: fintechSmall },
  'food-delivery': { full: foodDeliveryImage, small: foodDeliverySmall },
  'field-operations': { full: fieldOperationsImage, small: fieldOperationsSmall },
  'factory-comms': { full: factoryCommsImage, small: factoryCommsSmall },
} satisfies Record<string, { full: StaticImageData; small: StaticImageData }>;

const icons = { HeartPulse, Sprout, ChartCandlestick, Languages, Truck } satisfies Record<string, LucideIcon>;

const keysOf = <T extends object>(record: T) =>
  Object.keys(record) as [keyof T & string, ...(keyof T & string)[]];

const frontmatterSchema = z
  .strictObject({
    /** Card title, also used for "next case study" links. */
    title: z.string(),
    /** The case-study page's `h1`. */
    headline: z.string(),
    sector: z.string(),
    /** Card text on the home and projects pages. */
    summary: z.string(),
    /** Lead paragraph under the headline. */
    intro: z.string(),
    /**
     * Page title in search results and link previews. The site name is appended
     * (19 characters), so 41 keeps the whole title within 60.
     */
    seoTitle: z.string().max(41),
    /** Text under the title in search results and link previews. */
    seoDescription: z.string().max(160),
    /** Publication date, quoted: '2026-12-24'. */
    published: z.iso.date(),
    /** Position in every list, ascending. */
    order: z.int(),
    featured: z.boolean().default(false),
    /**
     * The company I did the work at or for. Service-company clients are never
     * named: for client work, put the employer here and describe the client generically.
     */
    company: z.strictObject({ name: z.string(), url: z.url().optional() }).optional(),
    /** My role on this project, not my current title. */
    role: z.string().optional(),
    /** Delivery state when it isn't a live product I can measure, e.g. "Development phase". */
    status: z.string().optional(),
    stack: z.array(z.string()).default([]),
    image: z.enum(keysOf(images)).optional(),
    /** Required with `image`. Say whether it is a screenshot or an illustration. */
    imageAlt: z.string().optional(),
    icon: z.enum(keysOf(icons)),
    results: z
      .array(z.strictObject({ value: z.string(), label: z.string() }))
      .min(1)
      .max(4),
    /** One line shown on the "next case study" card. */
    teaser: z.string(),
    cta: z.strictObject({ title: z.string(), body: z.string() }),
  })
  .refine((data) => !data.image || data.imageAlt, {
    message: '`imageAlt` is required when `image` is set',
    path: ['imageAlt'],
  });

type Frontmatter = z.infer<typeof frontmatterSchema>;

export interface Project extends Omit<Frontmatter, 'image' | 'icon'> {
  slug: string;
  /** Case-study URL, with the trailing slash the static export uses. */
  href: `/work/${string}/`;
  image?: StaticImageData;
  /** 1200px-wide copy of `image`, for cards and phones. */
  smallImage?: StaticImageData;
  icon: LucideIcon;
}

export interface CaseStudy {
  project: Project;
  content: ReactElement;
}

async function compileCaseStudy(slug: string): Promise<CaseStudy> {
  const file = path.join(CONTENT_DIR, `${slug}.mdx`);
  const source = await readFile(file, 'utf8');

  const { frontmatter, content } = await compileMDX<Record<string, unknown>>({
    source,
    components: caseStudyComponents,
    options: { parseFrontmatter: true, mdxOptions: { remarkPlugins: [remarkGfm] } },
  });

  const parsed = frontmatterSchema.safeParse(frontmatter);
  if (!parsed.success) {
    throw new Error(
      `Invalid frontmatter in ${path.relative(process.cwd(), file)}:\n${z.prettifyError(parsed.error)}`,
    );
  }

  const { image, icon, ...data } = parsed.data;
  return {
    project: {
      ...data,
      slug,
      href: `/work/${slug}/`,
      image: image ? images[image].full : undefined,
      smallImage: image ? images[image].small : undefined,
      icon: icons[icon],
    },
    content,
  };
}

/** Every case study, compiled once per build worker and sorted by `order`. */
const loadAll = cache(async (): Promise<CaseStudy[]> => {
  const files = (await readdir(CONTENT_DIR)).filter((name) => name.endsWith('.mdx'));
  const studies = await Promise.all(files.map((name) => compileCaseStudy(name.slice(0, -'.mdx'.length))));
  return studies.sort((a, b) => a.project.order - b.project.order);
});

export async function getProjects(): Promise<Project[]> {
  return (await loadAll()).map((study) => study.project);
}

export async function getCaseStudy(slug: string): Promise<CaseStudy | undefined> {
  return (await loadAll()).find((study) => study.project.slug === slug);
}

/** The case studies after `slug`, wrapping around to the start. */
export async function getNextProjects(slug: string, count = 2): Promise<Project[]> {
  const projects = await getProjects();
  const index = projects.findIndex((project) => project.slug === slug);
  return Array.from({ length: Math.min(count, projects.length - 1) }, (_, offset) => {
    return projects[(index + offset + 1) % projects.length];
  });
}
