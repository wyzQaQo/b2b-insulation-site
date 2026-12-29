'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { LOCALES, LOCALE_META, localeHref, type Locale } from '@/lib/i18n';
import { getDictionary } from '@/data/content';

interface NavbarProps {
  locale: Locale;
}

/**
 * 根据当前路径剥离语言前缀，返回页面相对路径（如 ''、'/products'），用于语言切换器保持同页切换。
 */
function stripLocalePrefix(pathname: string): string {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  const match = normalized.match(/^\/(de|fr|nl)(\/.*)?$/);
  if (match) {
    return match[2] || '/';
  }
  return normalized;
}

/**
 * 顶部导航栏与多语言切换器（仅 en / de / fr / nl，严格无 zh）。
 */
export default function Navbar({ locale }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname() || '/';
  const dict = getDictionary(locale);
  const currentBasePath = stripLocalePrefix(pathname);

  const links = [
    { name: dict.nav.products, path: '/products' },
    { name: dict.nav.industries, path: '/industries' },
    { name: dict.nav.solutions, path: '/solutions' },
    { name: dict.nav.about, path: '/about' },
    { name: dict.nav.contact, path: '/contact' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav id="nav" className={scrolled ? 'scrolled' : undefined}>
        <div className="container">
          <div className="nav-inner">
            <Link href={localeHref(locale, '')} className="nav-logo">
              <img src="/logo.svg" alt="ThermaCore Solutions 100Thermal logo" width={28} height={28} />
              <span>ThermaCore</span>
            </Link>

            <ul className="nav-links">
              {links.map((l) => {
                const target = localeHref(locale, l.path);
                const isActive = currentBasePath === l.path;
                return (
                  <li key={l.path}>
                    <Link href={target} aria-current={isActive ? 'page' : undefined}>
                      {l.name}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="nav-actions">
              <div className="lang-switcher" role="navigation" aria-label={dict.nav.langLabel}>
                {LOCALES.map((code) => (
                  <Link
                    key={code}
                    href={localeHref(code, currentBasePath === '/' ? '' : currentBasePath)}
                    hrefLang={code}
                    className={`lang-pill ${code === locale ? 'active' : ''}`}
                    aria-current={code === locale ? 'true' : undefined}
                    title={LOCALE_META[code].nativeName}
                  >
                    {LOCALE_META[code].label}
                  </Link>
                ))}
              </div>

              <Link href={localeHref(locale, '/contact')} className="nav-cta">
                {dict.nav.cta}
              </Link>

              <button
                type="button"
                className="nav-toggle"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={dict.nav.menuLabel}
                onClick={() => setOpen((o) => !o)}
              >
                <span className={`nav-toggle-bar ${open ? 'open' : ''}`} />
                <span className={`nav-toggle-bar ${open ? 'open' : ''}`} />
                <span className={`nav-toggle-bar ${open ? 'open' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div id="mobile-menu" className={`mobile-menu ${open ? 'open' : ''}`} hidden={!open}>
        {links.map((l) => (
          <Link key={l.path} href={localeHref(locale, l.path)} onClick={() => setOpen(false)}>
            {l.name}
          </Link>
        ))}
        <Link
          href={localeHref(locale, '/contact')}
          className="btn-quote"
          onClick={() => setOpen(false)}
        >
          {dict.nav.cta}
        </Link>
      </div>
    </>
  );
}
