import { services } from '@/data/services';
import { revealDelay } from '@/lib/motion';

import styles from './Services.module.css';

export function Services() {
  return (
    <section id="services" className="band" aria-labelledby="services-title">
      <div className={`container section ${styles.layout}`}>
        <div className={styles.intro} data-reveal>
          <h2 id="services-title" className={`heading-section ${styles.title}`}>
            What I take on
          </h2>
          <p className="lead">
            Usually one of three things: build the product, fix the part that is breaking, or make the thing
            you already have faster and easier to find.
          </p>
        </div>

        <ul role="list" className={styles.list}>
          {services.map((service, index) => (
            <li key={service.title} className={styles.item} data-reveal style={revealDelay(index * 0.05)}>
              <h3 className={styles.name}>{service.title}</h3>
              <p className={styles.description}>{service.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
