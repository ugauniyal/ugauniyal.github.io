import type { LucideIcon } from 'lucide-react';
import { ChartCandlestick, HeartPulse, Languages, Sprout, Truck } from 'lucide-react';
import type { StaticImageData } from 'next/image';

import fintechImage from '@/assets/projects/fintech-dashboard.webp';
import foodDeliveryImage from '@/assets/projects/food-delivery.webp';
import therapyImage from '@/assets/projects/therapy-platform.webp';

export interface Project {
  /** Stable identifier; also the future case-study URL segment. */
  slug: string;
  title: string;
  /** Industry label shown above the title. */
  sector: string;
  summary: string;
  tags?: readonly string[];
  /** Screenshot. Projects without one show an illustrated panel using `icon`. */
  image?: StaticImageData;
  icon: LucideIcon;
  /** The featured project gets the full-width card at the top of the work section. */
  featured?: boolean;
  /** Set once the case-study page exists; the card then becomes a link. */
  caseStudyHref?: string;
}

export const projects: readonly Project[] = [
  {
    slug: 'manastha',
    title: 'Manastha online therapy platform',
    sector: 'Healthcare',
    summary:
      'Built the Razorpay payment system, a booking engine that cannot double‑book, three role‑based dashboards and a React Native app. Took PageSpeed from 83 to 100 and LCP from 7.4s to 2.3s.',
    tags: ['Next.js', 'Firebase', 'Razorpay', 'React Native', 'Kafka'],
    image: therapyImage,
    icon: HeartPulse,
    featured: true,
  },
  {
    slug: 'field-operations-app',
    title: 'Field operations app',
    sector: 'Climate & field ops',
    summary:
      'Running a deployment used to mean a PhD scientist on the phone or on site. The app walks any fieldworker through it step by step, and tracks every device from purchase to repair. Training dropped from three days to 90 minutes.',
    icon: Sprout,
  },
  {
    slug: 'market-intelligence-terminal',
    title: 'Market intelligence terminal',
    sector: 'Fintech',
    summary:
      'One screen for everything an investor needs on a public company: filings, financials and live prices, instead of five browser tabs. Rebuilding the data pipeline cut the monthly cloud bill by 70%.',
    image: fintechImage,
    icon: ChartCandlestick,
  },
  {
    slug: 'multilingual-factory-comms',
    title: 'Multilingual factory comms',
    sector: 'Manufacturing',
    summary:
      "A GE Appliances plant where workers and managers didn't share a language. Messages arrive in each person's own language, with speech in and out, plus a chatbot that answers policy and benefits questions on the spot.",
    icon: Languages,
  },
  {
    slug: 'order-delivery-lifecycle',
    title: 'Order & delivery lifecycle',
    sector: 'Logistics',
    summary:
      'Order state machine, driver assignment and live tracking for a food delivery platform, built so that two drivers never get sent to one order.',
    image: foodDeliveryImage,
    icon: Truck,
  },
];

export const featuredProject = projects.find((project) => project.featured);
export const otherProjects = projects.filter((project) => !project.featured);
