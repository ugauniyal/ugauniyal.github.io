'use client';

import Cal from '@calcom/embed-react';
import { useEffect } from 'react';

import { bookingLink, siteConfig } from '@/data/site';

import { CAL_CONFIG, loadCal } from './cal';
import styles from './CalEmbed.module.css';

/**
 * The calendar rendered inline, as the body of `/contact`.
 *
 * Unlike `BookingButton`, this imports the embed statically and loads it on
 * mount: the calendar is the whole point of this route, so deferring it would
 * only make the page feel slower. Route-level code splitting keeps the embed
 * out of every other page's bundle.
 *
 * Without a configured calendar, or with JavaScript off, visitors still get a
 * working link rather than an empty well.
 */
export function CalEmbed() {
  const cal = siteConfig.cal;

  useEffect(() => {
    if (!cal) return;
    void loadCal(cal.namespace).catch(() => {});
  }, [cal]);

  const booking = bookingLink();

  if (!cal) {
    return (
      <p className={styles.fallback}>
        <a href={booking.href} className="btn btn-primary">
          Email me to arrange a time
        </a>
      </p>
    );
  }

  return (
    <div className={styles.wrap}>
      <Cal namespace={cal.namespace} calLink={cal.link} className={styles.cal} config={CAL_CONFIG} />
      <noscript>
        <p className={styles.fallback}>
          <a href={booking.href} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Open the calendar
          </a>
        </p>
      </noscript>
    </div>
  );
}
