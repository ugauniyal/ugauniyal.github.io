export type Theme = 'light' | 'dark';

/** localStorage key for an explicit choice. No key means "follow the system". */
export const THEME_STORAGE_KEY = 'theme';

/** Fired on `document` after the theme changes, for embeds that theme themselves (Cal.com). */
export const THEME_CHANGE_EVENT = 'themechange';

const LIGHT_QUERY = '(prefers-color-scheme: light)';

/**
 * Runs in <head> before first paint, so a returning visitor never sees a flash
 * of the other theme. It resolves the theme (saved choice, else the system
 * setting) and writes it to `html[data-theme]`. Without JavaScript the
 * attribute is never set and the CSS media query applies the system setting.
 */
export const themeScript = `(function(){try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');if(t!=='light'&&t!=='dark')t=matchMedia('${LIGHT_QUERY}').matches?'light':'dark';document.documentElement.setAttribute('data-theme',t)}catch(e){}})();`;

export function getTheme(): Theme | null {
  if (typeof document === 'undefined') return null;
  const value = document.documentElement.getAttribute('data-theme');
  return value === 'light' || value === 'dark' ? value : null;
}

export function systemTheme(): Theme {
  return window.matchMedia(LIGHT_QUERY).matches ? 'light' : 'dark';
}

export function hasSavedTheme(): boolean {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' || saved === 'dark';
  } catch {
    return false;
  }
}

/** Writes the theme to the page in one step and tells embeds about it. */
function applyTheme(theme: Theme): void {
  const root = document.documentElement;
  root.setAttribute('data-theme-switching', '');
  root.setAttribute('data-theme', theme);
  document.dispatchEvent(new CustomEvent<Theme>(THEME_CHANGE_EVENT, { detail: theme }));
  // Two frames: the first paints the new colours with transitions off.
  requestAnimationFrame(() => requestAnimationFrame(() => root.removeAttribute('data-theme-switching')));
}

/** An explicit choice from the toggle: applied and remembered. */
export function setTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Private mode or storage disabled: the choice still applies to this page.
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && typeof document.startViewTransition === 'function') {
    document.startViewTransition(() => applyTheme(theme));
  } else {
    applyTheme(theme);
  }
}

/**
 * Keeps the page in step with the system setting while the visitor has not
 * picked a theme themselves. Returns the unsubscribe function.
 */
export function followSystemTheme(): () => void {
  const query = window.matchMedia(LIGHT_QUERY);
  const onChange = () => {
    if (!hasSavedTheme()) applyTheme(systemTheme());
  };
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}
