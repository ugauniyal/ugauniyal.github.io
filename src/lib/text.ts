const WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];

/** Spells out small counts ("Five builds"), falling back to digits above ten. */
export const countWord = (count: number): string => WORDS[count] ?? String(count);
