import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  title: string;
  subtitle: string;
  crumbs: Crumb[];
}

export default function PageHero({ title, subtitle, crumbs }: PageHeroProps) {
  return (
    <section className="bg-gradient-to-b from-primary/10 via-white to-white border-b border-primary/10">
      <div className="container mx-auto px-4 py-10 md:py-14">
        <nav className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray">
          {crumbs.map((crumb, index) => (
            <div key={`${crumb.label}-${index}`} className="flex items-center gap-2">
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-primary transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-primary">{crumb.label}</span>
              )}
              {index < crumbs.length - 1 ? <ChevronRight size={12} /> : null}
            </div>
          ))}
        </nav>

        <h1 className="mt-4 text-3xl md:text-5xl font-heading font-extrabold tracking-tight text-dark">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm md:text-base text-gray font-medium">{subtitle}</p>
      </div>
    </section>
  );
}
