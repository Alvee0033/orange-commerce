"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { routeBuilders, routes } from '@/lib/routes';
import { Search, ShoppingBag, User, Heart, Menu, ChevronRight, Package, Home, Headphones } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import MiniCartDrawer from '@/components/layout/MiniCartDrawer';

const Navbar = () => {
  const [search, setSearch] = useState('');
  const [mobileSearch, setMobileSearch] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const cartItemCount = useCartStore((state) => state.totalItems());
  const wishlistCount = useWishlistStore((state) => state.items.length);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (q: string) => {
    if (q.trim()) window.location.href = routeBuilders.searchByQuery(q);
  };

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white border-b border-zinc-200 py-1.5 shadow-md shadow-zinc-200/5' 
        : 'bg-white py-2.5 border-b border-zinc-100'
    }`}>
      {/* Visual Glowing Top Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-amber-500 to-primary/80" />

      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between gap-6 md:gap-10">
          
          {/* Logo - Bold Gradient Brand Identity */}
          <Link href={routes.home} className="flex items-center gap-3 flex-shrink-0 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-primary to-amber-500 flex items-center justify-center shadow-lg shadow-primary/20 rotate-3 transition-transform duration-500 group-hover:rotate-12">
              <span className="text-white font-extrabold text-2xl -rotate-3 select-none">O</span>
            </div>
            <div className="flex flex-col leading-none">
              <h1 className="text-xl md:text-2xl font-heading font-black text-zinc-900 tracking-tighter">
                Orange <span className="text-primary italic">Commerce</span>
              </h1>
              <span className="text-[9px] font-black uppercase tracking-[0.25em] text-zinc-400 mt-0.5">
                Smartest Shop
              </span>
            </div>
          </Link>

          {/* Custom Search Bar (Desktop) - Sleek Capsule */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch(search);
            }}
            className="hidden md:flex flex-grow max-w-xl relative"
          >
            <div className="relative w-full group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-primary transition-colors">
                <Search size={18} className="stroke-[2.5]" />
              </div>
              <Input
                type="text"
                placeholder="Search smartphones, laptops, audio..."
                className="w-full pl-11 pr-24 bg-zinc-50 border-zinc-200 focus:border-primary/40 focus:bg-white focus-visible:ring-4 focus-visible:ring-primary/5 h-12 rounded-2xl font-medium text-sm transition-all placeholder:text-zinc-400 group-hover:border-zinc-300"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <Button type="submit" size="sm" className="absolute right-1.5 top-1.5 bottom-1.5 bg-primary hover:bg-primary-dark text-white rounded-xl px-5 text-xs font-black uppercase tracking-wider shadow-md shadow-primary/15 transition-all active:scale-95">
                Search
              </Button>
            </div>
          </form>

          {/* Action Icons Panel - Tactile Interactive backdrops */}
          <div className="flex items-center gap-3 md:gap-4">
            
            {/* Wishlist Button */}
            <Link 
              href={routes.wishlist} 
              className="relative p-2.5 rounded-2xl bg-zinc-50 hover:bg-orange-50 hover:text-primary text-zinc-800 transition-all border border-transparent hover:border-primary/10 hidden md:block"
            >
              <Heart className="w-5 h-5 stroke-[2.2]" />
              {mounted && wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-[9px] font-black rounded-lg min-w-5 h-5 px-1.5 flex items-center justify-center border-2 border-white shadow-md shadow-primary/20">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Account Profile Button */}
            <Link 
              href={routes.account} 
              className="p-2.5 rounded-2xl bg-zinc-50 hover:bg-orange-50 hover:text-primary text-zinc-800 transition-all border border-transparent hover:border-primary/10 hidden md:block"
            >
              <User className="w-5 h-5 stroke-[2.2]" />
            </Link>

            {/* Shopping Bag Button (Desktop) */}
            <div className="hidden md:block">
              <Sheet>
                <SheetTrigger
                  render={
                    <button className="relative p-2.5 rounded-2xl bg-zinc-50 hover:bg-orange-50 hover:text-primary text-zinc-800 transition-all border border-transparent hover:border-primary/10 cursor-pointer outline-none" />
                  }
                >
                  <ShoppingBag className="w-5 h-5 stroke-[2.2]" />
                  {mounted && cartItemCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-primary text-white text-[9px] font-black rounded-lg min-w-5 h-5 px-1.5 flex items-center justify-center border-2 border-white shadow-md shadow-primary/20 animate-pulse">
                      {cartItemCount}
                    </span>
                  )}
                </SheetTrigger>
                <SheetContent className="w-full sm:max-w-md p-0 border-none shadow-2xl">
                  <MiniCartDrawer />
                </SheetContent>
              </Sheet>
            </div>

            {/* Mobile Navigation Menu button */}
            <Sheet>
              <SheetTrigger
                render={
                  <Button variant="ghost" size="icon" className="md:hidden outline-none bg-zinc-50 hover:bg-primary/10 hover:text-primary rounded-xl w-11 h-11 border border-zinc-200/50" />
                }
              >
                <Menu className="w-5 h-5 stroke-[2.2]" />
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] p-0 flex flex-col border-none bg-white shadow-2xl">
                <div className="p-6 border-b border-zinc-100 bg-gradient-to-br from-primary/5 to-white">
                  <Link href={routes.home} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20 rotate-3">
                      <span className="text-white font-bold text-2xl -rotate-3">O</span>
                    </div>
                    <div>
                      <h1 className="text-lg font-heading font-black text-zinc-900 tracking-tighter">
                        Orange <span className="text-primary italic">Commerce</span>
                      </h1>
                      <p className="text-[9px] font-black text-zinc-400 uppercase tracking-widest mt-0.5">Bangladesh's Smartest Shop</p>
                    </div>
                  </Link>
                </div>
                
                <div className="flex-grow py-5 overflow-y-auto no-scrollbar">
                  <div className="px-6 space-y-1">
                    <p className="text-[9px] font-black text-zinc-400 uppercase tracking-widest mb-3">Navigation</p>
                    {[
                      { label: 'Home', href: routes.home, icon: <Home size={16} /> },
                      { label: 'All Products', href: routes.products, icon: <Package size={16} /> },
                      { label: 'Flash Sale', href: routes.hashFlashSale, icon: <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" /> },
                      { label: 'Special Offers', href: routes.offers, icon: null },
                      { label: 'Track Order', href: routes.trackOrder, icon: null },
                    ].map((link) => (
                      <Link 
                        key={link.label} 
                        href={link.href}
                        className="flex items-center gap-3 py-2.5 font-bold text-zinc-700 hover:text-primary transition-all group active:scale-95"
                      >
                        <div className="w-6 flex justify-center text-zinc-400 group-hover:text-primary transition-colors">
                          {link.icon || <div className="w-1.5 h-1.5 rounded-full bg-zinc-300 group-hover:bg-primary transition-colors" />}
                        </div>
                        <span className="text-sm">{link.label}</span>
                      </Link>
                    ))}
                  </div>

                  <div className="mt-6 px-6 pt-6 border-t border-zinc-100 space-y-1">
                    <p className="text-[9px] font-black text-zinc-400 uppercase tracking-widest mb-3">All Categories</p>
                    {[
                      'Mobile', 'Laptop', 'Tablet', 'Smart Watch', 'Headphones', 'Camera', 'Gaming', 'Accessories', 'Speaker', 'TV & Monitor'
                    ].map((cat) => (
                      <Link 
                        key={cat} 
                        href={routeBuilders.productsByCategory(cat.toLowerCase().replace(' & ', '-and-').replace(' ', '-'))}
                        className="flex items-center justify-between py-2.5 font-bold text-zinc-700 hover:text-primary border-b border-zinc-50 last:border-none transition-colors group"
                      >
                        <span className="text-xs">{cat}</span>
                        <ChevronRight size={12} className="text-zinc-400 group-hover:text-primary transition-colors translate-x-0 group-hover:translate-x-0.5" />
                      </Link>
                    ))}
                  </div>

                  <div className="mt-6 px-6 pt-6 border-t border-zinc-100 space-y-1">
                    <p className="text-[9px] font-black text-zinc-400 uppercase tracking-widest mb-3">Account & Settings</p>
                    <Link href={routes.orders} className="flex items-center gap-3 py-2.5 font-bold text-zinc-700 hover:text-primary transition-colors">
                      <Package size={18} className="text-zinc-400" /> <span className="text-sm">My Orders</span>
                    </Link>
                    <Link href={routes.wishlist} className="flex items-center gap-3 py-2.5 font-bold text-zinc-700 hover:text-primary transition-colors">
                      <Heart size={18} className="text-zinc-400" /> <span className="text-sm">Wishlist</span>
                    </Link>
                    <Link href={routes.account} className="flex items-center gap-3 py-2.5 font-bold text-zinc-700 hover:text-primary transition-colors">
                      <User size={18} className="text-zinc-400" /> <span className="text-sm">My Account</span>
                    </Link>
                  </div>
                </div>

                <div className="p-5 bg-gradient-to-r from-zinc-950 to-zinc-900 m-4 rounded-2xl border border-zinc-800 text-white flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-primary">
                    <Headphones size={20} className="stroke-[2.5]" />
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-primary uppercase tracking-wider">Customer Support</p>
                    <p className="text-xs font-bold text-zinc-200">+880 1234 567890</p>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Mobile Search - Sleek Capsule */}
        <div className="mt-3.5 md:hidden">
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch(mobileSearch);
            }}
            className="flex w-full group relative"
          >
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400">
              <Search size={16} className="stroke-[2.5]" />
            </div>
            <Input
              type="text"
              placeholder="Search smartphones, gadgets..."
              className="pl-10 pr-22 bg-zinc-50 border-zinc-200 focus:border-primary/45 focus:bg-white focus-visible:ring-4 focus-visible:ring-primary/5 h-11 rounded-2xl font-semibold text-xs transition-all"
              value={mobileSearch}
              onChange={(e) => setMobileSearch(e.target.value)}
            />
            <Button type="submit" size="sm" className="absolute right-1 top-1 bottom-1 bg-primary hover:bg-primary-dark rounded-xl px-4 text-[10px] font-black uppercase tracking-wider shadow-md shadow-primary/15">
              SEARCH
            </Button>
          </form>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
