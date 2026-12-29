'use client';

import Link from 'next/link';
import { useEffect, useId, useRef } from 'react';
import {
  CONTACT_EMAIL,
  WHATSAPP_URL,
  localeHref,
  type Locale,
} from '@/lib/i18n';
import { getDictionary } from '@/data/content';

interface QuickRfqPopoverProps {
  locale: Locale;
}

/**
 * 基于原生 HTML Popover API（popover="auto"）的右下角悬浮快捷询盘卡片。
 * 遵循 Modern Web Guidance：原生顶层 light-dismiss 零状态库负担，在不支持的旧浏览器中降级为直接切换。
 */
export default function QuickRfqPopover({ locale }: QuickRfqPopoverProps) {
  const dict = getDictionary(locale);
  const uid = useId().replace(/:/g, '');
  const popoverId = `quick-rfq-popover-${uid}`;
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = popoverRef.current;
    if (!el) return;
    // 针对极少数未原生支持 popover 的旧浏览器设置轻量兜底
    if (!('popover' in HTMLElement.prototype)) {
      el.setAttribute('data-legacy-popover', 'true');
    }
  }, []);

  const handleFallbackToggle = () => {
    const el = popoverRef.current;
    if (!el || 'popover' in HTMLElement.prototype) return;
    el.classList.toggle(':popover-open');
  };

  return (
    <>
      <button
        type="button"
        className="quick-rfq-trigger"
        onClick={handleFallbackToggle}
        {...({
          popovertarget: popoverId,
          popovertargetaction: 'toggle',
        } as Record<string, string>)}
      >
        <span aria-hidden="true">💬</span>
        <span>{dict.popover.triggerLabel}</span>
      </button>

      <div
        ref={popoverRef}
        id={popoverId}
        className="quick-rfq-popover"
        role="dialog"
        aria-label={dict.popover.title}
        {...({ popover: 'auto' } as Record<string, string>)}
      >
        <div className="quick-rfq-head">
          <div>
            <div className="label label-cryo" style={{ marginBottom: '0.2rem' }}>
              100thermal.com
            </div>
            <h3 style={{ fontSize: '1.05rem', margin: 0 }}>{dict.popover.title}</h3>
          </div>
          <button
            type="button"
            className="quick-rfq-close"
            aria-label={dict.popover.closeLabel}
            onClick={handleFallbackToggle}
            {...({
              popovertarget: popoverId,
              popovertargetaction: 'hide',
            } as Record<string, string>)}
          >
            ×
          </button>
        </div>

        <p style={{ fontSize: '0.84rem', color: 'var(--c-text2)', lineHeight: 1.6 }}>
          {dict.popover.subtitle}
        </p>

        <div className="quick-rfq-actions">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="quick-rfq-btn wa"
          >
            <span aria-hidden="true">📱</span>
            <span>{dict.popover.whatsappLabel}</span>
          </a>

          <a href={`mailto:${CONTACT_EMAIL}`} className="quick-rfq-btn mail">
            <span aria-hidden="true">✉️</span>
            <span>{dict.popover.emailLabel}</span>
          </a>

          <Link
            href={localeHref(locale, '/contact#rfq')}
            className="quick-rfq-btn form"
            onClick={() => {
              const el = popoverRef.current as (HTMLDivElement & { hidePopover?: () => void }) | null;
              if (el?.hidePopover) {
                try {
                  el.hidePopover();
                } catch {
                  // 忽略已关闭状态异常
                }
              }
            }}
          >
            {dict.popover.rfqLinkLabel}
          </Link>
        </div>
      </div>
    </>
  );
}
