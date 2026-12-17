import { MenuPage } from '@/components/MenuPage';
import { Shell } from '@/components/Shell';
import { menuLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('fr', 'menu');

export default function Page() {
  return (
    <Shell lang="fr" page="menu">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(menuLd('fr')) }} />
      <MenuPage lang="fr" />
    </Shell>
  );
}
