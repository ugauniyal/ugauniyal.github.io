'use client';

import { useSyncExternalStore } from 'react';

import { getTheme, THEME_CHANGE_EVENT, type Theme } from '@/lib/theme';

function subscribe(onChange: () => void): () => void {
  document.addEventListener(THEME_CHANGE_EVENT, onChange);
  return () => document.removeEventListener(THEME_CHANGE_EVENT, onChange);
}

/**
 * The active theme, or `null` during server rendering and hydration (the
 * server cannot know it). Updates whenever the theme changes.
 */
export function useTheme(): Theme | null {
  return useSyncExternalStore(subscribe, getTheme, () => null);
}
