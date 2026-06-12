import { notFound } from 'next/navigation';
import PageHero from '@/components/layout/PageHero';
import { getBlogPostById } from '@/lib/api/content';
import { routes } from '@/lib/routes';

interface Props {
  params: Promise<{ id: string }>;
}

export default async function BlogDetailPage({ params }: Props) {
  const { id } = await params;

  try {
    const post = await getBlogPostById(id);
    return (
      <main className="min-h-screen bg-white">
        <PageHero title={post.title} subtitle={post.excerpt} crumbs={[{ label: 'Home', href: routes.home }, { label: 'Blog', href: routes.blog }, { label: 'Article' }]} />
        <article className="container mx-auto px-4 py-12 max-w-3xl">
          <p className="text-xs uppercase tracking-widest font-bold text-primary">{post.category}</p>
          <p className="text-sm text-gray mt-1">By {post.author} · {new Date(post.publishedAt).toLocaleDateString()}</p>
          <p className="mt-6 text-gray leading-8">{post.content}</p>
        </article>
      </main>
    );
  } catch {
    notFound();
  }
}
