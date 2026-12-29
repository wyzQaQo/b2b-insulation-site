import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { AboutView } from '@/components/pages/LocalizedViews';

export const metadata: Metadata = buildPageMetadata('en', 'about');

export default function AboutPage() {
  return <AboutView locale="en" />;
}
