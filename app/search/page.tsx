"use client";

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import products from '@/data/products.json';
import ProductCard from '@/components/product/ProductCard';
import { Search as SearchIcon } from 'lucide-react';

const SearchResultsContent = () => {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  
  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(query.toLowerCase()) || 
    p.category.toLowerCase().includes(query.toLowerCase()) ||
    p.brand.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
        <h1 className="text-3xl font-heading font-extrabold text-dark tracking-tight">
          Search Results for <span className="text-primary">"{query}"</span>
        </h1>
        <p className="font-bold text-gray uppercase tracking-widest text-sm bg-muted px-4 py-2 rounded-full">
          {filteredProducts.length} items found
        </p>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="py-20 text-center bg-white rounded-2xl border border-dashed">
          <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
            <SearchIcon className="text-gray-400" size={32} />
          </div>
          <h2 className="text-2xl font-bold text-dark italic">"Oops! We couldn't find anything matching your search."</h2>
          <p className="text-gray mt-2 max-w-md mx-auto">Please check for typos or try using more general search terms like 'iPhone', 'Laptop', or 'Headphones'.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="container mx-auto p-4">Searching...</div>}>
      <SearchResultsContent />
    </Suspense>
  );
}
