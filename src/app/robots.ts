import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/i18n';

/**
 * 放行常规搜索引擎与 AI 检索/引用爬虫（含 OAI-SearchBot、PerplexityBot、Claude-SearchBot、MistralAI）。
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
      {
        userAgent: 'OAI-SearchBot',
        allow: '/',
      },
      {
        userAgent: 'PerplexityBot',
        allow: '/',
      },
      {
        userAgent: 'Claude-SearchBot',
        allow: '/',
      },
      {
        userAgent: 'MistralAI-User',
        allow: '/',
      },
      {
        userAgent: 'MistralAI-Index',
        allow: '/',
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
