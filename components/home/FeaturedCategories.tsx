import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

const FeaturedCategories = () => {
  const categories = [
    {
      id: 'mobile',
      name: 'Mobile',
      desc: 'Latest Smartphones',
      image: '/images/banners/iphone-hero.png',
      span: 'row-span-2 col-span-2 md:col-span-1',
      bg: 'bg-primary/5',
      textColor: 'text-dark',
    },
    {
      id: 'laptop',
      name: 'Laptop',
      desc: 'Unleash Power',
      image: '/images/banners/mac-hero.png',
      span: 'col-span-2 md:col-span-2',
      bg: 'bg-[#FFF0E6]',
      textColor: 'text-dark',
    },
    {
      id: 'tablet',
      name: 'Tablet',
      desc: 'Creative Space',
      image: '/images/categories/tablet.png',
      span: 'col-span-2 md:col-span-1',
      bg: 'bg-gray-50',
      textColor: 'text-dark',
    },
    {
      id: 'smartwatch',
      name: 'Smart Watch',
      desc: 'Active Lifestyle',
      image: '/images/categories/watch.png',
      span: 'col-span-1 md:col-span-1',
      bg: 'bg-primary-light',
      textColor: 'text-primary',
    },
    {
      id: 'headphones',
      name: 'Headphones',
      desc: 'Pure Sound',
      image: '/images/categories/headphones.png',
      span: 'col-span-1 md:col-span-1',
      bg: 'bg-dark',
      textColor: 'text-white',
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <h2 className="text-3xl font-heading font-extrabold text-dark tracking-tight">
              Featured <span className="text-primary">Categories</span>
            </h2>
            <p className="text-gray text-sm font-medium mt-1">Handpicked technology for your modern lifestyle</p>
          </div>
          <Link href="/products" className="text-primary font-bold text-sm hover:underline flex items-center gap-1">
            EXPLORE ALL DEALS <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[160px] md:auto-rows-[220px]">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.id}`}
              className={`group relative overflow-hidden rounded-3xl ${cat.bg} ${
                cat.id === 'mobile' ? 'col-span-2 row-span-2 md:col-span-1' : 
                cat.id === 'laptop' ? 'col-span-2 md:col-span-2' : 
                'col-span-1'
              } transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10`}
            >
              <div className={`absolute top-6 left-6 z-10 ${cat.textColor}`}>
                <h3 className="text-xl md:text-2xl font-black uppercase tracking-tighter leading-none mb-1">
                  {cat.name}
                </h3>
                <p className="text-xs md:text-sm font-bold opacity-70 group-hover:opacity-100 transition-opacity">
                  {cat.desc}
                </p>
              </div>
              
              <div className="absolute inset-0 flex items-end justify-end p-4 md:p-6 group-hover:scale-110 transition-transform duration-700 ease-out pointer-events-none">
                <div className="relative w-4/5 h-3/4 md:w-3/4 md:h-3/4 mb-2 mr-2">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-contain object-right-bottom drop-shadow-[0_15px_30px_rgba(255,107,0,0.4)] group-hover:drop-shadow-[0_20px_40px_rgba(255,107,0,0.6)] transition-all duration-500 rounded-3xl"
                  />
                </div>
              </div>

              <div className="absolute bottom-6 left-6 bg-white/10 backdrop-blur-md rounded-full p-2 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${cat.bg === 'bg-dark' ? 'bg-primary text-white' : 'bg-primary text-white'}`}>
                  <ArrowUpRight size={18} />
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
