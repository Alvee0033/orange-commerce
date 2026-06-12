"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { LayoutGrid, List, Filter, ChevronDown } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import products from '@/data/products.json';
import categories from '@/data/categories.json';
import brands from '@/data/brands.json';
import ProductCard from '@/components/product/ProductCard';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from '@/components/ui/sheet';

const FilterSection = ({ 
  priceRange, 
  setPriceRange, 
  categoryParam, 
  selectedBrands, 
  toggleBrand 
}: any) => (
  <div>
    <h3 className="text-xl font-bold text-dark mb-4 pb-2 border-b-2 border-primary w-fit">Filters</h3>
    
    {/* Price Filter */}
    <div className="space-y-4 mb-8">
      <h4 className="font-bold text-sm uppercase tracking-wider text-gray">Price Range</h4>
      <Slider
        defaultValue={[0, 200000]}
        max={200000}
        step={1000}
        value={priceRange}
        onValueChange={(val) => setPriceRange(val as number[])}
        className="py-4"
      />
      <div className="flex items-center justify-between text-sm font-bold">
        <span>৳{priceRange[0].toLocaleString()}</span>
        <span>৳{priceRange[1].toLocaleString()}</span>
      </div>
    </div>

    {/* Category Filter */}
    <div className="space-y-4 mb-8">
      <h4 className="font-bold text-sm uppercase tracking-wider text-gray">Categories</h4>
      <div className="space-y-2">
        {categories.map(cat => (
          <div key={cat.id} className="flex items-center justify-between group cursor-pointer">
            <span className={`text-sm ${categoryParam === cat.id ? 'text-primary font-bold' : 'text-gray group-hover:text-primary'}`}>
              {cat.name}
            </span>
            <span className="text-[10px] bg-muted px-2 py-0.5 rounded-full text-gray-500">
              {products.filter(p => p.category.toLowerCase() === cat.id.toLowerCase()).length}
            </span>
          </div>
        ))}
      </div>
    </div>

    {/* Brand Filter */}
    <div className="space-y-4">
      <h4 className="font-bold text-sm uppercase tracking-wider text-gray">Brands</h4>
      <div className="space-y-3">
        {brands.slice(0, 8).map(brand => (
          <div key={brand.id} className="flex items-center space-x-2">
            <Checkbox 
              id={brand.id} 
              checked={selectedBrands.includes(brand.name)}
              onCheckedChange={() => toggleBrand(brand.name)}
            />
            <Label htmlFor={brand.id} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer">
              {brand.name}
            </Label>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const ProductListContent = () => {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');
  
  const [loading, setLoading] = useState(true);
  const [priceRange, setPriceRange] = useState([0, 200000]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('latest');
  const [filteredProducts, setFilteredProducts] = useState(products);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      let filtered = [...products];

      if (categoryParam) {
        filtered = filtered.filter(p => p.category.toLowerCase() === categoryParam.toLowerCase());
      }

      if (selectedBrands.length > 0) {
        filtered = filtered.filter(p => selectedBrands.includes(p.brand));
      }

      filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

      if (sortBy === 'price-low') filtered.sort((a, b) => a.price - b.price);
      if (sortBy === 'price-high') filtered.sort((a, b) => b.price - a.price);
      if (sortBy === 'popular') filtered.sort((a, b) => Number(b.rating) - Number(a.rating));

      setFilteredProducts(filtered);
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [categoryParam, selectedBrands, priceRange, sortBy]);

  const toggleBrand = (brandId: string) => {
    setSelectedBrands(prev => 
      prev.includes(brandId) ? prev.filter(b => b !== brandId) : [...prev, brandId]
    );
  };

  return (
    <div className="container mx-auto px-4 py-4">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block w-64 flex-shrink-0 space-y-8 sticky top-24 self-start">
          <FilterSection 
            priceRange={priceRange} 
            setPriceRange={setPriceRange}
            categoryParam={categoryParam}
            selectedBrands={selectedBrands}
            toggleBrand={toggleBrand}
          />
        </aside>

        {/* Product Grid */}
        <main className="flex-grow">
          {/* Toolbar */}
          <div className="bg-white p-4 rounded-xl border flex flex-row items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              <Sheet>
                <SheetTrigger render={<Button variant="outline" size="icon" className="lg:hidden border-primary text-primary" />}>
                  <Filter size={20} />
                </SheetTrigger>
                <SheetContent side="left" className="w-[300px] p-8 border-none bg-white">
                  <SheetHeader className="mb-8">
                    <SheetTitle className="text-2xl font-black text-dark">Filter Products</SheetTitle>
                  </SheetHeader>
                  <div className="overflow-y-auto max-h-[75vh] pr-2 scrollbar-thin">
                    <FilterSection 
                      priceRange={priceRange} 
                      setPriceRange={setPriceRange}
                      categoryParam={categoryParam}
                      selectedBrands={selectedBrands}
                      toggleBrand={toggleBrand}
                    />
                  </div>
                </SheetContent>
              </Sheet>
              
              <h2 className="text-sm md:text-lg font-bold text-dark italic leading-none">
                 {filteredProducts.length} results
                 {categoryParam && <span className="text-primary not-italic hidden sm:inline"> for "{categoryParam}"</span>}
              </h2>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-gray font-medium hidden sm:inline">Sort by:</span>
                <select 
                  className="bg-muted border-none rounded-md px-3 py-1.5 font-bold text-dark text-xs md:text-sm outline-none focus:ring-1 focus:ring-primary"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="latest">Latest Arrivals</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="popular">Popularity</option>
                </select>
              </div>
              <div className="hidden md:flex items-center border rounded-md overflow-hidden">
                <button className="p-2 bg-primary text-white"><LayoutGrid size={18} /></button>
                <button className="p-2 hover:bg-muted text-gray transition-colors"><List size={18} /></button>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3.5">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="h-48 rounded-xl w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="py-20 text-center">
              <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Filter className="text-gray-400" size={32} />
              </div>
              <h3 className="text-xl font-bold text-dark">No products found</h3>
              <p className="text-gray mt-2">Try adjusting your filters to find what you're looking for.</p>
              <Button 
                variant="outline" 
                className="mt-6 border-primary text-primary"
                onClick={() => {
                  setSelectedBrands([]);
                  setPriceRange([0, 200000]);
                }}
              >
                Clear All Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3.5">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {filteredProducts.length > 0 && (
            <div className="mt-12 flex justify-center gap-2">
              <Button variant="outline" size="sm" className="bg-primary text-white border-primary">1</Button>
              <Button variant="outline" size="sm">2</Button>
              <Button variant="outline" size="sm">3</Button>
              <span className="self-center px-2">...</span>
              <Button variant="outline" size="sm">12</Button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="container mx-auto p-4">Loading...</div>}>
      <ProductListContent />
    </Suspense>
  );
}
