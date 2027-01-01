import type { ReactNode } from 'react';
import { type Locale } from '@/lib/i18n';
import LinkedParagraph from '@/components/shared/LinkedParagraph';

type Props = {
  locale: Locale;
  label: string;
  title: ReactNode;
  lede?: string;
  ledeLink?: { slug: string; anchor: string };
  id?: string;
};

/**
 * Consistent page banner used by every sub-route.
 * The h1 gets its own wider measure than the lede so headlines do not wrap
 * into awkward four-line stacks.
 */
export default function PageHeader({ label, title, lede, ledeLink, locale, id }: Props) {
  return (
    <section className="page-header" id={id}>
      <div className="container">
        <div className="page-header-inner reveal">
          <span className="label">{label}</span>
          <h1>{title}</h1>
          {lede ? (
            <LinkedParagraph locale={locale} text={lede} link={ledeLink} />
          ) : null}
        </div>
      </div>
    </section>
  );
}
