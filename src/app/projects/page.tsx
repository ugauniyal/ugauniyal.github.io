import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

import { ProjectCard } from '@/components/ui/ProjectCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getProjects } from '@/lib/case-studies';
import { pageMetadata } from '@/lib/metadata';

import styles from './page.module.css';

const description =
  'Web, mobile and backend builds across healthcare, climate, fintech, manufacturing and logistics: the problem, the decisions, and what changed after.';

export const metadata: Metadata = pageMetadata({ title: 'All Projects', description, path: '/projects/' });

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <section className={`container ${styles.page}`} aria-labelledby="projects-title">
      <Link href="/" className={`nav-link ${styles.back}`}>
        <ArrowLeft size={16} aria-hidden />
        Back to home
      </Link>

      <SectionHeading as="h1" id="projects-title" title="All projects" description={description} />

      <ul role="list" className={styles.grid}>
        {projects.map((project) => (
          <li key={project.slug} data-reveal>
            <ProjectCard project={project} headingLevel="h2" />
          </li>
        ))}
      </ul>
    </section>
  );
}
