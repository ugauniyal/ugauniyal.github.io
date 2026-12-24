import type { getCalApi } from '@calcom/embed-react';

import { siteConfig } from '@/data/site';
import { getTheme, type Theme } from '@/lib/theme';

type CalApi = Awaited<ReturnType<typeof getCalApi>>;

export const CAL_LAYOUT = 'month_view' as const;

/** The embed config for the theme the page is showing right now. */
export const calConfig = (theme: Theme | null = getTheme()) =>
  ({ layout: CAL_LAYOUT, theme: theme ?? 'dark' }) as const;

/**
 * Cal.com palettes, mirroring the design tokens in `globals.css` so the
 * calendar reads as part of the page in either theme. The brand yellow fills
 * the selected date and the confirm button in both.
 */
const CAL_UI = {
  hideEventTypeDetails: false,
  layout: CAL_LAYOUT,
  cssVarsPerTheme: {
    light: {
      'cal-brand': '#ffd24a',
      'cal-bg': '#fdfcfa',
      'cal-bg-emphasis': '#ebe8e1',
      'cal-border': '#dbd7cd',
      'cal-text': '#1c1b18',
      'cal-text-emphasis': '#0b0b0d',
      'cal-brand-emphasis': '#e6b62c',
      'cal-brand-text': '#0b0b0d',
    },
    dark: {
      'cal-brand': '#ffd24a',
      'cal-bg': '#121216',
      'cal-bg-emphasis': '#17171b',
      'cal-border': '#2a2a32',
      'cal-text': '#f2f0ea',
      'cal-text-emphasis': '#ffffff',
      'cal-brand-emphasis': '#ffe38a',
      'cal-brand-text': '#0b0b0d',
    },
  },
};

/**
 * Loads `@calcom/embed-react` and configures it, at most once per page.
 *
 * The import is dynamic so the embed stays out of every route's bundle until
 * a visitor shows intent to book. Callers kick this off on hover or focus and
 * await it on click, so by the time the modal is wanted it is usually ready.
 */
let calPromise: Promise<CalApi> | null = null;

export function loadCal(namespace: string): Promise<CalApi> {
  calPromise ??= (async () => {
    const { getCalApi } = await import('@calcom/embed-react');
    const cal = await getCalApi({ namespace });
    cal('ui', { ...CAL_UI, theme: calConfig().theme });
    return cal;
  })();

  return calPromise;
}

/** True once the embed has been requested, so a click need not wait on the network. */
export const calRequested = (): boolean => calPromise !== null;

export const calNamespace = (): string | undefined => siteConfig.cal?.namespace;
