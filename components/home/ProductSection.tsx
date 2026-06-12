"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProductCard from '@/components/product/ProductCard';

interface ProductSectionProps {
  title: string;
  items: any[];
  tabs?: string[];
  viewAllLink: string;
}

const ProductSection = ({ title, items, tabs, viewAllLink }: ProductSectionProps) => {
  const [activeTab, setActiveTab] = useState(tabs ? tabs[0] : null);

  const filteredItems = activeTab && activeTab !== 'All'
    ? items.filter(item => item.brand === activeTab)
    : items;

  return (
    <section className="py-8 bg-white border-b border-zinc-100">
      <div className="container mx-auto px-4">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 border-b border-zinc-100 pb-5">
          <div className="space-y-1">
            <span className="text-[10px] font-black tracking-[0.25em] text-primary uppercase block">
              Trending Tech
            </span>
            <h2 className="text-2xl md:text-4xl font-heading font-black text-zinc-900 tracking-tight leading-none">
              {title}
            </h2>
          </div>
          
          <div className="flex flex-wrap items-center gap-4">
            {tabs && (
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 whitespace-nowrap ${
                      activeTab === tab 
                      ? 'bg-primary text-white shadow-md shadow-primary/10 border border-primary' 
                      : 'bg-zinc-50/80 border border-zinc-200/50 text-zinc-500 hover:text-zinc-950 hover:bg-white hover:border-zinc-300'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            )}

            <Link 
              href={viewAllLink}
              className="hidden md:inline-flex items-center gap-1.5 text-zinc-900 hover:text-primary font-bold text-xs uppercase tracking-widest transition-colors ml-2"
            >
              VIEW ALL <ChevronRight size={14} className="stroke-[2.5]" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3.5">
          {filteredItems.slice(0, 12).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-8 flex justify-center md:hidden">
          <Button asChild variant="outline" className="border-zinc-300 hover:border-primary text-zinc-700 hover:text-primary hover:bg-orange-50 w-full max-w-sm font-bold text-xs uppercase tracking-wider rounded-xl">
            <Link href={viewAllLink}>View All Products</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
