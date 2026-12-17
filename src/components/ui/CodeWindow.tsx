import { GitBranch } from 'lucide-react';
import type { CSSProperties } from 'react';

import { developerProfile } from '@/data/profile';

import styles from './CodeWindow.module.css';

type TokenKind = 'keyword' | 'type' | 'variable' | 'key' | 'string' | 'number' | 'comment' | 'punctuation';
type Token = readonly [kind: TokenKind | null, text: string];
type Line = readonly Token[];

const INDENT = '  ';

const str = (value: string): Token => ['string', `"${value}"`];
const pun = (text: string): Token => ['punctuation', text];
const space: Token = [null, ' '];

/** `["a", "b"]` as tokens. */
function arrayTokens(items: readonly string[]): Token[] {
  return [
    pun('['),
    ...items.flatMap((item, index) => (index === 0 ? [str(item)] : [pun(', '), str(item)])),
    pun(']'),
  ];
}

/** Turns the profile object into highlighted TypeScript, one array per line. */
function buildLines(): Line[] {
  const { variableName, typeName, fields, stack, ships } = developerProfile;
  const stackEntries = Object.entries(stack);
  const keyWidth = Math.max(...stackEntries.map(([key]) => key.length));

  const fieldLines = Object.entries(fields).map(([key, value]): Line => {
    if (typeof value === 'string') {
      return [[null, INDENT], ['key', key], pun(':'), space, str(value), pun(',')];
    }
    return [
      [null, INDENT],
      ['key', key],
      pun(':'),
      space,
      ['number', String(value.value)],
      pun(','),
      space,
      ['comment', `// ${value.comment}`],
    ];
  });

  return [
    [
      ['keyword', 'import'],
      space,
      ['keyword', 'type'],
      space,
      pun('{ '),
      ['type', typeName],
      pun(' }'),
      space,
      ['keyword', 'from'],
      space,
      str('./types'),
      pun(';'),
    ],
    [],
    [
      ['keyword', 'export'],
      space,
      ['keyword', 'const'],
      space,
      ['variable', variableName],
      pun(':'),
      space,
      ['type', typeName],
      space,
      pun('='),
      space,
      pun('{'),
    ],
    ...fieldLines,
    [[null, INDENT], ['key', 'stack'], pun(':'), space, pun('{')],
    ...stackEntries.map(([key, items]): Line => [
      [null, INDENT.repeat(2)],
      ['key', key],
      pun(':'),
      [null, ' '.repeat(keyWidth - key.length + 1)],
      ...arrayTokens(items),
      pun(','),
    ]),
    [[null, INDENT], pun('},')],
    [[null, INDENT], ['key', 'ships'], pun(':'), space, ...arrayTokens(ships), pun(',')],
    [pun('};')],
  ];
}

const lines = buildLines();
const lastLine = lines.length;
const lastColumn = lines[lastLine - 1].reduce((width, [, text]) => width + text.length, 1);

/**
 * The hero's editor panel: the developer profile written as TypeScript.
 * Lines arrive one after another on load; the caret rests on the last one.
 */
export function CodeWindow() {
  return (
    <div className={styles.window}>
      <div className={styles.tabs} aria-hidden>
        <span className={styles.tab}>
          <span className={styles.fileIcon}>TS</span>
          {developerProfile.fileName}
        </span>
      </div>

      {/* Focusable so keyboard users can scroll it sideways on narrow screens. */}
      <pre
        className={styles.code}
        tabIndex={0}
        role="region"
        aria-label={`${developerProfile.fileName}, my profile written as TypeScript`}
      >
        <code className={styles.lines}>
          {lines.map((tokens, index) => {
            const number = index + 1;
            const isLast = number === lastLine;
            return (
              <span
                key={number}
                className={isLast ? `${styles.row} ${styles.current}` : styles.row}
                style={{ '--line': index } as CSSProperties}
              >
                <span className={styles.gutter} aria-hidden>
                  {number}
                </span>
                <span className={styles.text}>
                  {tokens.map(([kind, text], tokenIndex) =>
                    kind ? (
                      <span key={tokenIndex} className={styles[kind]}>
                        {text}
                      </span>
                    ) : (
                      text
                    ),
                  )}
                  {tokens.length === 0 && ' '}
                  {isLast && <span className={styles.caret} aria-hidden />}
                </span>
              </span>
            );
          })}
        </code>
      </pre>

      <div className={styles.status} aria-hidden>
        <span className={styles.branch}>
          <GitBranch size={12} strokeWidth={2} />
          main
        </span>
        <span className={styles.statusRight}>
          <span>
            Ln {lastLine}, Col {lastColumn}
          </span>
          <span className={styles.statusExtra}>UTF-8</span>
          <span>TypeScript</span>
        </span>
      </div>
    </div>
  );
}
