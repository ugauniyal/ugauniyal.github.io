'use client';

import Cal from '@calcom/embed-react';
import { useEffect, useState } from 'react';

import { bookingLink, type CalConfig, siteConfig } from '@/data/site';
import { useTheme } from '@/hooks/useTheme';
import type { Theme } from '@/lib/theme';

import { calConfig, loadCal } from './cal';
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
  const theme = useTheme();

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
      {/* Mounted once the theme is known, so the calendar loads in the right theme the first
          time; `key` reloads it when the visitor flips the theme. */}
      {theme && <InlineCal key={theme} cal={cal} theme={theme} />}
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

/**
 * Cal.com reads the theme once, when the calendar loads, and ignores later
 * `ui` theme changes, so a theme flip remounts this component (see its `key`)
 * and the calendar reloads in the new theme. The config is fixed per mount so
 * no other re-render can reload it.
 */
function InlineCal({ cal, theme }: { cal: CalConfig; theme: Theme }) {
  const [config] = useState(() => calConfig(theme));
  return <Cal namespace={cal.namespace} calLink={cal.link} className={styles.cal} config={config} />;
}
