import Link from 'next/link';
import { localeHref, type Locale } from '@/lib/i18n';
import { getDictionary } from '@/data/content';

interface CertsProps {
  locale: Locale;
  withCta?: boolean;
}

/**
 * 欧标与美标合规格证展示区块。
 */
export default function Certs({ locale, withCta = true }: CertsProps) {
  const section = getDictionary(locale).certsSection;

  return (
    <section className="certs-section cv-auto" id="certifications">
      <div className="container">
        <div className="section-header-center">
          <span className="label">{section.label}</span>
          <h2>
            {section.titleLine1}
            <br />
            {section.titleLine2}
          </h2>
          <p>{section.body}</p>
        </div>

        <div className="certs-row">
          {section.items.map((c) => (
            <div className="cert-card" key={c.name}>
              <div
                className="cert-badge"
                style={
                  c.tone === 'eco'
                    ? {
                        background: 'rgba(34,197,94,0.12)',
                        color: 'var(--c-eco)',
                        borderColor: 'rgba(34,197,94,0.32)',
                      }
                    : c.tone === 'danger'
                      ? {
                          background: 'rgba(248,113,113,0.12)',
                          color: '#F87171',
                          borderColor: 'rgba(248,113,113,0.32)',
                        }
                      : c.tone === 'warm'
                        ? {
                            background: 'rgba(245,158,11,0.12)',
                            color: 'var(--c-warm)',
                            borderColor: 'rgba(245,158,11,0.32)',
                          }
                        : undefined
                }
              >
                {c.badge}
              </div>
              <div className="cert-name">{c.name}</div>
              <div className="cert-desc">{c.desc}</div>
            </div>
          ))}
        </div>

        {withCta ? (
          <div
            style={{
              textAlign: 'center',
              marginTop: '2rem',
              color: 'var(--c-text3)',
              fontSize: '0.88rem',
            }}
          >
            {section.ctaPrefix}{' '}
            <Link href={localeHref(locale, '/contact')} style={{ color: 'var(--c-cryo)' }}>
              {section.ctaLink}
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
