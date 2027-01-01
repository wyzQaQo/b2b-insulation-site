import type { Locale } from '@/lib/i18n';
import { getDictionary } from '@/data/content';
import { getComparisonRows } from '@/data/products';
import LinkedParagraph from '@/components/shared/LinkedParagraph';

interface TechCompareProps {
  locale: Locale;
}

/**
 * 导热系数（λ 值）与等效厚度性能对比表。
 */
export default function TechCompare({ locale }: TechCompareProps) {
  const section = getDictionary(locale).techCompare;
  const rows = getComparisonRows(locale);

  return (
    <section className="tech-section cv-auto" id="performance">
      <div className="container">
        <div className="section-header">
          <span className="label">{section.label}</span>
          <h2>{section.title}</h2>
          <LinkedParagraph locale={locale} text={section.body} link={section.link} />
        </div>

        <div style={{ overflowX: 'auto', marginTop: '2.5rem' }}>
          <table className="compare-table" id="compare-tbl">
            <thead>
              <tr>
                <th>{section.colProduct}</th>
                <th>{section.colLambda}</th>
                <th>{section.colThickness}</th>
                <th>{section.colFire}</th>
                <th>{section.colCategory}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.name}
                  className={row.highlight ? 'highlight-row' : undefined}
                  style={row.muted ? { opacity: 0.58 } : undefined}
                >
                  <td className="product-name">{row.name}</td>
                  <td>
                    <span
                      className="lambda"
                      style={row.muted ? { color: 'var(--c-text3)' } : undefined}
                    >
                      {row.lambda}
                    </span>
                  </td>
                  <td>
                    <div className="lambda-bar-wrap">
                      <div
                        className={`lambda-bar ${row.barTone}`}
                        style={{ width: row.bar }}
                        data-w={row.bar}
                      />
                      <span>{row.thickness}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`badge-fire ${row.fire.toLowerCase()}`}>{row.fire}</span>
                  </td>
                  <td>
                    <span
                      className={`label ${
                        row.categoryTone === 'eco'
                          ? 'label-eco'
                          : row.categoryTone === 'cryo'
                            ? 'label-cryo'
                            : ''
                      }`}
                      style={
                        row.categoryTone === 'warm'
                          ? { color: 'var(--c-warm)', fontSize: '0.68rem' }
                          : row.categoryTone === 'muted'
                            ? { color: 'var(--c-text3)', fontSize: '0.72rem' }
                            : { fontSize: '0.68rem' }
                      }
                    >
                      {row.category}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p style={{ fontSize: '0.78rem', color: 'var(--c-text3)', marginTop: '1rem' }}>
          {section.footnote}
        </p>
      </div>
    </section>
  );
}
