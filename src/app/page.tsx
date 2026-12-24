import type { Metadata } from 'next';

import { Experience } from '@/components/sections/Experience';
import { Hero } from '@/components/sections/Hero';
import { Metrics } from '@/components/sections/Metrics';
import { Process } from '@/components/sections/Process';
import { Services } from '@/components/sections/Services';
import { Testimonial } from '@/components/sections/Testimonial';
import { Work } from '@/components/sections/Work';
import { JsonLd } from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/metadata';
import { personJsonLd } from '@/lib/structured-data';

export const metadata: Metadata = pageMetadata({ path: '/' });

export default function HomePage() {
  return (
    <>
      <JsonLd data={personJsonLd()} />
      <Hero />
      <Metrics />
      <Work />
      <Services />
      <Process />
      <Experience />
      <Testimonial />
    </>
  );
}
