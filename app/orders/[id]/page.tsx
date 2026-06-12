import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '@/components/layout/PageHero';
import { getOrderById } from '@/lib/api/orders';
import { routeBuilders, routes } from '@/lib/routes';

interface Props {
  params: Promise<{ id: string }>;
}

export default async function OrderDetailsPage({ params }: Props) {
  const { id } = await params;

  try {
    const order = await getOrderById(id);
    return (
      <main className="min-h-screen bg-white">
        <PageHero title={`Order ${order.orderNumber}`} subtitle="Detailed order, payment, and shipping summary." crumbs={[{ label: 'Home', href: routes.home }, { label: 'Orders', href: routes.orders }, { label: 'Details' }]} />
        <section className="container mx-auto px-4 py-12 grid lg:grid-cols-3 gap-6">
          <article className="lg:col-span-2 p-6 rounded-3xl border">
            <h2 className="text-xl font-bold">Items</h2>
            <div className="mt-4 space-y-3">
              {order.items.map((item) => (
                <div key={item.productId} className="flex items-center justify-between p-4 rounded-xl bg-gray-50">
                  <p className="font-semibold">{item.productId}</p>
                  <p className="text-gray">x{item.quantity}</p>
                  <p className="font-bold">৳{item.unitPrice}</p>
                </div>
              ))}
            </div>
          </article>
          <aside className="p-6 rounded-3xl border space-y-2 h-fit">
            <p className="font-semibold">Status: <span className="text-primary">{order.status}</span></p>
            <p>Total: <span className="font-black text-xl text-primary">৳{order.total}</span></p>
            <p className="text-sm text-gray">Created: {new Date(order.createdAt).toLocaleString()}</p>
            <Link className="inline-block mt-3 text-primary font-bold" href={routeBuilders.trackOrderById(order.orderNumber)}>Track this order</Link>
          </aside>
        </section>
      </main>
    );
  } catch {
    notFound();
  }
}
