import Link from 'next/link';
import data from '@/data/products.json';
import PageHero from '@/components/layout/PageHero';
import { routeBuilders, routes } from '@/lib/routes';

export default function FlashSalePage() {
  const products = data.slice(0, 8);

  return (
    <main className="min-h-screen bg-white">
      <PageHero title="Flash Sale" subtitle="Limited-time deals on top gadgets. Quantities are limited." crumbs={[{ label: 'Home', href: routes.home }, { label: 'Flash Sale' }]} />
      <section className="container mx-auto px-4 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {products.map((product) => (
          <Link key={product.id} href={routeBuilders.productDetail(product.id)} className="p-5 rounded-3xl border hover:border-primary transition-colors">
            <h2 className="font-bold text-dark">{product.name}</h2>
            <p className="text-primary font-black mt-2">৳{product.price}</p>
          </Link>
        ))}
      </section>
    </main>
  );
}
