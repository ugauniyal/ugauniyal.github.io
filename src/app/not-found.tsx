import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

import styles from './not-found.module.css';

export const metadata: Metadata = {
  title: 'Page not found',
  // Next.js already adds `noindex` to not-found responses.
};

export default function NotFound() {
  return (
    <section className={`container ${styles.wrapper}`} aria-labelledby="not-found-title">
      <h1 id="not-found-title" className={styles.title}>
        This page <span className={styles.accent}>doesn&apos;t exist.</span>
      </h1>
      <p className="lead">The link may be broken, or the page may have been moved.</p>
      <Link href="/" className="btn btn-primary">
        <ArrowLeft size={16} aria-hidden />
        Back to home
      </Link>
    </section>
  );
}
