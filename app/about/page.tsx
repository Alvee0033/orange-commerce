import PageHero from '@/components/layout/PageHero';
import { routes } from '@/lib/routes';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero title="About Orange Commerce" subtitle="We build a fast, trusted electronics buying experience with transparent pricing and delivery." crumbs={[{ label: 'Home', href: routes.home }, { label: 'About' }]} />
      <section className="container mx-auto px-4 py-12 grid md:grid-cols-3 gap-6">
        {['Trusted Electronics', 'Nationwide Delivery', 'Real Human Support'].map((item) => (
          <article key={item} className="p-6 rounded-3xl border bg-gray-50">
            <h2 className="font-bold text-dark text-xl">{item}</h2>
            <p className="mt-2 text-sm text-gray">We focus on clarity in specs, warranty, and support so customers buy with confidence.</p>
          </article>
        ))}
      </section>
    </main>
  );
}
