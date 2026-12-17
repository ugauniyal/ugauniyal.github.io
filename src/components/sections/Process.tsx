import { SectionHeading } from '@/components/ui/SectionHeading';
import { processIntro, processSteps } from '@/data/process';
import { revealDelay } from '@/lib/motion';

import styles from './Process.module.css';

export function Process() {
  return (
    <section id="process" className="section" aria-labelledby="process-title">
      <div className="container">
        <SectionHeading id="process-title" title="How working together goes" description={processIntro} />

        <ol role="list" className={styles.steps}>
          {processSteps.map((step, index) => (
            <li key={step.title} className={styles.step} data-reveal style={revealDelay(index * 0.11)}>
              <span className={styles.number} aria-hidden>
                {index + 1}
              </span>
              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.description}>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
