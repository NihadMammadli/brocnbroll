import { MenuPage } from '@/components/MenuPage';
import { Shell } from '@/components/Shell';
import { menuLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('nl', 'menu');

export default function Page() {
  return (
    <Shell lang="nl" page="menu">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(menuLd('nl')) }} />
      <MenuPage lang="nl" />
    </Shell>
  );
}
