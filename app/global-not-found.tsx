import { Page } from '@/components/Page';
import { Shell } from '@/components/Shell';
import { asset } from '@/lib/paths';
import { words } from '@/content';
import './globals.css';

const t = words('en');
export const metadata = { title: `${t('a11y.notFound')} | ${t('brand.name')}`, robots: { index: false } };

export default function NotFound() {
  return (
    <Shell lang="en" page="none">
      <div className="lost">
        <h1>{t('a11y.notFound')}</h1>
        <a className="btn" href={asset('/')}>
          {t('a11y.notFoundButton')}
        </a>
        <Page />
      </div>
    </Shell>
  );
}
