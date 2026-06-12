import Link from 'next/link';
import { routes } from '@/lib/routes';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white border rounded-3xl p-10 text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-primary">404</p>
        <h1 className="mt-2 text-3xl font-black text-dark">Page Not Found</h1>
        <p className="mt-2 text-gray">The page you are looking for does not exist or has moved.</p>
        <Link href={routes.home} className="inline-block mt-6 h-11 px-6 leading-[44px] rounded-xl bg-primary text-white font-bold">Back to Home</Link>
      </div>
    </main>
  );
}
