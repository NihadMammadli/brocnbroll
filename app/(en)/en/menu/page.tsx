import { MenuPage } from '@/components/MenuPage';
import { Shell } from '@/components/Shell';
import { menuLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('en', 'menu');

export default function Page() {
  return (
    <Shell lang="en" page="menu">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(menuLd('en')) }} />
      <MenuPage lang="en" />
    </Shell>
  );
}
