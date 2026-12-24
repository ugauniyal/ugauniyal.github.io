export interface SocialLink {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  /** Id of the home-page section this item scrolls to. */
  sectionId: string;
}

/** Cal.com booking configuration. While `null`, every booking action falls back to email. */
export interface CalConfig {
  /** The `<username>/<event-slug>` part of the public booking URL. */
  link: string;
  /** Embed namespace, so several event types can coexist on one page. */
  namespace: string;
}

interface SiteConfig {
  name: string;
  title: string;
  description: string;
  url: string;
  email: string;
  /**
   * Public scheduling link (Cal.com, Calendly, …). While `null`, every
   * "book a call" action opens a pre-filled email instead.
   */
  bookingUrl: string | null;
  /**
   * Cal.com embed details. When set, booking buttons open the calendar in a
   * modal and `/contact` renders it inline; `bookingUrl` stays the no-JS
   * fallback for both.
   */
  cal: CalConfig | null;
  /** One-page PDF summary. Its contact row stays hidden while `null`. */
  onePagerUrl: string | null;
  socials: readonly SocialLink[];
  twitterHandle: string;
}

export const siteConfig: SiteConfig = {
  name: 'Utkarsh Gauniyal',
  title: 'Utkarsh Gauniyal | Full-stack engineer for founders and agencies',
  description:
    'Full-stack engineer working with founders and agencies across the globe. I build web products end-to-end, then make them fast, findable and ready for 100,000 users a day.',
  url: 'https://ugauniyal.github.io',
  email: 'ugauniyal@outlook.com',
  bookingUrl: 'https://cal.com/ugauniyal/intro',
  cal: { link: 'ugauniyal/intro', namespace: 'intro' },
  onePagerUrl: null,
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/utkarsh-gauniyal/' },
    { label: 'GitHub', href: 'https://github.com/ugauniyal' },
    { label: 'Twitter', href: 'https://twitter.com/UtkarshGauniyal' },
  ],
  twitterHandle: '@UtkarshGauniyal',
};

export const navItems: readonly NavItem[] = [
  { label: 'Work', sectionId: 'work' },
  { label: 'Services', sectionId: 'services' },
  { label: 'Experience', sectionId: 'experience' },
];

/** Every indexable page. The sitemap is built from this list. */
export const sitePages: readonly { path: `/${string}`; priority: number }[] = [
  { path: '/', priority: 1 },
  { path: '/projects/', priority: 0.8 },
  { path: '/contact/', priority: 0.9 },
];

export const CONTACT_SECTION_ID = 'contact';

/** The booking page. `trailingSlash: true`, so the slash is part of the path. */
export const CONTACT_PATH = '/contact/' as const;

export const mailtoLink = (subject?: string): string =>
  subject
    ? `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}`
    : `mailto:${siteConfig.email}`;

/**
 * Where "book a call" actions lead when the Cal.com embed cannot run: the
 * public calendar when configured, otherwise a pre-filled email. The embed
 * intercepts the click before this href is ever followed.
 */
export const bookingLink = (): { href: string; external: boolean } =>
  siteConfig.bookingUrl
    ? { href: siteConfig.bookingUrl, external: true }
    : { href: mailtoLink('Project inquiry: 20-minute call'), external: false };
