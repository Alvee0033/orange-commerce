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
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-heading font-extrabold text-dark tracking-tight">
              Shop by <span className="text-primary">Category</span>
            </h2>
          </div>
          <Link 
            href="/products" 
            className="flex items-center gap-2 text-primary font-bold text-sm hover:opacity-80 transition-opacity"
          >
            VIEW ALL <ChevronRight size={18} />
          </Link>
        </div>

        {/* Grid Layout: Rearranges itself based on screen size */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-10 gap-4 md:gap-6">
          {categories.map((cat) => {
            const IconComponent = iconMap[cat.icon] || Smartphone;
            return (
              <Link
                key={cat.id}
                href={`/products?category=${cat.id}`}
                className="group flex flex-col items-center gap-2"
              >
                <div className="relative">
                  {/* Subtle Glow Effect on Hover */}
                  <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Icon Container - Simplified */}
                  <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-orange-50/50 border border-primary/5 flex items-center justify-center transition-all duration-300 group-hover:bg-white group-hover:border-primary/20 group-hover:shadow-[0_0_20px_rgba(255,107,0,0.15)]">
                    <IconComponent 
                      size={28} 
                      className="text-primary" 
                      strokeWidth={2}
                    />
                  </div>
                </div>
                
                <span className="text-[10px] md:text-xs font-bold text-gray-500 group-hover:text-primary transition-colors text-center uppercase tracking-wider line-clamp-1">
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

