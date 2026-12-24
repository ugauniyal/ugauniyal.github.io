'use client';

import { useCallback, type MouseEvent, type ReactNode } from 'react';

import { bookingLink, siteConfig } from '@/data/site';

import { calConfig, loadCal } from './cal';

const externalProps = { target: '_blank', rel: 'noopener noreferrer' } as const;

/** Ctrl/cmd/shift-click and middle-click belong to the browser, not to us. */
function isModifiedClick(event: MouseEvent<HTMLAnchorElement>): boolean {
  return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
}

interface BookingButtonProps {
  children: ReactNode;
  /** Utility classes from the caller, e.g. `btn btn-primary`. */
  className?: string;
}

/**
 * A "book a call" action that opens the Cal.com calendar in a modal.
 *
 * The embed is not loaded with the page. It is fetched on first intent —
 * hover, focus or touch — and awaited on click, so a visitor who never
 * intends to book never downloads it. The element stays a real anchor to the
 * public booking page, so it keeps working with JavaScript disabled, on a
 * modified click, and if the embed fails to load at all.
 */
export function BookingButton({ children, className }: BookingButtonProps) {
  const cal = siteConfig.cal;
  const booking = bookingLink();

  const prefetch = useCallback(() => {
    if (cal) void loadCal(cal.namespace).catch(() => {});
  }, [cal]);

  const onClick = useCallback(
    async (event: MouseEvent<HTMLAnchorElement>) => {
      if (!cal || isModifiedClick(event)) return;
      event.preventDefault();

      try {
        const api = await loadCal(cal.namespace);
        api('modal', { calLink: cal.link, config: calConfig() });
      } catch {
        // The embed could not load; fall back to the page it would have shown.
        window.open(booking.href, '_blank', 'noopener,noreferrer');
      }
    },
    [cal, booking.href],
  );

  return (
    <a
      href={booking.href}
      className={className}
      {...(booking.external ? externalProps : {})}
      onPointerEnter={prefetch}
      onTouchStart={prefetch}
      onFocus={prefetch}
      onClick={onClick}
    >
      {children}
    </a>
  );
}
