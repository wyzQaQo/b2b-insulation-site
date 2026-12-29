'use client';

import { useState } from 'react';
import type { Locale } from '@/lib/i18n';
import { getDictionary } from '@/data/content';

interface ApplicationsProps {
  locale: Locale;
}

/**
 * 工程应用场景选项卡，展示高清工业实拍图与关键热工选型指标。
 */
export default function Applications({ locale }: ApplicationsProps) {
  const [active, setActive] = useState(0);
  const section = getDictionary(locale).applicationsSection;
  const items = section.items;
  const current = items[active] ?? items[0];

  return (
    <section className="app-section cv-auto" id="applications">
      <div className="container">
        <div className="section-header-center">
          <span className="label">{section.label}</span>
          <h2>
            {section.titleLine1}
            <br />
            {section.titleLine2}
          </h2>
        </div>

        <div className="app-tabs" id="app-tabs" role="tablist" aria-label={section.tablistLabel}>
          {items.map((a, i) => (
            <button
              key={a.tab}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls={`app-panel-${i}`}
              id={`app-tab-${i}`}
              className={`app-tab ${i === active ? 'active' : ''}`}
              onClick={() => setActive(i)}
            >
              {a.tab}
            </button>
          ))}
        </div>

        <div className="app-panels">
          {items.map((a, i) => (
            <div
              key={a.tab}
              role="tabpanel"
              id={`app-panel-${i}`}
              aria-labelledby={`app-tab-${i}`}
              hidden={i !== active}
              className={`app-panel ${i === active ? 'active' : ''}`}
            >
              <div className="app-panel-inner">
                <div className="app-visual">
                  <img
                    src={a.image}
                    alt={a.imageAlt}
                    width={800}
                    height={600}
                    loading="lazy"
                  />
                </div>
                <div className="app-info">
                  <span className="label label-cryo">{a.label}</span>
                  <h3>{a.title}</h3>
                  <p>{a.body}</p>
                  <div className="app-specs">
                    {a.specs.map((s) => (
                      <div className="app-spec-row" key={s.k}>
                        <span>{s.k}</span>
                        <span>{s.v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <span className="sr-only" aria-live="polite">
          {section.showingPrefix}: {current.label}
        </span>
      </div>
    </section>
  );
}
