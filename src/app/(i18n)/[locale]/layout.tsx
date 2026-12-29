import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import '../../globals.css';
import { NON_DEFAULT_LOCALES, isNonDefaultLocale } from '@/lib/i18n';
import SiteShell from '@/components/layout/SiteShell';

export const dynamicParams = false;

export function generateStaticParams() {
  return NON_DEFAULT_LOCALES.map((locale) => ({ locale }));
}

export default async function LocalizedRootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) {
    notFound();
  }
  return <SiteShell locale={locale}>{children}</SiteShell>;
}
