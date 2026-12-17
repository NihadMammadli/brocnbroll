import { MenuPage } from '@/components/MenuPage';
import { Shell } from '@/components/Shell';
import { menuLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('es', 'menu');

export default function Page() {
  return (
    <Shell lang="es" page="menu">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(menuLd('es')) }} />
      <MenuPage lang="es" />
    </Shell>
  );
}
