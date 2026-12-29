'use client';

import { useEffect } from 'react';

/**
 * 全局交互增强：仅在未开启 prefers-reduced-motion 时启用指针聚光灯与滚动进度条旧浏览器回退。
 */
export default function GlobalEffects() {
  useEffect(() => {
    const cleanups: (() => void)[] = [];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!reduced) {
      const track = (selector: string, xProp: string, yProp: string) => {
        document.querySelectorAll<HTMLElement>(selector).forEach((card) => {
          const move = (e: MouseEvent) => {
            const r = card.getBoundingClientRect();
            card.style.setProperty(xProp, `${((e.clientX - r.left) / r.width) * 100}%`);
            card.style.setProperty(yProp, `${((e.clientY - r.top) / r.height) * 100}%`);
          };
          card.addEventListener('mousemove', move);
          cleanups.push(() => card.removeEventListener('mousemove', move));
        });
      };
      track('[data-spotlight]', '--mx', '--my');
      track('[data-glare]', '--gx', '--gy');

      // 针对尚未原生支持 animation-timeline: scroll() 的浏览器提供顶部进度条回退
      if (!CSS.supports('animation-timeline', 'scroll()')) {
        const bar = document.querySelector<HTMLElement>('.scroll-progress');
        if (bar) {
          const onScroll = () => {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
            bar.style.transform = `scaleX(${ratio})`;
          };
          onScroll();
          window.addEventListener('scroll', onScroll, { passive: true });
          cleanups.push(() => window.removeEventListener('scroll', onScroll));
        }
      }
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
