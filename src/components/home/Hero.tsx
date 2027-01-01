import Link from 'next/link';
import LinkedParagraph from '@/components/shared/LinkedParagraph';
import { localeHref, type Locale } from '@/lib/i18n';
import { getDictionary } from '@/data/content';
import ThreadsBackground from './ThreadsBackground';
import RotatingText from './RotatingText';

interface HeroProps {
  locale: Locale;
}

/**
 * 首页首屏 Hero 区块，整合工业保温实拍图、高优先级 LCP 渲染与多语言入口。
 */
export default function Hero({ locale }: HeroProps) {
  const dict = getDictionary(locale);

  return (
    <section id="hero">
      <ThreadsBackground />
      <div className="hero-noise" />
      <div className="hero-grad" />
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="hero-badge-dot" aria-hidden="true" />
              {dict.hero.badge}
            </div>

            <h1 className="hero-title">
              <span className="line1">{dict.hero.line1}</span>
              <RotatingText phrases={dict.hero.phrases} />
            </h1>

            <LinkedParagraph
        locale={locale}
        text={dict.hero.sub}
        link={dict.hero.link}
        className="hero-sub"
      />

            <div className="hero-btns">
              <span className="magnet-wrap">
                <Link href={localeHref(locale, '/contact')} className="btn-electric">
                  {dict.hero.primaryCta}
                </Link>
              </span>
              <Link href={localeHref(locale, '/products')} className="btn-ghost">
                {dict.hero.secondaryCta}
              </Link>
            </div>
          </div>

          <figure className="hero-visual-card">
            <img
              src="/images/industries/industrial-refinery-piping.webp"
              alt={dict.hero.imageAlt}
              className="hero-visual-img"
              width={1280}
              height={960}
              fetchPriority="high"
            />
            <figcaption className="hero-visual-caption">{dict.hero.caption}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
