"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { routes } from '@/lib/routes';
import { usePathname } from 'next/navigation';
import { Home, Search, ShoppingCart, User, Heart, LayoutGrid } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import MiniCartDrawer from '@/components/layout/MiniCartDrawer';

const BottomNav = () => {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const cartItemCount = useCartStore((state) => state.totalItems());
  const wishlistCount = useWishlistStore((state) => state.items.length);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isActive = (path: string) => pathname === path;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-zinc-200 px-4 pb-safe pt-2 shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
      <div className="flex items-center justify-between max-w-lg mx-auto">
        <Link 
          href={routes.home} 
          className={`flex flex-col items-center gap-1 p-2 transition-colors ${isActive(routes.home) ? 'text-primary' : 'text-gray-500'}`}
        >
          <div className="relative">
            <Home size={22} strokeWidth={isActive(routes.home) ? 2.5 : 2} />
            {isActive(routes.home) && <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary" />}
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider">Home</span>
        </Link>

        <Link 
          href={routes.products} 
          className={`flex flex-col items-center gap-1 p-2 transition-colors ${isActive(routes.products) ? 'text-primary' : 'text-gray-500'}`}
        >
          <LayoutGrid size={22} strokeWidth={isActive(routes.products) ? 2.5 : 2} />
          <span className="text-[10px] font-bold uppercase tracking-wider">Catalog</span>
        </Link>

        <div className="relative -mt-8">
          <Sheet>
            <SheetTrigger
              render={
                <button className="flex items-center justify-center w-14 h-14 bg-primary text-white rounded-2xl shadow-lg shadow-primary/30 active:scale-95 transition-transform" />
              }
            >
              <ShoppingCart size={24} strokeWidth={2.5} />
              {mounted && cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-dark text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white">
                  {cartItemCount}
                </span>
              )}
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-md p-0">
              <MiniCartDrawer />
            </SheetContent>
          </Sheet>
          <span className="flex justify-center mt-2 text-[10px] font-bold uppercase tracking-wider text-gray-500">Cart</span>
        </div>

        <Link 
          href={routes.wishlist} 
          className={`flex flex-col items-center gap-1 p-2 transition-colors ${isActive(routes.wishlist) ? 'text-primary' : 'text-gray-500'}`}
        >
          <div className="relative">
            <Heart size={22} strokeWidth={isActive(routes.wishlist) ? 2.5 : 2} />
            {mounted && wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-white text-[8px] font-bold rounded-full w-4 h-4 flex items-center justify-center border border-white">
                {wishlistCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider">Saved</span>
        </Link>

        <Link 
          href={routes.account} 
          className={`flex flex-col items-center gap-1 p-2 transition-colors ${isActive(routes.account) ? 'text-primary' : 'text-gray-500'}`}
        >
          <User size={22} strokeWidth={isActive(routes.account) ? 2.5 : 2} />
          <span className="text-[10px] font-bold uppercase tracking-wider">Profile</span>
        </Link>
      </div>
    </div>
  );
};

export default BottomNav;
