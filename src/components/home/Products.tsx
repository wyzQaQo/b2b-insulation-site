'use client';

import Link from 'next/link';
import { useState } from 'react';
import { localeHref, type Locale } from '@/lib/i18n';
import { getDictionary } from '@/data/content';
import LinkedParagraph from '@/components/shared/LinkedParagraph';
import type { Product, ProductSeriesKey } from '@/data/products';

interface ProductCardProps {
  p: Product;
  locale: Locale;
}

/**
 * 单个工业绝热产品卡片（含实拍高清图与语义化多语言 alt）。
 */
export function ProductCard({ p, locale }: ProductCardProps) {
  const copy = getDictionary(locale).productsSection;

  return (
    <article className="product-card" id={p.slug} data-glare>
      <div className="product-img">
        {p.badge ? <span className="product-pill">{p.badge}</span> : null}
        <img
          src={p.image}
          alt={p.imageAlt}
          className="product-photo"
          width={640}
          height={400}
          loading="lazy"
        />
      </div>
      <div className="product-body">
        <div className="product-tag" style={{ color: p.seriesColor }}>
          {p.series}
        </div>
        <h3>{p.name}</h3>
        <div className="product-specs">
          <span className="spec-chip">λ = {p.lambda} W/(m·K)</span>
          <span className="spec-chip">
            {copy.fireLabel}: {p.fire}
          </span>
          {p.specs.slice(1, 4).map((s) => (
            <span className="spec-chip" key={s}>
              {s}
            </span>
          ))}
        </div>
        <div className="product-moq">
          {copy.moqLabel}: {p.moq} · {copy.leadLabel}: {p.leadTime}
        </div>
        <Link href={localeHref(locale, `/products#${p.slug}`)} className="btn-quote">
          {copy.cta}
        </Link>
      </div>
    </article>
  );
}

interface ProductsProps {
  locale: Locale;
  items: Product[];
  showHeader?: boolean;
  enableFilter?: boolean;
}

/**
 * 产品矩阵区块，支持按蓝海子品类（深冷与数据中心防凝露）及常规系列实时筛选。
 */
export default function Products({
  locale,
  items,
  showHeader = true,
  enableFilter = true,
}: ProductsProps) {
  const [filter, setFilter] = useState<'all' | ProductSeriesKey>('all');
  const copy = getDictionary(locale).productsSection;

  const filters: { key: 'all' | ProductSeriesKey; label: string }[] = [
    { key: 'all', label: copy.filterAll },
    { key: 'cryo-dc', label: copy.filterCryo },
    { key: 'ultra-thin', label: copy.filterUltra },
    { key: 'eco', label: copy.filterEco },
    { key: 'economy', label: copy.filterEconomy },
  ];

  const visibleItems = filter === 'all' ? items : items.filter((p) => p.seriesKey === filter);

  return (
    <section className="products-section cv-auto" id="products">
      <div className="container">
        {showHeader ? (
          <div className="section-header-center">
            <span className="label">{copy.label}</span>
            <h2>
              {copy.titleLine1}
              <br />
              {copy.titleLine2}
            </h2>
            <LinkedParagraph locale={locale} text={copy.body} link={copy.link} />
          </div>
        ) : null}

        {enableFilter ? (
          <div className="filter-bar" role="tablist" aria-label={copy.label}>
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={filter === f.key}
                className={`filter-btn ${filter === f.key ? 'active' : ''}`}
                onClick={() => setFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>
        ) : null}

        <div className="products-grid" id="products-grid">
          {visibleItems.map((p) => (
            <ProductCard key={p.slug} p={p} locale={locale} />
          ))}
        </div>
      </div>
    </section>
  );
}
