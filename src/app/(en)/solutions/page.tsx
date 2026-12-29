import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { SolutionsView } from '@/components/pages/LocalizedViews';

export const metadata: Metadata = buildPageMetadata('en', 'solutions');

export default function SolutionsPage() {
  return <SolutionsView locale="en" />;
}
