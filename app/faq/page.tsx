import PageHero from '@/components/layout/PageHero';
import { routes } from '@/lib/routes';

const faqs = [
  { q: 'How do I track my order?', a: 'Use the Track Order page with your order or tracking number.' },
  { q: 'Do you provide warranty?', a: 'Yes. Warranty details are listed on each product page.' },
  { q: 'Can I pay on delivery?', a: 'Cash on delivery depends on location and order value.' },
];

export default function FaqPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero title="Frequently Asked Questions" subtitle="Quick answers to the most common customer questions." crumbs={[{ label: 'Home', href: routes.home }, { label: 'FAQ' }]} />
      <section className="container mx-auto px-4 py-12 space-y-4 max-w-3xl">
        {faqs.map((item) => (
          <article key={item.q} className="p-6 rounded-3xl border">
            <h2 className="font-bold text-lg">{item.q}</h2>
            <p className="text-gray mt-2">{item.a}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
