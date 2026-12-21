import { Shell } from '@/components/Shell';
import { asset } from '@/lib/paths';
import { DEFAULT, words } from '@/content';
import './globals.css';

const t = words(DEFAULT);
export const metadata = { title: `${t('a11y.notFound')} | ${t('brand.name')}`, robots: { index: false } };

export default function NotFound() {
  return (
    <Shell lang={DEFAULT} page="none">
      <div className="lost">
        <h1 className="display display--xl">{t('a11y.notFound')}</h1>
        <a className="oval" href={asset('/')}>
          <span>{t('a11y.notFoundButton')}</span>
        </a>
      </div>
    </Shell>
  );
}
