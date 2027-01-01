import Link from 'next/link';
import { localeHref, type Locale } from '@/lib/i18n';
import { getDictionary, getProductBySlug } from '@/data/content';
import { getProducts } from '@/data/products';
import PageHeader from '@/components/layout/PageHeader';
import LinkedParagraph from '@/components/shared/LinkedParagraph';
import Hero from '@/components/home/Hero';
import Ticker from '@/components/home/Ticker';
import Stats from '@/components/home/Stats';
import PainPoints from '@/components/home/PainPoints';
import TechCompare from '@/components/home/TechCompare';
import Products from '@/components/home/Products';
import Applications from '@/components/home/Applications';
import Certs from '@/components/home/Certs';
import CaseStudies from '@/components/home/CaseStudies';
import EngineeringFaq from '@/components/home/EngineeringFaq';
import RoiCalculator from '@/components/home/RoiCalculator';
import Rfq from '@/components/home/Rfq';

interface ViewProps {
  locale: Locale;
}

/**
 * 首页主视图（en 根路径与 /de、/fr、/nl 共用）。
 */
export function HomeView({ locale }: ViewProps) {
  const dict = getDictionary(locale);
  const products = getProducts(locale);

  return (
    <>
      <Hero locale={locale} />
      <Ticker locale={locale} />
      <Stats items={dict.stats} />
      <PainPoints locale={locale} />
      <TechCompare locale={locale} />
      <Products locale={locale} items={products} />
      <Applications locale={locale} />
      <Certs locale={locale} />
      <CaseStudies locale={locale} />
      <EngineeringFaq locale={locale} />
      <RoiCalculator locale={locale} />
      <Rfq locale={locale} />
    </>
  );
}

/**
 * 产品目录与工程数据表页。
 */
export function ProductsView({ locale }: ViewProps) {
  const dict = getDictionary(locale);
  const pCopy = dict.pages.products;
  const products = getProducts(locale);

  return (
    <>
      <PageHeader
        locale={locale}
        id="top"
        label={pCopy.headerLabel}
        title={
          <>
            {pCopy.headerTitle1}
            <br />
            {pCopy.headerTitle2}
          </>
        }
        lede={pCopy.headerLede}
        ledeLink={pCopy.link}
      />

      <TechCompare locale={locale} />

      <Products locale={locale} items={products} showHeader enableFilter />

      <section className="tech-section cv-auto" id="specifications">
        <div className="container">
          <div className="section-header">
            <span className="label">{pCopy.sheetsLabel}</span>
            <h2>{pCopy.sheetsTitle}</h2>
            <p>{pCopy.sheetsBody}</p>
          </div>

          <div style={{ display: 'grid', gap: '1.5rem', marginTop: '2.75rem' }}>
            {products.map((p) => (
              <article
                key={p.slug}
                id={p.slug}
                className="spec-sheet"
                style={{ scrollMarginTop: '96px' }}
              >
                <div className="spec-sheet-head">
                  <div className="spec-sheet-thumb">
                    <img src={p.image} alt={p.imageAlt} width={224} height={168} loading="lazy" />
                  </div>
                  <div>
                    <div className="product-tag" style={{ color: p.seriesColor }}>
                      {p.series}
                    </div>
                    <h3 style={{ fontSize: '1.28rem', marginBottom: '0.45rem' }}>{p.name}</h3>
                    <p
                      style={{
                        color: 'var(--c-text2)',
                        fontSize: '0.92rem',
                        lineHeight: 1.75,
                        maxWidth: '64ch',
                      }}
                    >
                      {p.summary}
                    </p>
                  </div>
                  <div style={{ marginLeft: 'auto', textAlign: 'right', flexShrink: 0 }}>
                    <div
                      style={{
                        fontSize: '1.9rem',
                        fontWeight: 700,
                        fontFamily: "'Courier New',monospace",
                        color: p.seriesColor,
                        lineHeight: 1,
                      }}
                    >
                      {locale === 'en' ? p.lambda : p.lambda.replace('.', ',')}
                    </div>
                    <div
                      style={{
                        fontSize: '0.72rem',
                        color: 'var(--c-text3)',
                        letterSpacing: '0.08em',
                      }}
                    >
                      λ W/(m·K)
                    </div>
                  </div>
                </div>

                <div className="spec-sheet-grid">
                  {[
                    [pCopy.cellThickness, p.thickness],
                    [pCopy.cellFire, `EN 13501-1 · ${p.fire}`],
                    [pCopy.cellDensity, p.density],
                    [pCopy.cellTemp, p.tempRange],
                    [pCopy.cellMoq, p.moq],
                    [pCopy.cellLead, p.leadTime],
                  ].map(([k, v]) => (
                    <div className="spec-sheet-cell" key={k}>
                      <span className="spec-sheet-k">{k}</span>
                      <span className="spec-sheet-v">{v}</span>
                    </div>
                  ))}
                </div>

                <div className="spec-sheet-cols">
                  <div>
                    <span className="rfq-label">{pCopy.colProps}</span>
                    <div className="product-specs">
                      {p.specs.map((s) => (
                        <span className="spec-chip" key={s}>
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="rfq-label">{pCopy.colApps}</span>
                    <ul className="tick-list">
                      {p.applications.map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <span className="rfq-label">{pCopy.colCerts}</span>
                    <div className="product-specs">
                      {p.certifications.map((c) => (
                        <span className="spec-chip" key={c}>
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="spec-sheet-foot">
                  <span style={{ color: 'var(--c-text3)', fontSize: '0.82rem' }}>{p.incoterm}</span>
                  <Link
                    href={localeHref(locale, '/contact#rfq')}
                    className="btn-quote"
                    style={{ maxWidth: '260px' }}
                  >
                    {pCopy.quoteBtn}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <EngineeringFaq locale={locale} />
      <Certs locale={locale} />
    </>
  );
}

/**
 * 行业应用页（首位突出 LNG 深冷管线与 AI 数据中心液冷防凝露）。
 */
export function IndustriesView({ locale }: ViewProps) {
  const dict = getDictionary(locale);
  const copy = dict.pages.industries;

  return (
    <>
      <PageHeader
        locale={locale}
        label={copy.headerLabel}
        title={
          <>
            {copy.headerTitle1}
            <br />
            {copy.headerTitle2}
          </>
        }
        lede={copy.headerLede}
        ledeLink={copy.link}
      />

      <Stats items={dict.stats} />

      <section className="products-section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            {copy.items.map((ind, i) => (
              <article
                key={ind.slug}
                id={ind.slug}
                className="industry-card"
                style={{ scrollMarginTop: '96px' }}
              >
                <div className="industry-visual">
                  <img
                    src={ind.image}
                    alt={ind.imageAlt}
                    width={800}
                    height={600}
                    loading="lazy"
                  />
                  <div className="industry-index">{String(i + 1).padStart(2, '0')}</div>
                </div>

                <div className="industry-body">
                  <div className="product-tag" style={{ color: 'var(--c-cryo)' }}>
                    {ind.name}
                  </div>
                  <h3 style={{ fontSize: '1.46rem', margin: '0.45rem 0 0.7rem', lineHeight: 1.3 }}>
                    {ind.headline}
                  </h3>
                  <LinkedParagraph
                    locale={locale}
                    text={ind.body}
                    link={ind.link}
                    style={{
                      color: 'var(--c-text2)',
                      lineHeight: 1.82,
                      marginBottom: '1.35rem',
                      fontSize: '0.93rem',
                    }}
                  />

                  <div className="app-specs" style={{ marginBottom: '1.35rem' }}>
                    {ind.specs.map((s) => (
                      <div className="app-spec-row" key={s.k}>
                        <span>{s.k}</span>
                        <span>{s.v}</span>
                      </div>
                    ))}
                  </div>

                  <span className="rfq-label">{copy.recommendedLabel}</span>
                  <div className="product-specs" style={{ marginBottom: '1.35rem' }}>
                    {ind.productSlugs.map((slug) => {
                      const p = getProductBySlug(locale, slug);
                      if (!p) return null;
                      return (
                        <Link
                          key={slug}
                          href={localeHref(locale, `/products#${slug}`)}
                          className="spec-chip"
                          style={{ color: p.seriesColor, borderColor: `${p.seriesColor}55` }}
                        >
                          {p.name}
                        </Link>
                      );
                    })}
                  </div>

                  <Link
                    href={localeHref(locale, '/contact#rfq')}
                    className="btn-quote"
                    style={{ maxWidth: '360px' }}
                  >
                    {copy.discussBtn}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Applications locale={locale} />
      <Rfq locale={locale} />
    </>
  );
}

/**
 * 工程案例与 ROI 计算页。
 */
export function SolutionsView({ locale }: ViewProps) {
  const copy = getDictionary(locale).pages.solutions;

  return (
    <>
      <PageHeader
        locale={locale}
        label={copy.headerLabel}
        title={
          <>
            {copy.headerTitle1}
            <br />
            {copy.headerTitle2}
          </>
        }
        lede={copy.headerLede}
        ledeLink={copy.link}
      />
      <CaseStudies locale={locale} />
      <RoiCalculator locale={locale} />
      <EngineeringFaq locale={locale} />
      <Rfq locale={locale} />
    </>
  );
}

/**
 * 关于我们页（严格规避虚假厂房面积/虚假客户数，突出真实标准与交期能力）。
 */
export function AboutView({ locale }: ViewProps) {
  const dict = getDictionary(locale);
  const copy = dict.pages.about;

  return (
    <>
      <PageHeader
        locale={locale}
        label={copy.headerLabel}
        title={
          <>
            {copy.headerTitle1}
            <br />
            {copy.headerTitle2}
          </>
        }
        lede={copy.headerLede}
        ledeLink={copy.link}
      />

      <Stats items={dict.stats} />

      <section className="pain-section cv-auto">
        <div className="container">
          <div className="section-header">
            <span className="label">{copy.whatLabel}</span>
            <h2>{copy.whatTitle}</h2>
            <LinkedParagraph locale={locale} text={copy.whatBody} link={copy.whatBodyLink} />
          </div>

          <div className="capability-grid">
            {copy.capabilities.map((c) => (
              <div className="capability-card" key={c.title} data-spotlight>
                <div className="pain-icon tech" aria-hidden="true">
                  {c.icon}
                </div>
                <h3 style={{ fontSize: '1.05rem', marginBottom: '0.5rem' }}>{c.title}</h3>
                <p style={{ color: 'var(--c-text2)', fontSize: '0.9rem', lineHeight: 1.75 }}>
                  {c.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="tech-section cv-auto" id="timeline">
        <div className="container">
          <div className="section-header">
            <span className="label">{copy.timelineLabel}</span>
            <h2>{copy.timelineTitle}</h2>
            <p>{copy.timelineBody}</p>
          </div>

          <ol className="timeline">
            {copy.milestones.map((m) => (
              <li className="timeline-item" key={m.year}>
                <div className="timeline-year">{m.year}</div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '0.45rem' }}>{m.title}</h3>
                  <p style={{ color: 'var(--c-text2)', fontSize: '0.92rem', lineHeight: 1.78 }}>
                    {m.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="cases-section cv-auto">
        <div className="container">
          <div className="section-header-center">
            <span className="label">{copy.termsLabel}</span>
            <h2>{copy.termsTitle}</h2>
            <p>{copy.termsBody}</p>
          </div>

          <div className="terms-grid">
            {copy.terms.map((t) => (
              <div className="term-card" key={t.k}>
                <div className="term-k">{t.k}</div>
                <div className="term-v">{t.v}</div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.75rem' }}>
            <Link href={localeHref(locale, '/products')} className="btn-electric">
              {copy.ctaBtn}
            </Link>
          </div>
        </div>
      </section>

      <Certs locale={locale} withCta />
    </>
  );
}

/**
 * 联系与 RFQ 页（统一 sales@100thermal.com、+1 (786) 408-2951 与德国 § 5 DDG 合规透明信息）。
 */
export function ContactView({ locale }: ViewProps) {
  const copy = getDictionary(locale).pages.contact;

  return (
    <>
      <PageHeader
        locale={locale}
        label={copy.headerLabel}
        title={
          <>
            {copy.headerTitle1}
            <br />
            {copy.headerTitle2}
          </>
        }
        lede={copy.headerLede}
        ledeLink={copy.link}
      />

      <section style={{ padding: '2.5rem 0 2rem' }}>
        <div className="container">
          <div className="channel-grid">
            {copy.channels.map((c) =>
              c.href ? (
                <a
                  className="channel-card"
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  <div className="channel-icon" aria-hidden="true">
                    {c.icon}
                  </div>
                  <div className="channel-label">{c.label}</div>
                  <div className="channel-value">{c.value}</div>
                  <div className="channel-note">{c.note}</div>
                </a>
              ) : (
                <div className="channel-card" key={c.label}>
                  <div className="channel-icon" aria-hidden="true">
                    {c.icon}
                  </div>
                  <div className="channel-label">{c.label}</div>
                  <div className="channel-value">{c.value}</div>
                  <div className="channel-note">{c.note}</div>
                </div>
              ),
            )}
          </div>

          <div className="promise-grid">
            {copy.promises.map((p) => (
              <div className="promise-card" key={p.title}>
                <span className="promise-icon" aria-hidden="true">
                  {p.icon}
                </span>
                <div>
                  <h3 style={{ fontSize: '0.96rem', marginBottom: '0.3rem' }}>{p.title}</h3>
                  <LinkedParagraph
                    locale={locale}
                    text={p.body}
                    link={p.link}
                    style={{ color: 'var(--c-text2)', fontSize: '0.86rem', lineHeight: 1.7 }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="imprint-box" id="imprint">
            <strong style={{ color: 'var(--c-text)', display: 'block', marginBottom: '0.35rem' }}>
              {copy.imprintTitle}
            </strong>
            {copy.imprintBody}
          </div>
        </div>
      </section>

      <Rfq locale={locale} />
    </>
  );
}
