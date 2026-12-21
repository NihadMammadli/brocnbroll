import type { MetadataRoute } from 'next';
import { DEFAULT, LOCALE, words } from '@/content';
import { asset } from '@/lib/paths';

export const dynamic = 'force-static';

/** For whoever puts the restaurant on their home screen. */
export default function manifest(): MetadataRoute.Manifest {
  const t = words(DEFAULT);
  return {
    name: `${t('brand.name')} | ${t('brand.line')}`,
    short_name: t('brand.name'),
    description: t('seo.homeText'),
    lang: LOCALE[DEFAULT],
    start_url: asset('/'),
    scope: asset('/'),
    display: 'browser',
    background_color: '#4b1213',
    theme_color: '#4b1213',
    icons: [
      { src: asset('/icon-192.png'), sizes: '192x192', type: 'image/png' },
      { src: asset('/icon-512.png'), sizes: '512x512', type: 'image/png' },
      { src: asset('/icon-maskable.png'), sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
