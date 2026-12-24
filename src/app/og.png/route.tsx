import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { ImageResponse } from 'next/og';

import { siteConfig } from '@/data/site';
import { OG_IMAGE } from '@/lib/metadata';

// Rendered once at build time and exported as `out/og.png`.
export const dynamic = 'force-static';

const FONT_DIR = path.join(process.cwd(), 'src/assets/fonts');
const loadFont = (file: string) => readFile(path.join(FONT_DIR, file));

const COLORS = {
  bg: '#0b0b0d',
  heading: '#ffffff',
  text2: '#b7b5ae',
  text4: '#8c8a84',
  line: '#2a2a32',
  accent: '#ffd24a',
};

/** Headline split into words so Satori can wrap it; `true` marks the accent phrase. */
const HEADLINE: readonly (readonly [text: string, accent: boolean])[] = [
  ...'I build web products end‑to‑end, then make them'.split(' ').map((w) => [w, false] as const),
  ['fast, findable', true],
  ...'and ready for 100,000 users a day.'.split(' ').map((w) => [w, false] as const),
];

export async function GET() {
  const [bold, medium, mono] = await Promise.all([
    loadFont('HankenGrotesk-Bold.ttf'),
    loadFont('HankenGrotesk-Medium.ttf'),
    loadFont('JetBrainsMono-Regular.ttf'),
  ]);
  const domain = new URL(siteConfig.url).host;

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '64px 80px 60px',
        backgroundColor: COLORS.bg,
        fontFamily: 'Hanken Grotesk',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', fontSize: 30, fontWeight: 700, color: COLORS.heading }}>
          {siteConfig.name}
        </div>
        <div style={{ display: 'flex', fontSize: 22, fontFamily: 'JetBrains Mono', color: COLORS.text4 }}>
          {domain}
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          columnGap: 18,
          maxWidth: 1000,
          fontSize: 66,
          fontWeight: 700,
          lineHeight: 1.08,
          letterSpacing: -2,
        }}
      >
        {HEADLINE.map(([word, accent], index) => (
          <span key={index} style={{ color: accent ? COLORS.accent : COLORS.heading }}>
            {word}
          </span>
        ))}
      </div>

      <div
        style={{
          display: 'flex',
          paddingTop: 28,
          borderTop: `1px solid ${COLORS.line}`,
          fontSize: 26,
          fontWeight: 500,
          color: COLORS.text2,
        }}
      >
        Full-stack engineer for founders and agencies across the globe
      </div>
    </div>,
    {
      width: OG_IMAGE.width,
      height: OG_IMAGE.height,
      fonts: [
        { name: 'Hanken Grotesk', data: bold, weight: 700 },
        { name: 'Hanken Grotesk', data: medium, weight: 500 },
        { name: 'JetBrains Mono', data: mono, weight: 400 },
      ],
    },
  );
}
