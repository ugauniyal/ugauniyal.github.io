import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { BookingButton } from '@/components/booking/BookingButton';
import { JsonLd } from '@/components/seo/JsonLd';
import { getCaseStudy, getNextProjects, getProjects } from '@/lib/case-studies';
import { pageMetadata } from '@/lib/metadata';
import { riseDelay } from '@/lib/motion';
import { breadcrumbJsonLd, caseStudyJsonLd } from '@/lib/structured-data';

import styles from './page.module.css';

// Only the slugs that have an MDX file exist; anything else is a 404.
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getProjects()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<'/work/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const study = await getCaseStudy(slug);
  if (!study) return {};

  const { project } = study;
  return pageMetadata({ title: project.seoTitle, description: project.seoDescription, path: project.href });
}

const externalProps = { target: '_blank', rel: 'noopener noreferrer' } as const;

export default async function CaseStudyPage({ params }: PageProps<'/work/[slug]'>) {
  const { slug } = await params;
  const study = await getCaseStudy(slug);
  if (!study) notFound();

  const { project, content } = study;
  const nextProjects = await getNextProjects(slug);

  const facts = [
    project.company && {
      label: 'Company',
      value: project.company.url ? (
        <a href={project.company.url} className={styles.companyLink} {...externalProps}>
          {project.company.name}
          <ArrowUpRight size={14} aria-hidden />
          <span className="visually-hidden"> (opens in a new tab)</span>
        </a>
      ) : (
        project.company.name
      ),
    },
    project.role && { label: 'Role', value: project.role },
    { label: 'Sector', value: project.sector },
    project.status && { label: 'Status', value: project.status },
    project.stack.length > 0 && { label: 'Stack', value: project.stack.join(', ') },
  ].filter((fact) => !!fact);

  return (
    <article aria-labelledby="case-study-title">
      <JsonLd data={caseStudyJsonLd(project)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Work', path: '/projects/' },
          { name: project.title, path: project.href },
        ])}
      />

      <header className={`container ${styles.header}`}>
        <Link href="/projects/" className={`nav-link ${styles.back}`}>
          <ArrowLeft size={16} aria-hidden />
          All work
        </Link>

        <h1 id="case-study-title" className={`rise rise-solid ${styles.title}`} style={riseDelay(0.05)}>
          {project.headline}
        </h1>
        <p className={`rise rise-solid ${styles.intro}`} style={riseDelay(0.15)}>
          {project.intro}
        </p>

        <dl className={`rise ${styles.facts}`} style={riseDelay(0.25)}>
          {facts.map((fact) => (
            <div key={fact.label} className={styles.fact}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      {project.image && (
        <div className={`container ${styles.hero}`}>
          <div className={`rise rise-solid ${styles.shot}`} style={riseDelay(0.35)}>
            <picture>
              <source media="(max-width: 640px)" srcSet={project.smallImage?.src} />
              <Image
                src={project.image}
                alt={project.imageAlt ?? ''}
                className={styles.shotImage}
                fill
                sizes="(min-width: 1180px) 1116px, 100vw"
                placeholder="blur"
                // Not `preload`: that would fetch the full-size file on phones too.
                loading="eager"
                fetchPriority="high"
              />
            </picture>
          </div>
        </div>
      )}

      <section className="band" aria-labelledby="results-title">
        <div className={`container ${styles.results}`}>
          <h2 id="results-title" className="visually-hidden">
            Results
          </h2>
          <dl className={styles.resultsGrid}>
            {project.results.map((result) => (
              <div key={result.label} className={styles.result} data-reveal>
                <dt className={styles.resultLabel}>{result.label}</dt>
                <dd className={styles.resultValue}>{result.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className={`container ${styles.body}`}>{content}</div>

      <section className="band" aria-labelledby="case-study-cta">
        <div className={`container ${styles.closing}`}>
          <div className={styles.cta} data-reveal>
            <div className={styles.ctaCopy}>
              <h2 id="case-study-cta" className={styles.ctaTitle}>
                {project.cta.title}
              </h2>
              <p className="lead">{project.cta.body}</p>
            </div>
            <BookingButton className={`btn btn-primary ${styles.ctaButton}`}>
              Book a call
              <ArrowRight size={16} aria-hidden />
            </BookingButton>
          </div>

          {nextProjects.length > 0 && (
            <nav aria-label="More case studies">
              <ul role="list" className={styles.next}>
                {nextProjects.map((next) => (
                  <li key={next.slug} data-reveal>
                    <Link href={next.href} className={styles.nextCard}>
                      <span className={styles.nextLabel}>Next case study</span>
                      <span className={styles.nextTitle}>{next.title}</span>
                      <span className={styles.nextTeaser}>{next.teaser}</span>
                      <ArrowRight size={18} className={styles.nextArrow} aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </section>
    </article>
  );
}
