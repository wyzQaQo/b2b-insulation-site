'use client';

import { useEffect, useRef } from 'react';
import type { StatItem } from '@/data/content';

interface StatsProps {
  items: StatItem[];
}

/**
 * 真实工程参数指标行（仅展示可验证的热工指标与交期，避免虚假客户数）。
 */
export default function Stats({ items }: StatsProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const done = useRef(false);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const run = (el: HTMLElement) => {
      const target = Number(el.dataset.count ?? '0');
      if (!target) return;
      const suffix = el.dataset.suffix ?? '';
      const dur = 1100;
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / dur, 1);
        const ease = 1 - Math.pow(1 - t, 3);
        const val = Math.round(ease * target);
        el.textContent = `${val}${suffix}`;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || done.current) return;
          done.current = true;
          row.querySelectorAll<HTMLElement>('[data-count]').forEach(run);
          io.disconnect();
        });
      },
      { threshold: 0.2 },
    );

    io.observe(row);
    return () => io.disconnect();
  }, []);

  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid" ref={rowRef}>
          {items.map((s) => (
            <div key={s.label} className="stat-box">
              <div
                className="stat-num"
                data-count={s.count}
                data-suffix={s.suffix}
              >
                {s.value}
              </div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
