'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

declare global {
  interface Window {
    __revealReady?: boolean;
  }
}

/**
 * Reveals every `[data-reveal]` element once, the first time it scrolls into
 * view. Elements are only hidden while `html[data-motion]` is set (see the
 * inline script in the root layout), so this is pure progressive enhancement.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    window.__revealReady = true;
    if (!document.documentElement.hasAttribute('data-motion')) return;

    const targets = document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-revealed])');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute('data-revealed', '');
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
