import { Home } from '@/components/Home';
import { Shell } from '@/components/Shell';
import { restaurantLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('en', 'home');

export default function Page() {
  return (
    <Shell lang="en" page="home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantLd('en')) }} />
      <Home lang="en" />
    </Shell>
  );
}
