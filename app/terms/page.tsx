import PageHero from '@/components/layout/PageHero';
import { routes } from '@/lib/routes';

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero title="Terms & Conditions" subtitle="The terms that govern purchases and use of Orange Commerce services." crumbs={[{ label: 'Home', href: routes.home }, { label: 'Terms' }]} />
      <section className="container mx-auto px-4 py-12 max-w-3xl text-gray leading-7">
        <p>By placing an order, you agree to our pricing, delivery, return, and warranty conditions.</p>
      </section>
    </main>
  );
}
