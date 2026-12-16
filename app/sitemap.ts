import type { MetadataRoute } from 'next';
import { LANGS, LOCALE } from '@/content';
import { absolute } from '@/lib/paths';
import { pagePath } from '@/lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return (['home', 'menu'] as const).flatMap((page) =>
    LANGS.map((l) => ({
      url: absolute(pagePath(l, page)),
      changeFrequency: 'monthly' as const,
      priority: page === 'home' ? 1 : 0.8,
      alternates: { languages: Object.fromEntries(LANGS.map((x) => [LOCALE[x], absolute(pagePath(x, page))])) },
    })),
  );
}
