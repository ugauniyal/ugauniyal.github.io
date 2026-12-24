import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { BookingButton } from '@/components/booking/BookingButton';
import { CONTACT_PATH, CONTACT_SECTION_ID, mailtoLink, siteConfig } from '@/data/site';
import { revealDelay } from '@/lib/motion';

import styles from './Footer.module.css';

const externalProps = { target: '_blank', rel: 'noopener noreferrer' } as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id={CONTACT_SECTION_ID} className={styles.footer} aria-labelledby="contact-title">
      <div className="container">
        <div className={styles.columns}>
          <div className={styles.pitch} data-reveal>
            <h2 id="contact-title" className={styles.title}>
              Got something <br className={styles.titleBreak} />
              you need built?
            </h2>
            <p className="lead">
              Twenty minutes, no pitch. If it isn&apos;t a fit I&apos;ll say so and point you somewhere
              better.
            </p>
          </div>

          <div className={styles.actions} data-reveal style={revealDelay(0.1)}>
            <BookingButton className={`btn btn-primary ${styles.booking}`}>
              Pick a time on my calendar
              <ArrowRight size={16} aria-hidden />
            </BookingButton>

            <dl className={styles.details}>
              <div className={styles.row}>
                <dt>Email</dt>
                <dd>
                  <a href={mailtoLink()} className={styles.email}>
                    {siteConfig.email}
                  </a>
                </dd>
              </div>
              <div className={styles.row}>
                <dt>Calendar</dt>
                <dd>
                  <Link href={CONTACT_PATH}>Open the booking page</Link>
                </dd>
              </div>
              {siteConfig.onePagerUrl && (
                <div className={styles.row}>
                  <dt>One-pager</dt>
                  <dd>
                    <a href={siteConfig.onePagerUrl} download>
                      Download PDF
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            &copy; {year} {siteConfig.name}
          </p>
          <ul role="list" className={styles.socials} aria-label="Social profiles">
            {siteConfig.socials.map((social) => (
              <li key={social.label}>
                <a href={social.href} className={styles.social} {...externalProps}>
                  {social.label}
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
