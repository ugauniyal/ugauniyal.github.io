'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { getTheme, setTheme } from '@/lib/theme';

import styles from './ThemeToggle.module.css';

/**
 * Switches between the light and dark themes and remembers the choice.
 *
 * The server cannot know the visitor's theme, so the label settles after
 * hydration; the icon never waits, because CSS picks it from
 * `html[data-theme]`, which the pre-paint script has already set. Without
 * JavaScript the button is hidden (it could do nothing) and the page follows
 * the system setting.
 */
export function ThemeToggle({ className = '' }: { className?: string }) {
  const theme = useTheme();

  const next = theme === 'light' ? 'dark' : 'light';
  const label = theme ? `Switch to ${next} theme` : 'Switch theme';

  return (
    <button
      type="button"
      className={`${styles.toggle} ${className}`}
      aria-label={label}
      title={label}
      onClick={() => setTheme(getTheme() === 'light' ? 'dark' : 'light')}
    >
      {/* Each icon shows the theme the button switches to. */}
      <Moon size={17} aria-hidden className={styles.moon} data-theme-icon />
      <Sun size={17} aria-hidden className={styles.sun} data-theme-icon />
    </button>
  );
}
