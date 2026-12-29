'use client';

import { useState } from 'react';
import { formatMarketNumber, type Locale } from '@/lib/i18n';
import { getDictionary } from '@/data/content';

interface RoiCalculatorProps {
  locale: Locale;
}

type SystemOption = {
  value: string;
  label: Record<Locale, string>;
  lambda: number;
  priceM2: number;
  thicknesses: number[];
};

const SYSTEMS: SystemOption[] = [
  {
    value: 'cryogel',
    label: {
      en: 'CryoGel Hydrophobic Blanket TC-CG10 (λ=0.015)',
      de: 'CryoGel Hydrophobe Matte TC-CG10 (λ=0,015)',
      fr: 'Matelas CryoGel hydrophobe TC-CG10 (λ=0,015)',
      nl: 'CryoGel Hydrofobe Deken TC-CG10 (λ=0,015)',
    },
    lambda: 0.015,
    priceM2: 92,
    thicknesses: [10, 15, 20, 25, 30, 40, 50],
  },
  {
    value: 'dcmat',
    label: {
      en: 'Data Center Anti-Condensation Mat TC-DC12 (λ=0.016)',
      de: 'RZ-Tauwasserschutz-Matte TC-DC12 (λ=0,016)',
      fr: 'Matelas anti-condensation TC-DC12 (λ=0,016)',
      nl: 'Datacenter Anticondensmat TC-DC12 (λ=0,016)',
    },
    lambda: 0.016,
    priceM2: 78,
    thicknesses: [10, 12, 15, 20, 25, 30, 40],
  },
  {
    value: 'seps',
    label: {
      en: 'SEPS Graphite EPS SE-031 (λ=0.031)',
      de: 'SEPS Graphit-EPS SE-031 (λ=0,031)',
      fr: 'PSE graphité SE-031 (λ=0,031)',
      nl: 'SEPS Grafiet-EPS SE-031 (λ=0,031)',
    },
    lambda: 0.031,
    priceM2: 18,
    thicknesses: [40, 60, 80, 100, 120, 150, 200],
  },
  {
    value: 'vip',
    label: {
      en: 'Vacuum Insulation Panel VIP-25 (λ=0.004)',
      de: 'Vakuumdämmpaneel VIP-25 (λ=0,004)',
      fr: 'Panneau sous vide VIP-25 (λ=0,004)',
      nl: 'Vacuümisolatiepaneel VIP-25 (λ=0,004)',
    },
    lambda: 0.004,
    priceM2: 140,
    thicknesses: [20, 25, 30, 40],
  },
  {
    value: 'hemp',
    label: {
      en: 'Hemp Fiber Board HF-50 (λ=0.038)',
      de: 'Hanffaser-Dämmplatte HF-50 (λ=0,038)',
      fr: 'Panneau fibres de chanvre HF-50 (λ=0,038)',
      nl: 'Hennepvezelplaat HF-50 (λ=0,038)',
    },
    lambda: 0.038,
    priceM2: 28,
    thicknesses: [40, 60, 80, 100, 120, 140],
  },
];

const BASELINE_LAMBDA = 0.04;
const BASELINE_THICKNESS_M = 0.1;
const BASELINE_U = BASELINE_LAMBDA / BASELINE_THICKNESS_M; // 0.40 W/m²K

/**
 * 交互式 U 值与年度能耗 ROI 计算器（按语言区域自动格式化数字与单位）。
 */
export default function RoiCalculator({ locale }: RoiCalculatorProps) {
  const copy = getDictionary(locale).roi;
  const [system, setSystem] = useState('cryogel');
  const [thickness, setThickness] = useState(40);
  const [area, setArea] = useState(500);
  const [price, setPrice] = useState(0.28);
  const [hdd, setHdd] = useState(2800);
  const [result, setResult] = useState<null | {
    u: number;
    savingEur: number;
    materialCost: number;
    payback: string;
    spaceDelta: number;
  }>(null);

  const active = SYSTEMS.find((s) => s.value === system) ?? SYSTEMS[0];
  const minT = active.thicknesses[0];
  const maxT = active.thicknesses[active.thicknesses.length - 1];

  const onSystemChange = (val: string) => {
    const next = SYSTEMS.find((s) => s.value === val) ?? SYSTEMS[0];
    setSystem(val);
    setThickness(next.thicknesses[Math.min(4, next.thicknesses.length - 1)]);
  };

  const calculate = () => {
    const tM = thickness / 1000;
    const u = active.lambda / tM;
    const deltaU = BASELINE_U - u;
    const annualKwh = (deltaU * area * hdd * 24) / 1000;
    const savingEur = annualKwh * price;
    const materialCost = area * active.priceM2;

    setResult({
      u,
      savingEur,
      materialCost,
      payback: savingEur > 0 ? formatMarketNumber(locale, materialCost / savingEur, 1) : '—',
      spaceDelta: (BASELINE_THICKNESS_M - tM) * area,
    });
  };

  const formatEur = (amount: number) => {
    const num = formatMarketNumber(locale, Math.abs(Math.round(amount)), 0);
    return locale === 'en' || locale === 'nl' ? `€${num}` : `${num} €`;
  };

  return (
    <section className="roi-section cv-auto" id="calculator">
      <div className="container">
        <div className="section-header-center">
          <span className="label">{copy.label}</span>
          <h2>{copy.title}</h2>
          <p>{copy.body}</p>
        </div>

        <div className="roi-grid">
          <div className="roi-form">
            <h3 style={{ marginBottom: '1.35rem', fontSize: '1.1rem' }}>{copy.formTitle}</h3>

            <div className="form-group">
              <label htmlFor="calc-product">{copy.systemLabel}</label>
              <select
                id="calc-product"
                className="form-select"
                value={system}
                onChange={(e) => onSystemChange(e.target.value)}
              >
                {SYSTEMS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label[locale]}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="calc-thickness">
                {copy.thicknessLabel} — U ={' '}
                {formatMarketNumber(locale, active.lambda / (thickness / 1000), 3)} W/m²K
              </label>
              <input
                id="calc-thickness"
                type="range"
                className="form-range"
                min={minT}
                max={maxT}
                step={5}
                value={thickness}
                onChange={(e) => setThickness(Number(e.target.value))}
              />
              <div className="range-val">
                <span>{minT} mm</span>
                <span>{thickness} mm</span>
                <span>{maxT} mm</span>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="calc-area">{copy.areaLabel}</label>
              <input
                id="calc-area"
                type="range"
                className="form-range"
                min={50}
                max={5000}
                step={50}
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
              />
              <div className="range-val">
                <span>50 m²</span>
                <span>{formatMarketNumber(locale, area)} m²</span>
                <span>{formatMarketNumber(locale, 5000)} m²</span>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="calc-price">{copy.priceLabel}</label>
              <input
                id="calc-price"
                type="range"
                className="form-range"
                min={0.1}
                max={0.5}
                step={0.01}
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
              />
              <div className="range-val">
                <span>{formatMarketNumber(locale, 0.1, 2)} €</span>
                <span>{formatMarketNumber(locale, price, 2)} €</span>
                <span>{formatMarketNumber(locale, 0.5, 2)} €</span>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="calc-hdd">{copy.hddLabel}</label>
              <select
                id="calc-hdd"
                className="form-select"
                value={hdd}
                onChange={(e) => setHdd(Number(e.target.value))}
              >
                {copy.hddOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <button type="button" className="btn-calc" onClick={calculate}>
              {copy.calcBtn}
            </button>
          </div>

          <div className="roi-result" id="roi-result" aria-live="polite">
            {result ? (
              <>
                <h3 style={{ marginBottom: '0.25rem' }}>{copy.resultTitle}</h3>
                <p style={{ color: 'var(--c-text3)', fontSize: '0.8rem', marginBottom: '1rem' }}>
                  {active.label[locale]} @ {thickness} mm · U ={' '}
                  {formatMarketNumber(locale, result.u, 3)} W/m²K · {copy.baselineText}
                </p>

                <div className="roi-result-grid">
                  <div className="roi-metric">
                    <div
                      className="roi-metric-num"
                      style={{ color: result.savingEur > 0 ? 'var(--c-eco)' : 'var(--c-warm)' }}
                    >
                      {result.savingEur >= 0 ? '' : '−'}
                      {formatEur(result.savingEur)}
                    </div>
                    <div className="roi-metric-label">
                      {result.savingEur >= 0 ? copy.annualSavings : copy.annualPenalty}
                    </div>
                  </div>

                  <div className="roi-metric">
                    <div className="roi-metric-num" style={{ color: 'var(--c-text)' }}>
                      {result.payback === '—' ? '—' : `${result.payback} ${copy.paybackUnit}`}
                    </div>
                    <div className="roi-metric-label">{copy.paybackLabel}</div>
                  </div>

                  <div className="roi-metric">
                    <div className="roi-metric-num" style={{ color: 'var(--c-text)' }}>
                      {formatEur(result.materialCost)}
                    </div>
                    <div className="roi-metric-label">{copy.materialCostLabel}</div>
                  </div>

                  <div className="roi-metric">
                    <div
                      className="roi-metric-num"
                      style={{ color: result.spaceDelta >= 0 ? 'var(--c-cryo)' : 'var(--c-text2)' }}
                    >
                      {result.spaceDelta >= 0 ? '+' : '−'}
                      {formatMarketNumber(locale, Math.abs(result.spaceDelta), 1)} m³
                    </div>
                    <div className="roi-metric-label">
                      {result.spaceDelta >= 0 ? copy.volumeSaved : copy.volumeAdded}
                    </div>
                  </div>
                </div>

                {result.savingEur <= 0 ? (
                  <div className="roi-warning">
                    <strong>{copy.underperformTitle}</strong>
                    <p style={{ color: 'var(--c-text2)', marginTop: '0.5rem' }}>
                      {copy.underperformBody}
                    </p>
                  </div>
                ) : null}

                <p style={{ fontSize: '0.78rem', color: 'var(--c-text3)', marginTop: '1rem' }}>
                  {copy.disclaimer}
                </p>
              </>
            ) : (
              <div className="roi-placeholder">
                <div className="roi-placeholder-icon" aria-hidden="true">
                  🧮
                </div>
                <p>{copy.placeholder}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
