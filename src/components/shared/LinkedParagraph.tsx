import Link from 'next/link';
import { localeHref, type Locale } from '@/lib/i18n';

interface LinkField {
  slug: string;
  anchor: string;
}

interface LinkedParagraphProps {
  locale: Locale;
  text: string;
  link?: LinkField;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * 在段落文本中把 link.anchor 用 <Link> 包裹插入到对应产品页。
 * 不删除、不改写任何原文；若 anchor 不在文本中则原样渲染。
 */
export default function LinkedParagraph({
  locale,
  text,
  link,
  className,
  style,
}: LinkedParagraphProps) {
  if (!link || !text.includes(link.anchor)) {
    return (
      <p className={className} style={style}>
        {text}
      </p>
    );
  }
  const idx = text.indexOf(link.anchor);
  const before = text.slice(0, idx);
  const after = text.slice(idx + link.anchor.length);
  return (
    <p className={className} style={style}>
      {before}
      <Link href={localeHref(locale, `/products#${link.slug}`)}>{link.anchor}</Link>
      {after}
    </p>
  );
}
