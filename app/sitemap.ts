import { execFileSync } from 'node:child_process';
import type { MetadataRoute } from 'next';
import { house, LANGS, menu, picture } from '@/content';
import { absolute, absoluteMedia } from '@/lib/paths';
import { alternates, PAGES, pagePath } from '@/lib/seo';

export const dynamic = 'force-static';

/** When the site last really changed. A date that moves with every build is one Google learns to ignore. */
const changed = () => {
  try {
    return execFileSync('git', ['log', '-1', '--format=%cI', '--', 'content', 'components', 'app', 'public'], { encoding: 'utf8' }).trim() || undefined;
  } catch {
    return undefined;
  }
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = changed();
  return PAGES.flatMap((page) =>
    LANGS.map((l) => {
      const dishes = menu(l).flatMap((s) => s.dishes);
      const shown = page === 'home' ? [picture('room-wide'), ...house(l).map((h) => h.picture), ...dishes.map((d) => d.picture)] : dishes.map((d) => d.picture);
      const images = [...new Set(shown.filter((p) => p !== null).map((p) => (/^https/.test(p.src) ? p.src : absoluteMedia(p.src.split('/').at(-1)!))))];
      return { url: absolute(pagePath(l, page)), lastModified, alternates: { languages: alternates(page) }, images };
    }),
  );
}
