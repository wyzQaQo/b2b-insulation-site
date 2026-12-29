import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { IndustriesView } from '@/components/pages/LocalizedViews';

export const metadata: Metadata = buildPageMetadata('en', 'industries');

export default function IndustriesPage() {
  return <IndustriesView locale="en" />;
}
