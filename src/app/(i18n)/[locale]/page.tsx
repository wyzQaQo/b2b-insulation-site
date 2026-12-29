import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isNonDefaultLocale } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';
import { HomeView } from '@/components/pages/LocalizedViews';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) return {};
  return buildPageMetadata(locale, 'home');
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) notFound();
  return <HomeView locale={locale} />;
}
