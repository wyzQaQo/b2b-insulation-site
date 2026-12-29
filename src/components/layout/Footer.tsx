import Link from 'next/link';
import {
  CONTACT_EMAIL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
  localeHref,
  type Locale,
} from '@/lib/i18n';
import { getDictionary } from '@/data/content';
import { getProducts } from '@/data/products';

interface FooterProps {
  locale: Locale;
}

/**
 * 全站多语言页脚，统一输出 sales@100thermal.com、WhatsApp +1 (786) 408-2951 与产品直达锚点。
 */
export default function Footer({ locale }: FooterProps) {
  const dict = getDictionary(locale);
  const featuredProducts = getProducts(locale).slice(0, 6);

  const companyLinks = [
    { label: dict.nav.products, href: localeHref(locale, '/products') },
    { label: dict.nav.industries, href: localeHref(locale, '/industries') },
    { label: dict.nav.solutions, href: localeHref(locale, '/solutions') },
    { label: dict.nav.about, href: localeHref(locale, '/about') },
    { label: dict.nav.contact, href: localeHref(locale, '/contact') },
  ];

  return (
    <footer className="cv-auto">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand-name">
              <img src="/logo.svg" alt="ThermaCore Solutions brand mark" width={26} height={26} />
              <span>ThermaCore Solutions</span>
            </div>
            <p className="footer-brand-desc">{dict.footer.desc}</p>
          </div>

          <div className="footer-col">
            <h4>{dict.footer.productsTitle}</h4>
            <ul className="footer-links">
              {featuredProducts.map((p) => (
                <li key={p.slug}>
                  <Link href={localeHref(locale, `/products#${p.slug}`)}>{p.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>{dict.footer.companyTitle}</h4>
            <ul className="footer-links">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>{dict.footer.tradeTitle}</h4>
            <ul className="footer-links">
              {dict.footer.tradeItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>{dict.footer.contactTitle}</h4>
            <ul className="footer-links">
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </li>
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                <Link href={localeHref(locale, '/contact#rfq')}>{dict.nav.cta} →</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copy">{dict.footer.copy}</div>
          <div className="footer-copy">{dict.footer.imprintNote}</div>
        </div>
      </div>
    </footer>
  );
}
