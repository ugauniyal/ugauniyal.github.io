import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

import { CalEmbed } from '@/components/booking/CalEmbed';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CONTACT_PATH, mailtoLink, siteConfig } from '@/data/site';
import { pageMetadata } from '@/lib/metadata';

import styles from './page.module.css';

const description =
  'Book a 20-minute intro call. Tell me what you are building and what is in the way; if I am not the right fit I will say so and point you somewhere better.';

export const metadata: Metadata = pageMetadata({
  title: 'Book a Call',
  description,
  path: CONTACT_PATH,
});

export default function ContactPage() {
  return (
    <section className={`container ${styles.page}`} aria-labelledby="contact-title">
      <Link href="/" className={`nav-link ${styles.back}`}>
        <ArrowLeft size={16} aria-hidden />
        Back to home
      </Link>

      <SectionHeading as="h1" id="contact-title" title="Book a call" description={description} />

      <div className={styles.calendar}>
        <CalEmbed />
      </div>

      <dl className={styles.details}>
        <div className={styles.row}>
          <dt>Prefer email?</dt>
          <dd>
            <a href={mailtoLink('Project inquiry')}>{siteConfig.email}</a>
          </dd>
        </div>
      </dl>
    </section>
  );
}
