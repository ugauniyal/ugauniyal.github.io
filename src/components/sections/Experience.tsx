import Link from 'next/link';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { experience } from '@/data/experience';

import styles from './Experience.module.css';

export function Experience() {
  return (
    <section id="experience" className="band" aria-labelledby="experience-title">
      <div className="container section">
        <SectionHeading
          id="experience-title"
          title="Five years, four teams"
          aside="Product companies and enterprise clients, not an agency bench."
        />

        <ol role="list" className={styles.list}>
          {experience.map((role) => (
            <li key={role.company} className={styles.role} data-reveal>
              <div className={styles.meta}>
                <p className={styles.period}>{role.period}</p>
                <h3 className={styles.company}>{role.company}</h3>
                <p className={styles.position}>
                  {role.title} <span aria-hidden>&nbsp;·&nbsp;</span>
                  <span className="visually-hidden">, </span>
                  {role.context}
                </p>
              </div>
              <div className={styles.details}>
                {role.highlights.map((highlight) => (
                  <p key={highlight}>{highlight}</p>
                ))}
                {role.caseStudyHref && (
                  <Link href={role.caseStudyHref} className="link-arrow">
                    Read the full case study <span aria-hidden>→</span>
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
