export interface SocialLink {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  /** Id of the home-page section this item scrolls to. */
  sectionId: string;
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
  bookingUrl: null,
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
];

export const CONTACT_SECTION_ID = 'contact';

export const mailtoLink = (subject?: string): string =>
  subject
    ? `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}`
    : `mailto:${siteConfig.email}`;

/** Where "book a call" actions lead: the calendar when configured, otherwise email. */
export const bookingLink = (): { href: string; external: boolean } =>
  siteConfig.bookingUrl
    ? { href: siteConfig.bookingUrl, external: true }
    : { href: mailtoLink('Project inquiry: 20-minute call'), external: false };
