import { ArrowRight } from 'lucide-react';

import { BookingButton } from '@/components/booking/BookingButton';
import { CodeWindow } from '@/components/ui/CodeWindow';
import { riseDelay } from '@/lib/motion';

import styles from './Hero.module.css';

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <h1 id="hero-title" className={`rise rise-solid ${styles.title}`} style={riseDelay(0.05)}>
            I build web products end&#8209;to&#8209;end, then make them{' '}
            <span className={styles.highlight}>fast, findable</span> and ready for 100,000 users a day.
          </h1>

          <p className={`rise rise-solid ${styles.lead}`} style={riseDelay(0.16)}>
            Full&#8209;stack engineer working with founders and agencies across the globe. Web, mobile,
            backend and the infrastructure underneath, shipped by one person instead of a handover chain.
          </p>

          <div className={`rise ${styles.actions}`} style={riseDelay(0.27)}>
            <BookingButton className="btn btn-primary">
              Book a 20&#8209;minute call
              <ArrowRight size={15} aria-hidden />
            </BookingButton>
            <a href="#work" className="btn btn-ghost">
              See the work
            </a>
          </div>
        </div>

        <div className={`rise ${styles.visual}`} style={riseDelay(0.4)}>
          <CodeWindow />
        </div>
      </div>
    </section>
  );
}
