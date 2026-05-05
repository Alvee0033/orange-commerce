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
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-heading font-black text-dark tracking-tighter leading-none">
              {title}
            </h2>
            <div className="absolute -bottom-3 left-0 w-12 h-1 bg-primary rounded-full md:w-20" />
          </div>
          
          {tabs && (
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 md:pb-0">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
                    activeTab === tab 
                    ? 'bg-primary text-white shadow-md shadow-primary/20' 
                    : 'bg-muted text-gray hover:bg-primary-light hover:text-primary border border-transparent'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          )}

          <Link 
            href={viewAllLink}
            className="hidden md:flex items-center gap-2 text-primary font-bold text-sm hover:translate-x-1 transition-transform"
          >
            VIEW ALL <ChevronRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {filteredItems.slice(0, 10).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-8 flex justify-center md:hidden">
          <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary-light w-full max-w-sm font-bold">
            <Link href={viewAllLink}>View All Products</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
