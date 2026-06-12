import PageHero from '@/components/layout/PageHero';
import { routes } from '@/lib/routes';

export default function ShippingPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero title="Shipping & Delivery" subtitle="Delivery timelines and charges for standard and express shipping." crumbs={[{ label: 'Home', href: routes.home }, { label: 'Shipping' }]} />
      <section className="container mx-auto px-4 py-12 grid md:grid-cols-2 gap-6">
        <article className="p-6 rounded-3xl border"><h2 className="font-bold text-xl">Standard</h2><p className="mt-2 text-gray">2-5 business days. Free above ৳500 order value.</p></article>
        <article className="p-6 rounded-3xl border"><h2 className="font-bold text-xl">Express</h2><p className="mt-2 text-gray">1-2 business days for metro areas.</p></article>
      </section>
    </main>
  );
}
