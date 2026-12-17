import type { ReactNode } from 'react';

import styles from './SectionHeading.module.css';

interface SectionHeadingProps {
  title: ReactNode;
  /** Id for the heading so the section can reference it via aria-labelledby. */
  id: string;
  /** Short note aligned to the end of the heading row on wide screens. */
  aside?: ReactNode;
  /** Paragraph directly under the title. */
  description?: ReactNode;
  /** Render as the page's `h1` instead of a section `h2`. */
  as?: 'h1' | 'h2';
}

export function SectionHeading({ title, id, aside, description, as: Heading = 'h2' }: SectionHeadingProps) {
  return (
    <div className={styles.wrapper} data-reveal>
      <div className={styles.main}>
        <Heading id={id} className={'heading-section'}>
          {title}
        </Heading>
        {description && <p className={`lead ${styles.description}`}>{description}</p>}
      </div>
      {aside && <p className={styles.aside}>{aside}</p>}
    </div>
  );
}
