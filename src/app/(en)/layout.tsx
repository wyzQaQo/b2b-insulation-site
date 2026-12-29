import type { ReactNode } from 'react';
import '../globals.css';
import SiteShell from '@/components/layout/SiteShell';

export default function EnglishRootLayout({ children }: { children: ReactNode }) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
