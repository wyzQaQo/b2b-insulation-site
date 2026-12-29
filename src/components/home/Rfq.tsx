'use client';

import { useState } from 'react';
import { CONTACT_EMAIL, WHATSAPP_DISPLAY, WHATSAPP_URL, type Locale } from '@/lib/i18n';
import { getDictionary } from '@/data/content';

interface RfqProps {
  locale: Locale;
}

function ChoiceGroup({ name, options }: { name: string; options: string[] }) {
  return (
    <div className="rfq-checkbox-row">
      {options.map((opt, i) => (
        <span key={opt}>
          <input
            type="checkbox"
            id={`${name}-${i}`}
            name={name}
            value={opt}
            className="rfq-checkbox"
          />
          <label htmlFor={`${name}-${i}`} className="rfq-check-label">
            {opt}
          </label>
        </span>
      ))}
    </div>
  );
}

/**
 * 三步工程询盘表单：
 * - 使用原生 HTML5 约束 + CSS `:user-invalid` / `:has(:user-invalid)` 延迟校验
 * - 多行文本框使用 `field-sizing: content` 自适应内容高度
 * - 统一输出 sales@100thermal.com 与 WhatsApp +1 (786) 408-2951
 */
export default function Rfq({ locale }: RfqProps) {
  const copy = getDictionary(locale).rfq;
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <section className="rfq-section cv-auto" id="rfq">
        <div className="container">
          <div className="rfq-wrap">
            <div className="rfq-form">
              <div className="rfq-success" role="status">
                <div className="rfq-success-icon" aria-hidden="true">
                  ✅
                </div>
                <h3>{copy.successTitle}</h3>
                <p style={{ color: 'var(--c-text2)', marginTop: '0.9rem', lineHeight: 1.8 }}>
                  {copy.successIntro}
                  <br />
                  <strong>{copy.successBullets}</strong>
                </p>
                <p style={{ marginTop: '1.25rem', color: 'var(--c-cryo)', fontSize: '0.9rem' }}>
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> ·{' '}
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    WhatsApp {WHATSAPP_DISPLAY}
                  </a>
                </p>
                <button
                  type="button"
                  className="btn-prev"
                  style={{ marginTop: '1.75rem' }}
                  onClick={() => {
                    setSubmitted(false);
                    setStep(1);
                  }}
                >
                  {copy.anotherBtn}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="rfq-section cv-auto" id="rfq">
      <div className="container">
        <div className="section-header-center">
          <span className="label">{copy.label}</span>
          <h2>
            {copy.titleLine1}
            <br />
            {copy.titleLine2}
          </h2>
          <p>{copy.body}</p>
        </div>

        <div className="rfq-wrap">
          <div className="rfq-steps">
            {copy.steps.map((s, i) => (
              <button
                key={s}
                type="button"
                className={`rfq-step ${i + 1 === step ? 'active' : ''} ${i + 1 < step ? 'done' : ''}`}
                onClick={() => setStep(i + 1)}
              >
                {s}
              </button>
            ))}
          </div>

          <form
            className="rfq-form"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            {/* 步骤 1：联系人信息 */}
            <div className={`rfq-panel ${step === 1 ? 'active' : ''}`} id="rfq-panel-1">
              <h3 style={{ marginBottom: '1.35rem' }}>{copy.step1Title}</h3>
              <div className="rfq-row">
                <div className="rfq-field">
                  <label className="rfq-label" htmlFor="rfq-name">
                    {copy.nameLabel}
                  </label>
                  <input
                    id="rfq-name"
                    name="name"
                    type="text"
                    className="rfq-input"
                    placeholder={copy.namePlaceholder}
                    autoComplete="name"
                    required
                  />
                  <span className="rfq-error">{copy.nameError}</span>
                </div>
                <div className="rfq-field">
                  <label className="rfq-label" htmlFor="rfq-company">
                    {copy.companyLabel}
                  </label>
                  <input
                    id="rfq-company"
                    name="company"
                    type="text"
                    className="rfq-input"
                    placeholder={copy.companyPlaceholder}
                    autoComplete="organization"
                    required
                  />
                  <span className="rfq-error">{copy.companyError}</span>
                </div>
              </div>

              <div className="rfq-row">
                <div className="rfq-field">
                  <label className="rfq-label" htmlFor="rfq-email">
                    {copy.emailLabel}
                  </label>
                  <input
                    id="rfq-email"
                    name="email"
                    type="email"
                    className="rfq-input"
                    placeholder={copy.emailPlaceholder}
                    autoComplete="email"
                    required
                  />
                  <span className="rfq-error">{copy.emailError}</span>
                </div>
                <div className="rfq-field">
                  <label className="rfq-label" htmlFor="rfq-phone">
                    {copy.phoneLabel}
                  </label>
                  <input
                    id="rfq-phone"
                    name="phone"
                    type="tel"
                    className="rfq-input"
                    placeholder={copy.phonePlaceholder}
                    autoComplete="tel"
                  />
                </div>
              </div>

              <div className="rfq-field">
                <label className="rfq-label" htmlFor="rfq-country">
                  {copy.countryLabel}
                </label>
                <select id="rfq-country" name="country" className="rfq-select">
                  {copy.countries.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className="rfq-nav">
                <span />
                <button type="button" className="btn-next" onClick={() => setStep(2)}>
                  {copy.nextProject}
                </button>
              </div>
            </div>

            {/* 步骤 2：项目与热工参数 */}
            <div className={`rfq-panel ${step === 2 ? 'active' : ''}`} id="rfq-panel-2">
              <h3 style={{ marginBottom: '1.35rem' }}>{copy.step2Title}</h3>
              <div className="rfq-row">
                <div className="rfq-field">
                  <label className="rfq-label" htmlFor="rfq-ptype">
                    {copy.projectTypeLabel}
                  </label>
                  <select id="rfq-ptype" name="projectType" className="rfq-select">
                    {copy.projectTypes.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div className="rfq-field">
                  <label className="rfq-label" htmlFor="rfq-area">
                    {copy.areaLabel}
                  </label>
                  <input
                    id="rfq-area"
                    name="area"
                    type="number"
                    min={1}
                    className="rfq-input"
                    placeholder={copy.areaPlaceholder}
                  />
                </div>
              </div>
              <div className="rfq-row">
                <div className="rfq-field">
                  <label className="rfq-label" htmlFor="rfq-uvalue">
                    {copy.uvalueLabel}
                  </label>
                  <input
                    id="rfq-uvalue"
                    name="uvalue"
                    type="text"
                    className="rfq-input"
                    placeholder={copy.uvaluePlaceholder}
                  />
                </div>
                <div className="rfq-field">
                  <label className="rfq-label" htmlFor="rfq-thickness">
                    {copy.maxThickLabel}
                  </label>
                  <input
                    id="rfq-thickness"
                    name="maxThickness"
                    type="text"
                    className="rfq-input"
                    placeholder={copy.maxThickPlaceholder}
                  />
                </div>
              </div>
              <div className="rfq-field">
                <label className="rfq-label" htmlFor="rfq-notes">
                  {copy.notesLabel}
                </label>
                <textarea
                  id="rfq-notes"
                  name="notes"
                  className="rfq-textarea"
                  placeholder={copy.notesPlaceholder}
                />
              </div>
              <div className="rfq-nav">
                <button type="button" className="btn-prev" onClick={() => setStep(1)}>
                  {copy.backBtn}
                </button>
                <button type="button" className="btn-next" onClick={() => setStep(3)}>
                  {copy.nextProducts}
                </button>
              </div>
            </div>

            {/* 步骤 3：产品选择与合规文档 */}
            <div className={`rfq-panel ${step === 3 ? 'active' : ''}`} id="rfq-panel-3">
              <h3 style={{ marginBottom: '0.9rem' }}>{copy.step3Title}</h3>
              <span className="rfq-label">{copy.selectAll}</span>
              <ChoiceGroup name="products" options={copy.productChoices} />

              <span className="rfq-label" style={{ marginTop: '1rem' }}>
                {copy.shippingLabel}
              </span>
              <ChoiceGroup name="shipping" options={copy.shippingChoices} />

              <span className="rfq-label" style={{ marginTop: '1rem' }}>
                {copy.docsLabel}
              </span>
              <ChoiceGroup name="docs" options={copy.docChoices} />

              <div className="rfq-nav">
                <button type="button" className="btn-prev" onClick={() => setStep(2)}>
                  {copy.backBtn}
                </button>
                <button
                  type="submit"
                  className="btn-next"
                  style={{
                    background: 'linear-gradient(135deg,var(--c-cryo),var(--c-eco))',
                    color: '#041019',
                  }}
                >
                  {copy.submitBtn}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
