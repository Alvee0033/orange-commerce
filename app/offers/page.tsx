import PageHero from '@/components/layout/PageHero';
import { getOffers } from '@/lib/api/promotions';
import { routes } from '@/lib/routes';

export default async function OffersPage() {
  let offers: Awaited<ReturnType<typeof getOffers>> = [];
  let error = '';

  try {
    offers = await getOffers();
  } catch {
    error = 'Offers are temporarily unavailable.';
  }

  return (
    <main className="min-h-screen bg-white">
      <PageHero title="Special Offers" subtitle="Save more with active promo codes and seasonal campaigns." crumbs={[{ label: 'Home', href: routes.home }, { label: 'Offers' }]} />
      <section className="container mx-auto px-4 py-12">
        {error ? <p className="text-red-600 font-semibold">{error}</p> : null}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {offers.map((offer) => (
            <article key={offer.code} className="p-6 rounded-3xl border bg-gray-50">
              <p className="text-xs uppercase tracking-widest font-bold text-primary">Code</p>
              <h2 className="text-2xl font-black text-dark mt-1">{offer.code}</h2>
              <p className="mt-2 text-gray">{offer.type === 'percentage' ? `${offer.value}% OFF` : `৳${offer.value} OFF`}</p>
              <p className="mt-1 text-sm text-gray">Min order: ৳{offer.minOrderAmount}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
