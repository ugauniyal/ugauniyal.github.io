import type { CSSProperties } from 'react';

type MotionVars = CSSProperties & Record<'--reveal-delay' | '--rise-delay', string>;

/** Stagger delay for a `[data-reveal]` element (scroll-triggered rise). */
export const revealDelay = (seconds: number): CSSProperties =>
  ({ '--reveal-delay': `${seconds}s` }) as MotionVars;

/** Stagger delay for a `.rise` element (on-load entrance). */
export const riseDelay = (seconds: number): CSSProperties =>
  ({ '--rise-delay': `${seconds}s` }) as MotionVars;
