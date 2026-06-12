"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Heart, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useWishlistStore } from '@/store/wishlistStore';
import ProductCard from '@/components/product/ProductCard';
import productsData from "@/data/products.json";

interface SpecItem {
  key: string;
  value: string;
}

interface ProductType {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  originalPrice: number;
  discount: number;
  rating: string;
  reviewCount: number;
  image: string;
  badge: string | null;
  isNew: boolean;
  isSale: boolean;
  isHot: boolean;
  description?: string;
  specs?: SpecItem[];
}

const WishlistPage = () => {
  const { items } = useWishlistStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  // Look up full product objects from raw wishlist items
  const wishlistProducts: ProductType[] = items.map((item) => {
    const matched = productsData.find((p) => p.id === item.id);
    if (matched) {
      return matched as ProductType;
    }
    return {
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      brand: "Premium",
      category: "Gadgets",
      originalPrice: item.price,
      discount: 0,
      rating: "4.8",
      reviewCount: 42,
      badge: null,
      isNew: false,
      isSale: false,
      isHot: false,
      description: "High-quality tech product in your wishlist."
    };
  });

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Compact Header */}
        <div className="flex items-center gap-3 mb-6">
          <Link href="/products" className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-zinc-500 hover:text-primary border border-zinc-100 transition-all">
            <ArrowLeft size={16} />
          </Link>
          <h1 className="text-xl font-black text-zinc-900 tracking-tight">
            My <span className="text-primary">Wishlist</span>
            <span className="text-xs text-zinc-400 font-bold ml-2">({items.length} items)</span>
          </h1>
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-zinc-150 max-w-md mx-auto my-12">
            <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-orange-100">
              <Heart className="w-7 h-7 text-primary opacity-80" />
            </div>
            <h2 className="text-lg font-black text-zinc-900 mb-2">Your wishlist is empty</h2>
            <p className="text-xs text-zinc-500 mb-6 leading-relaxed">Save your favorite tech gadgets here to monitor discounts and order them later!</p>
            <Button asChild className="bg-primary hover:bg-primary/95 font-black text-xs uppercase tracking-wider px-8 h-10 rounded-lg shadow-sm">
              <Link href="/products">Explore Products</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3.5">
            {wishlistProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
