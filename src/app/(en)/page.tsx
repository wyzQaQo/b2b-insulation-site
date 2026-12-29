import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { HomeView } from '@/components/pages/LocalizedViews';

export const metadata: Metadata = buildPageMetadata('en', 'home');

export default function HomePage() {
  return <HomeView locale="en" />;
}
