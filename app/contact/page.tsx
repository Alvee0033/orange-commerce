import PageHero from '@/components/layout/PageHero';
import { routes } from '@/lib/routes';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero title="Contact Us" subtitle="Questions about orders, products, or warranties? Reach out and we will help quickly." crumbs={[{ label: 'Home', href: routes.home }, { label: 'Contact' }]} />
      <section className="container mx-auto px-4 py-12 max-w-3xl grid gap-4">
        <div className="p-6 rounded-3xl border"><p className="font-bold">Phone: +880 1234 567890</p><p className="text-gray">Daily 9:00 AM - 11:00 PM</p></div>
        <div className="p-6 rounded-3xl border"><p className="font-bold">Email: support@orange-commerce.com</p><p className="text-gray">Response within 24 hours</p></div>
        <div className="p-6 rounded-3xl border"><p className="font-bold">Store: Bashundhara City, Dhaka</p><p className="text-gray">Walk-in support and pickup available</p></div>
      </section>
    </main>
  );
}
