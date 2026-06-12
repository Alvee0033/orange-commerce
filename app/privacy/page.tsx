import PageHero from '@/components/layout/PageHero';
import { routes } from '@/lib/routes';

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero title="Privacy Policy" subtitle="How Orange Commerce collects, stores, and uses customer data." crumbs={[{ label: 'Home', href: routes.home }, { label: 'Privacy' }]} />
      <section className="container mx-auto px-4 py-12 max-w-3xl text-gray leading-7">
        <p>We collect only the data required to process orders, provide support, and improve service quality.</p>
      </section>
    </main>
  );
}
