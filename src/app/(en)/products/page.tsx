import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { ProductsView } from '@/components/pages/LocalizedViews';

export const metadata: Metadata = buildPageMetadata('en', 'products');

export default function ProductsPage() {
  return <ProductsView locale="en" />;
}
