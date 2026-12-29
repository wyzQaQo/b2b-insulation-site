'use client';

import { useEffect, useRef, useState } from 'react';

interface RotatingTextProps {
  phrases: string[];
}

/**
 * 首页主标题第二行轮播文案，遵循 prefers-reduced-motion 降敏要求。
 */
export default function RotatingText({ phrases }: RotatingTextProps) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<'entering' | 'exiting'>('entering');
  const swap = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (phrases.length <= 1) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const interval = setInterval(() => {
      setPhase('exiting');
      swap.current = setTimeout(() => {
        setIndex((i) => (i + 1) % phrases.length);
        setPhase('entering');
      }, 400);
    }, 3000);

    return () => {
      clearInterval(interval);
      if (swap.current) clearTimeout(swap.current);
    };
  }, [phrases]);

  return (
    <span className={`line2 r-text ${phase}`} id="hero-rotating">
      {phrases[index] ?? phrases[0]}
    </span>
  );
}
