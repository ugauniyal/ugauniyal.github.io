import type { Metadata, Viewport } from 'next';
import { Hanken_Grotesk, JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';

import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { RevealObserver } from '@/components/motion/RevealObserver';
import { siteConfig } from '@/data/site';
import { OG_IMAGE } from '@/lib/metadata';
import { themeScript } from '@/lib/theme';

import './globals.css';

const hankenGrotesk = Hanken_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-hanken-grotesk',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

/**
 * Runs before first paint. Opts the page into scroll-reveal motion only when
 * the visitor hasn't asked for reduced motion and IntersectionObserver exists.
 * If the app bundle hasn't started within 3s (e.g. it failed to load), motion
 * is switched off again so no content can stay hidden.
 */
const motionScript = `(function(){try{var d=document.documentElement;if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){d.setAttribute('data-motion','');setTimeout(function(){if(!window.__revealReady)d.removeAttribute('data-motion')},3000)}}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  keywords: [
    'Utkarsh Gauniyal',
    'full-stack engineer',
    'freelance developer',
    'Next.js developer',
    'React Native developer',
    'Core Web Vitals',
    'technical SEO',
    'payments integration',
  ],
  // Fallback social tags only. Each page sets its own canonical URL and full
  // social tags through `pageMetadata()`, so no page inherits the home URL.
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    creator: siteConfig.twitterHandle,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [OG_IMAGE],
  },
};

export const viewport: Viewport = {
  // Browser chrome follows the system setting; matches `--color-bg` in each theme.
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f5f0' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0b0d' },
  ],
  colorScheme: 'dark light',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      // Lets Next.js temporarily disable smooth scrolling during route transitions.
      data-scroll-behavior="smooth"
      className={`${hankenGrotesk.variable} ${jetbrainsMono.variable}`}
      // The pre-paint scripts add `data-theme` and `data-motion` before React hydrates.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      {/* Browser extensions (ColorZilla, Grammarly, …) add attributes to <body> before hydration. */}
      <body suppressHydrationWarning>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
