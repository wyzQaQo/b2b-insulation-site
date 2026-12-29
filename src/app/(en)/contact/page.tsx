import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { ContactView } from '@/components/pages/LocalizedViews';

export const metadata: Metadata = buildPageMetadata('en', 'contact');

export default function ContactPage() {
  return <ContactView locale="en" />;
}
