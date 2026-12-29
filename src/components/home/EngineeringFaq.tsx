import type { Locale } from '@/lib/i18n';
import { getDictionary } from '@/data/content';

interface EngineeringFaqProps {
  locale: Locale;
}

/**
 * 原生 <details>/<summary> 工程选型指南（配合 CSS interpolate-size: allow-keywords 平滑展开）。
 */
export default function EngineeringFaq({ locale }: EngineeringFaqProps) {
  const section = getDictionary(locale).faqSection;

  return (
    <section className="faq-section cv-auto" id="faq">
      <div className="container">
        <div className="section-header-center">
          <span className="label">{section.label}</span>
          <h2>{section.title}</h2>
          <p>{section.body}</p>
        </div>

        <div className="faq-list">
          {section.items.map((item, idx) => (
            <details key={item.question} className="faq-item" open={idx === 0}>
              <summary>{item.question}</summary>
              <div className="faq-answer">{item.answer}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
