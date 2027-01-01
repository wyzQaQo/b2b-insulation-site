import Link from 'next/link';
import LinkedParagraph from '@/components/shared/LinkedParagraph';
import { localeHref, type Locale } from '@/lib/i18n';
import { getDictionary } from '@/data/content';

interface PainPointsProps {
  locale: Locale;
}

/**
 * 三大核心工程选型入口（首位突出疏水气凝胶深冷与数据中心防凝露蓝海品类）。
 */
export default function PainPoints({ locale }: PainPointsProps) {
  const section = getDictionary(locale).painSection;

  return (
    <section className="pain-section cv-auto">
      <div className="container">
        <div className="section-header">
          <span className="label">{section.label}</span>
          <h2>{section.title}</h2>
          <LinkedParagraph locale={locale} text={section.body} link={section.link} />
        </div>

        <div className="pain-grid">
          {section.items.map((p) => (
            <div className="pain-card" key={p.title} data-spotlight>
              <div className={`pain-icon ${p.iconClass}`} aria-hidden="true">
                {p.icon}
              </div>
              <span
                className={`label ${p.labelClass}`}
                style={{ marginBottom: '0.65rem', display: 'block' }}
              >
                {p.label}
              </span>
              <h3>{p.title}</h3>
              <LinkedParagraph locale={locale} text={p.body} link={p.link} />
              <Link href={localeHref(locale, p.href)} className="pain-arrow" style={{ color: p.linkColor }}>
                {p.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
