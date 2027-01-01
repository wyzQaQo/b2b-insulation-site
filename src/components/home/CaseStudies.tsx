import type { Locale } from '@/lib/i18n';
import LinkedParagraph from '@/components/shared/LinkedParagraph';
import { getDictionary } from '@/data/content';

interface CaseStudiesProps {
  locale: Locale;
}

/**
 * 工程热工参考案例卡片（配真实工业场景图与完整 alt 属性）。
 */
export default function CaseStudies({ locale }: CaseStudiesProps) {
  const section = getDictionary(locale).casesSection;

  return (
    <section className="cases-section cv-auto" id="cases">
      <div className="container">
        <div className="section-header">
          <span className="label">{section.label}</span>
          <h2>{section.title}</h2>
          <LinkedParagraph locale={locale} text={section.body} link={section.link} />
        </div>

        <div className="cases-grid">
          {section.items.map((c) => (
            <article className="case-card" key={c.title}>
              <div className="case-media">
                <img
                  src={c.image}
                  alt={c.imageAlt}
                  width={800}
                  height={450}
                  loading="lazy"
                />
              </div>
              <div className="case-body">
                <div className="case-tag">{c.tag}</div>
                <h3>{c.title}</h3>
                <LinkedParagraph locale={locale} text={c.body} link={c.link} />
                <div className="case-metrics">
                  {c.metrics.map((m) => (
                    <div className="case-metric" key={m.label}>
                      <div className="case-metric-num">{m.value}</div>
                      <div className="case-metric-label">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
