"use client";

import React from 'react';
import Link from 'next/link';
import { Heart, ShoppingBag, ArrowLeft, Trash2, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useWishlistStore } from '@/store/wishlistStore';
import { useCartStore } from '@/store/cartStore';
import { toast } from 'sonner';
import Image from 'next/image';

const WishlistPage = () => {
  const { items, toggleItem } = useWishlistStore();
  const addItem = useCartStore(state => state.addItem);

  const handleMoveToCart = (item: any) => {
    addItem({
      ...item,
      quantity: 1
    });
    toggleItem(item); // Remove from wishlist
    toast.success("Moved to cart!");
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-4 mb-10">
          <Link href="/products" className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-gray hover:text-primary transition-all">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-3xl font-heading font-extrabold text-dark tracking-tight">
            My <span className="text-primary">Wishlist</span>
          </h1>
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-2xl p-20 text-center shadow-sm border">
            <div className="w-24 h-24 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-8">
              <Heart className="w-12 h-12 text-primary opacity-50" />
            </div>
            <h2 className="text-2xl font-bold text-dark mb-4">Your wishlist is empty</h2>
            <p className="text-gray mb-8 max-w-sm mx-auto">Found something you love? Save it here to buy it later!</p>
            <Button asChild className="bg-primary hover:bg-primary-dark font-bold px-10 h-14 text-lg rounded-xl">
              <Link href="/products">EXPLORE PRODUCTS</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {items.map((item) => (
              <div key={item.id} className="group bg-white rounded-2xl border hover:border-primary transition-all duration-300 shadow-sm hover:shadow-xl overflow-hidden flex flex-col h-full">
                <div className="relative h-56 bg-muted">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                  <button 
                    onClick={() => toggleItem(item)}
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center text-red-500 hover:bg-red-50"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="font-bold text-dark line-clamp-2 min-h-12 leading-tight mb-3">
                    {item.name}
                  </h3>
                  <div className="mt-auto">
                    <p className="text-xl font-price font-extrabold text-primary mb-4">
                      ৳{item.price.toLocaleString()}
                    </p>
                    <Button 
                      onClick={() => handleMoveToCart(item)}
                      className="w-full bg-primary hover:bg-primary-dark text-white font-bold gap-2 rounded-xl h-11"
                    >
                      <ShoppingCart size={16} />
                      MOVE TO CART
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
