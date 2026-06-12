import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

const FeaturedCategories = () => {
  const categories = [
    {
      id: 'mobile',
      name: 'Mobile',
      desc: 'Latest Flagships',
      image: '/images/banners/iphone-hero.png',
      bg: 'bg-gradient-to-br from-amber-50 to-orange-50/60 border-orange-100/50',
      textColor: 'text-zinc-900',
    },
    {
      id: 'laptop',
      name: 'Laptop',
      desc: 'Pro Productivity',
      image: '/images/banners/mac-hero.png',
      bg: 'bg-gradient-to-br from-zinc-50 via-zinc-100/40 to-orange-50/20 border-zinc-200/40',
      textColor: 'text-zinc-900',
    },
    {
      id: 'tablet',
      name: 'Tablet',
      desc: 'Creative Canvas',
      image: '/images/categories/tablet.png',
      bg: 'bg-gradient-to-br from-zinc-50 to-zinc-100/60 border-zinc-200/40',
      textColor: 'text-zinc-900',
    },
    {
      id: 'smartwatch',
      name: 'Smart Watch',
      desc: 'Active Living',
      image: '/images/categories/watch.png',
      bg: 'bg-gradient-to-br from-orange-50/50 to-orange-100/20 border-orange-100/30',
      textColor: 'text-primary',
    },
    {
      id: 'headphones',
      name: 'Audio Gear',
      desc: 'Studio Sound',
      image: '/images/categories/headphones.png',
      bg: 'bg-zinc-900 border-zinc-800',
      textColor: 'text-white',
    },
  ];

  return (
    <section className="py-10 bg-white border-b border-zinc-100">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 border-b border-zinc-100 pb-5">
          <div>
            <span className="text-[10px] font-black tracking-[0.25em] text-primary uppercase block mb-1">
              Top Deals
            </span>
            <h2 className="text-2xl md:text-4.5xl font-heading font-black text-zinc-900 tracking-tight leading-none">
              Featured <span className="text-primary italic">Collections</span>
            </h2>
          </div>
          <Link 
            href="/products" 
            className="flex items-center gap-1.5 text-zinc-900 hover:text-primary font-bold text-xs uppercase tracking-widest transition-colors"
          >
            EXPLORE ALL DEALS <ArrowUpRight size={14} className="stroke-[2.5]" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 auto-rows-[170px] md:auto-rows-[230px]">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.id}`}
              className={`group relative overflow-hidden rounded-3xl border ${cat.bg} ${
                cat.id === 'mobile' ? 'col-span-2 row-span-2 md:col-span-1' : 
                cat.id === 'laptop' ? 'col-span-2 md:col-span-2' : 
                'col-span-1'
              } transition-all duration-500 hover:shadow-xl hover:shadow-zinc-200/50 hover:-translate-y-0.5`}
            >
              <div className={`absolute top-6 left-6 z-10 ${cat.textColor}`}>
                <h3 className="text-lg md:text-xl font-heading font-black uppercase tracking-tight leading-none mb-1">
                  {cat.name}
                </h3>
                <p className="text-[9px] md:text-10px font-extrabold uppercase tracking-widest opacity-60 group-hover:opacity-100 transition-opacity">
                  {cat.desc}
                </p>
              </div>
              
              <div className="absolute inset-0 flex items-end justify-end p-4 md:p-6 group-hover:scale-105 transition-transform duration-700 ease-out pointer-events-none">
                <div className="relative w-4/5 h-3/4 md:w-3/4 md:h-3/4 mb-2 mr-2">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-contain object-right-bottom drop-shadow-[0_8px_20px_rgba(0,0,0,0.08)] group-hover:drop-shadow-[0_12px_28px_rgba(255,107,0,0.18)] transition-all duration-500"
                  />
                </div>
              </div>

              <div className="absolute bottom-6 left-6 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-300">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center bg-primary text-white shadow-md shadow-primary/10`}>
                  <ArrowUpRight size={16} className="stroke-[2.5]" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCategories;
