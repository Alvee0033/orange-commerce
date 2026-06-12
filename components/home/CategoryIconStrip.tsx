import React from 'react';
import Link from 'next/link';
import { 
  Smartphone, 
  Laptop, 
  Tablet, 
  Watch, 
  Headphones, 
  Camera, 
  Gamepad2, 
  Cable, 
  Speaker, 
  Tv,
  ChevronRight
} from 'lucide-react';
import categories from '@/data/categories.json';

const iconMap: Record<string, React.ElementType> = {
  Smartphone,
  Laptop,
  Tablet,
  Watch,
  Headphones,
  Camera,
  Gamepad2,
  Cable,
  Speaker,
  Tv,
};

const CategoryIconStrip = () => {
  return (
    <section className="py-6 bg-zinc-50/50 border-y border-zinc-100/80">
      <div className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-6 border-b border-zinc-100 pb-3">
          <div>
            <span className="text-[9px] font-black tracking-[0.25em] text-primary uppercase block">
              Browse Collections
            </span>
            <h2 className="text-xl md:text-2xl font-heading font-black text-zinc-900 tracking-tight leading-none mt-0.5">
              Shop by <span className="text-primary italic">Category</span>
            </h2>
          </div>
          <Link 
            href="/products" 
            className="flex items-center gap-1 text-zinc-900 hover:text-primary font-bold text-[10px] uppercase tracking-widest transition-colors"
          >
            VIEW ALL <ChevronRight size={12} className="stroke-[2.5]" />
          </Link>
        </div>

        {/* Scrollable Layout on Mobile, Grid on Desktop/Tablet without scroll */}
        <div className="flex overflow-x-auto md:overflow-x-visible no-scrollbar gap-3 md:grid md:grid-cols-10 md:gap-4 lg:gap-5 pb-3 md:pb-0">
          {categories.map((cat) => {
            const IconComponent = iconMap[cat.icon] || Smartphone;
            return (
              <Link
                key={cat.id}
                href={`/products?category=${cat.id}`}
                className="group flex flex-col items-center gap-2 min-w-[70px] md:min-w-0"
              >
                <div className="relative">
                  {/* Refined Glow Overlay */}
                  <div className="absolute inset-0 bg-primary/10 rounded-[1.25rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Icon Container - Sleek Physical Card style */}
                  <div className="relative w-14 h-14 md:w-16 md:h-16 rounded-[1.25rem] bg-gradient-to-b from-white to-zinc-50 border border-zinc-200/50 flex items-center justify-center transition-all duration-300 ease-out group-hover:bg-white group-hover:border-primary/20 group-hover:shadow-[0_10px_20px_-8px_rgba(255,107,0,0.2)] group-hover:-translate-y-0.5 active:scale-95">
                    <IconComponent 
                      size={20} 
                      className="text-zinc-800 transition-all duration-300 group-hover:text-primary group-hover:scale-110 md:w-[22px] md:h-[22px]" 
                      strokeWidth={1.8}
                    />
                  </div>
                </div>
                
                <span className="text-[9px] md:text-10px font-extrabold text-zinc-500 group-hover:text-primary transition-colors text-center uppercase tracking-widest leading-none line-clamp-1">
                  {cat.name}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoryIconStrip;

