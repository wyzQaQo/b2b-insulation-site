/**
 * 多语言路由与区域工具（严禁包含 zh，仅面向海外目标市场：en、de、fr、nl）。
 */

export const LOCALES = ['en', 'de', 'fr', 'nl'] as const;
export const NON_DEFAULT_LOCALES = ['de', 'fr', 'nl'] as const;

export type Locale = (typeof LOCALES)[number];
export type NonDefaultLocale = (typeof NON_DEFAULT_LOCALES)[number];

export const SITE_URL = 'https://100thermal.com';
export const CONTACT_EMAIL = 'sales@100thermal.com';
export const WHATSAPP_DISPLAY = '+1 (786) 408-2951';
export const WHATSAPP_URL = 'https://wa.me/17864082951';
export const PHONE_HREF = 'tel:+17864082951';

export const LOCALE_META: Record<
  Locale,
  { code: Locale; label: string; nativeName: string; ogLocale: string }
> = {
  en: { code: 'en', label: 'EN', nativeName: 'English', ogLocale: 'en_US' },
  de: { code: 'de', label: 'DE', nativeName: 'Deutsch', ogLocale: 'de_DE' },
  fr: { code: 'fr', label: 'FR', nativeName: 'Français', ogLocale: 'fr_FR' },
  nl: { code: 'nl', label: 'NL', nativeName: 'Nederlands', ogLocale: 'nl_NL' },
};

/**
 * 校验动态路由参数是否为受支持的非默认海外语种（de/fr/nl），用于拒绝 /zh 等无效路径并返回 404。
 */
export function isNonDefaultLocale(value: string): value is NonDefaultLocale {
  return (NON_DEFAULT_LOCALES as readonly string[]).includes(value);
}

/**
 * 规范化站内路径并保持 trailingSlash 一致。
 * @param locale 当前语言
 * @param pagePath 页面相对路径，例如 ''、'/products'、'/contact' 或带锚点 '/products#slug'
 */
export function localeHref(locale: Locale, pagePath: string): string {
  const [rawPath, hash] = pagePath.split('#');
  const clean = rawPath.replace(/^\/+|\/+$/g, '');
  let base: string;
  if (locale === 'en') {
    base = clean ? `/${clean}/` : '/';
  } else {
    base = clean ? `/${locale}/${clean}/` : `/${locale}/`;
  }
  return hash ? `${base}#${hash}` : base;
}

/**
 * 生成绝对 HTTPS 规范 URL，供 canonical、hreflang、OpenGraph 与 sitemap 共用。
 */
export function absoluteUrl(locale: Locale, pagePath: string): string {
  return `${SITE_URL}${localeHref(locale, pagePath)}`;
}

/**
 * 按当前市场 CLDR 规范格式化数字（de/nl 点千分位、fr 窄不换行空格、en 逗号千分位）。
 */
export function formatMarketNumber(locale: Locale, value: number, decimals = 0): string {
  const fixed = value.toFixed(decimals);
  const [intPart, decPart] = fixed.split('.');
  if (locale === 'en') {
    const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return decPart !== undefined ? `${grouped}.${decPart}` : grouped;
  }
  if (locale === 'fr') {
    const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '\u202F');
    return decPart !== undefined ? `${grouped},${decPart}` : grouped;
  }
  // de 与 nl 均使用点作千分位、逗号作小数点
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return decPart !== undefined ? `${grouped},${decPart}` : grouped;
}
