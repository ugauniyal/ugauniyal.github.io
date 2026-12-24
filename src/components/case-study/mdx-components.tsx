import Link from 'next/link';
import type { MDXRemoteProps } from 'next-mdx-remote/rsc';
import type { ComponentPropsWithoutRef } from 'react';

import { testimonials } from '@/data/testimonials';

import styles from './Prose.module.css';

type MDXComponents = NonNullable<MDXRemoteProps['components']>;

function Anchor({ href = '', children, ...props }: ComponentPropsWithoutRef<'a'>) {
  if (href.startsWith('/') || href.startsWith('#')) {
    return (
      <Link href={href} className={styles.link} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={styles.link} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  );
}

/** A quote from `src/data/testimonials.ts`, so each one is written in one place. */
function ClientQuote({ author }: { author: string }) {
  const testimonial = testimonials.find((item) => item.author === author);
  if (!testimonial) throw new Error(`<ClientQuote author="${author}" />: no testimonial by that author.`);

  return (
    <figure className={styles.quote}>
      <blockquote className={styles.quoteText}>
        <p>{testimonial.quote}</p>
      </blockquote>
      <figcaption className={styles.quoteBy}>
        <span className={styles.quoteAuthor}>{testimonial.author}</span>
        <span className={styles.quoteRole}>{testimonial.role}</span>
      </figcaption>
    </figure>
  );
}

/** Element styles for case-study bodies, plus the custom components MDX files may use. */
export const caseStudyComponents: MDXComponents = {
  h2: (props) => <h2 className={styles.h2} {...props} />,
  h3: (props) => <h3 className={styles.h3} {...props} />,
  p: (props) => <p className={styles.p} {...props} />,
  ul: (props) => <ul className={styles.list} {...props} />,
  ol: (props) => <ol className={styles.list} {...props} />,
  strong: (props) => <strong className={styles.strong} {...props} />,
  a: Anchor,
  // Markdown `>` is used for a single pull note, not for quotations.
  blockquote: (props) => <aside className={styles.note} {...props} />,
  table: (props) => (
    // Focusable so keyboard users can scroll a wide table sideways.
    <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Before and after">
      <table className={styles.table} {...props} />
    </div>
  ),
  ClientQuote,
};
