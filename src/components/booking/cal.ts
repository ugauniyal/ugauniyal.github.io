import type { getCalApi } from '@calcom/embed-react';

import { siteConfig } from '@/data/site';

type CalApi = Awaited<ReturnType<typeof getCalApi>>;

/**
 * Shared Cal.com appearance. The brand colour and surfaces mirror the design
 * tokens in `globals.css`, so the calendar does not arrive as a white box in
 * the middle of a dark page.
 */
export const CAL_LAYOUT = 'month_view' as const;

export const CAL_CONFIG = { layout: CAL_LAYOUT, theme: 'dark' } as const;

const CAL_COLORS = {
  'cal-brand': '#ffd24a',
  'cal-bg': '#121216',
  'cal-bg-emphasis': '#17171b',
  'cal-border': '#2a2a32',
  'cal-text': '#f2f0ea',
  'cal-text-emphasis': '#ffffff',
  'cal-brand-emphasis': '#ffe38a',
  'cal-brand-text': '#0b0b0d',
};

/**
 * Cal.com requires a palette for both themes. The site is dark-only and the
 * embed is pinned to `dark`, so `light` reuses the same colours in case a
 * visitor's system preference ever leaks through.
 */
const CAL_UI = {
  theme: 'dark',
  hideEventTypeDetails: false,
  layout: CAL_LAYOUT,
  cssVarsPerTheme: { light: CAL_COLORS, dark: CAL_COLORS },
} as const;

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
    cal('ui', CAL_UI);
    return cal;
  })();

  return calPromise;
}

/** True once the embed has been requested, so a click need not wait on the network. */
export const calRequested = (): boolean => calPromise !== null;

export const calNamespace = (): string | undefined => siteConfig.cal?.namespace;
