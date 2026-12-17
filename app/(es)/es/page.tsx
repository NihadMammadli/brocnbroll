import { Home } from '@/components/Home';
import { Shell } from '@/components/Shell';
import { restaurantLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('es', 'home');

export default function Page() {
  return (
    <Shell lang="es" page="home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantLd('es')) }} />
      <Home lang="es" />
    </Shell>
  );
}
