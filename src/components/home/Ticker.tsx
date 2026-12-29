import type { Locale } from '@/lib/i18n';
import { getDictionary } from '@/data/content';

interface TickerProps {
  locale: Locale;
}

/**
 * 关键工程参数横向跑马灯条带。
 */
export default function Ticker({ locale }: TickerProps) {
  const items = getDictionary(locale).ticker;
  const loop = [...items, ...items];

  return (
    <div className="ticker-section">
      <div className="ticker-track" id="ticker-track">
        {loop.map((item, i) => (
          <div className="ticker-item" key={i} aria-hidden={i >= items.length}>
            <strong>{item.strong}</strong>
            <span className="ticker-sep">·</span>
            {item.rest}
          </div>
        ))}
      </div>
    </div>
  );
}
