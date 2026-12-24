import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import type { Project } from '@/lib/case-studies';

import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  project: Project;
  /** `featured` is the wide, side-by-side card that leads the work section. */
  variant?: 'featured' | 'default';
  headingLevel?: 'h2' | 'h3';
}

function ProjectMedia({ project, featured }: { project: Project; featured: boolean }) {
  const Icon = project.icon;

  if (project.smallImage) {
    return (
      <Image
        src={project.smallImage}
        alt={project.imageAlt ?? ''}
        className={styles.image}
        fill
        sizes={featured ? '(min-width: 900px) 45vw, 100vw' : '(min-width: 760px) 560px, 100vw'}
        placeholder="blur"
      />
    );
  }

  // Illustrated panel for projects without a screenshot yet.
  return (
    <div className={styles.fallback} aria-hidden>
      <Icon className={styles.fallbackIcon} size={44} strokeWidth={1.25} />
    </div>
  );
}

export function ProjectCard({
  project,
  variant = 'default',
  headingLevel: Heading = 'h3',
}: ProjectCardProps) {
  const featured = variant === 'featured';
  const className = [styles.card, featured && styles.featured].filter(Boolean).join(' ');

  const content = (
    <>
      <div className={styles.media}>
        <div className={styles.shot}>
          <ProjectMedia project={project} featured={featured} />
        </div>
      </div>

      <div className={styles.body}>
        <p className={styles.sector}>
          {featured ? (
            <>
              Featured <span aria-hidden>&nbsp;·&nbsp;</span>
              <span className="visually-hidden">, </span>
              {project.sector}
            </>
          ) : (
            project.sector
          )}
        </p>
        <Heading className={styles.title}>{project.title}</Heading>
        <p className={styles.summary}>{project.summary}</p>

        {project.stack.length > 0 && (
          <ul role="list" className={styles.tags} aria-label="Technologies">
            {project.stack.map((tag) => (
              <li key={tag} className="chip">
                {tag}
              </li>
            ))}
          </ul>
        )}

        <span className={styles.more}>
          {featured ? 'Read the case study' : 'Read more'}
          <ArrowRight size={14} className={styles.arrow} aria-hidden />
        </span>
      </div>
    </>
  );

  return (
    <Link href={project.href} className={className}>
      {content}
    </Link>
  );
}
