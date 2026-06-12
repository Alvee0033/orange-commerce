import Link from 'next/link';
import PageHero from '@/components/layout/PageHero';
import { getBlogPosts } from '@/lib/api/content';
import { routeBuilders, routes } from '@/lib/routes';

export default async function BlogPage() {
  let posts: Awaited<ReturnType<typeof getBlogPosts>> = [];
  let error = '';

  try {
    posts = await getBlogPosts();
  } catch {
    error = 'Blog posts are temporarily unavailable.';
  }

  return (
    <main className="min-h-screen bg-white">
      <PageHero title="Latest News" subtitle="Guides, buying tips, and electronics trend breakdowns from Orange editorial." crumbs={[{ label: 'Home', href: routes.home }, { label: 'Blog' }]} />
      <section className="container mx-auto px-4 py-12">
        {error ? <p className="text-red-600 font-semibold">{error}</p> : null}
        <div className="grid md:grid-cols-2 gap-6">
          {posts.map((post) => (
            <Link key={post.id} href={routeBuilders.blogDetail(post.id)} className="p-6 rounded-3xl border hover:border-primary transition-colors">
              <p className="text-xs uppercase tracking-widest font-bold text-primary">{post.category}</p>
              <h2 className="mt-2 text-2xl font-bold text-dark">{post.title}</h2>
              <p className="mt-2 text-gray">{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
