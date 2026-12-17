import { metrics } from '@/data/profile';
import { revealDelay } from '@/lib/motion';

import styles from './Metrics.module.css';

export function Metrics() {
  return (
    <section className={styles.band} aria-label="Results">
      <dl className={`container ${styles.grid}`}>
        {metrics.map((metric, index) => (
          <div key={metric.value} className={styles.metric} data-reveal style={revealDelay(index * 0.11)}>
            <dt className={styles.detail}>
              <span className={styles.detailFull}>{metric.detail}</span>
              <span className={styles.detailShort}>{metric.shortDetail}</span>
            </dt>
            <dd className={styles.value}>{metric.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
