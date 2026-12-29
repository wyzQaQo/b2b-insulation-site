import type { MetadataRoute } from 'next';
import { LOCALES, absoluteUrl } from '@/lib/i18n';

const ROUTE_PATHS = ['', '/products', '/industries', '/solutions', '/about', '/contact'] as const;

/**
 * 生成完整多语言站点地图（en 根路径 + de/fr/nl，严格排除 zh）。
 * 注意：hreflang 采用服务端 HTML <link rel="alternate"> 单载体输出，避免多载体重复维护。
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of LOCALES) {
    for (const route of ROUTE_PATHS) {
      entries.push({
        url: absoluteUrl(locale, route),
        lastModified,
        changeFrequency: route === '' || route === '/products' ? 'weekly' : 'monthly',
        priority: route === '' ? (locale === 'en' ? 1.0 : 0.9) : 0.8,
      });
    }
  }

  return entries;
}
