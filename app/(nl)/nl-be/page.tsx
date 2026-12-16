import { Home } from '@/components/Home';
import { Shell } from '@/components/Shell';
import { restaurantLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('nl', 'home');

export default function Page() {
  return (
    <Shell lang="nl" page="home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantLd('nl')) }} />
      <Home lang="nl" />
    </Shell>
  );
}
