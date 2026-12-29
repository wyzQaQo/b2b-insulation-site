import type { ReactNode } from 'react';
import type { Locale } from '@/lib/i18n';
import { buildOrganizationJsonLd } from '@/lib/seo';
import Navbar from './Navbar';
import Footer from './Footer';
import QuickRfqPopover from './QuickRfqPopover';
import GlobalEffects from '@/components/home/GlobalEffects';

interface SiteShellProps {
  locale: Locale;
  children: ReactNode;
}

/**
 * 多语言根文档外壳，保证每个语种路由在服务端直出合法 <html lang="...">、JSON-LD、进度条与原生 popover 询盘。
 */
export default function SiteShell({ locale, children }: SiteShellProps) {
  const orgJsonLd = buildOrganizationJsonLd(locale);

  return (
    <html lang={locale}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <div className="scroll-progress" aria-hidden="true" />
        <Navbar locale={locale} />
        <main>{children}</main>
        <Footer locale={locale} />
        <QuickRfqPopover locale={locale} />
        <GlobalEffects />
      </body>
    </html>
  );
}
