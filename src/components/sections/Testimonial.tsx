import { featuredTestimonial } from '@/data/testimonials';

import styles from './Testimonial.module.css';

export function Testimonial() {
  if (!featuredTestimonial) return null;
  const { quote, author, role, href } = featuredTestimonial;

  return (
    <section className={styles.section} aria-label="Client testimonial">
      <figure className={`container ${styles.figure}`} data-reveal>
        <svg className={styles.mark} width="36" height="36" viewBox="0 0 24 24" aria-hidden>
          <path
            d="M9.5 6C6.5 7.5 5 10 5 13v5h6v-6H8c0-2 .8-3.5 2.5-4.5L9.5 6zm9 0C15.5 7.5 14 10 14 13v5h6v-6h-3c0-2 .8-3.5 2.5-4.5L18.5 6z"
            fill="currentColor"
          />
        </svg>
        <blockquote className={styles.quote}>
          <p>{quote}</p>
        </blockquote>
        <figcaption className={styles.caption}>
          <span className={styles.author}>{author}</span>
          {href ? (
            <a href={href} className={styles.role} target="_blank" rel="noopener noreferrer">
              {role} <span aria-hidden>↗</span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          ) : (
            <span className={styles.role}>{role}</span>
          )}
        </figcaption>
      </figure>
    </section>
  );
}
