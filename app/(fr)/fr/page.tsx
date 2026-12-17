import { Home } from '@/components/Home';
import { Shell } from '@/components/Shell';
import { restaurantLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('fr', 'home');

export default function Page() {
  return (
    <Shell lang="fr" page="home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantLd('fr')) }} />
      <Home lang="fr" />
    </Shell>
  );
}
