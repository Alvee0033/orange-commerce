import PageHero from '@/components/layout/PageHero';
import { routes } from '@/lib/routes';

export default function ReturnsPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero title="Returns & Refund" subtitle="Simple return policy with transparent eligibility and refund timelines." crumbs={[{ label: 'Home', href: routes.home }, { label: 'Returns' }]} />
      <section className="container mx-auto px-4 py-12 space-y-4 max-w-3xl">
        <div className="p-6 rounded-3xl border"><h2 className="font-bold">Return Window</h2><p className="text-gray mt-2">Returns accepted within 7 days for unused products with full packaging.</p></div>
        <div className="p-6 rounded-3xl border"><h2 className="font-bold">Refund Timing</h2><p className="text-gray mt-2">Refunds are processed in 3-7 business days after item inspection.</p></div>
      </section>
    </main>
  );
}
