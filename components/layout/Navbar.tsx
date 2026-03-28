"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, ShoppingCart, User, Heart, Menu, ChevronRight, Package } from 'lucide-react';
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
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (q: string) => {
    if (q.trim()) window.location.href = `/search?q=${encodeURIComponent(q)}`;
  };

  return (
    <nav className={`sticky top-0 z-50 bg-white border-b transition-all duration-300 ${isScrolled ? 'shadow-md py-2' : 'py-4'}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between gap-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-white font-bold text-xl">O</span>
            </div>
            <h1 className="text-2xl font-heading font-extrabold text-dark tracking-tighter">
              Orange <span className="text-primary">Commerce</span>
            </h1>
          </Link>

          {/* Search Bar */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch(search);
            }}
            className="hidden md:flex flex-grow max-w-2xl relative"
          >
            <div className="flex w-full">
              <Input
                type="text"
                placeholder="Search for smartphones, laptops, gadgets..."
                className="rounded-r-none border-primary focus-visible:ring-primary h-12"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <Button type="submit" size="lg" className="rounded-l-none h-12 px-8 bg-primary hover:bg-primary-dark">
                <Search className="w-5 h-5" />
              </Button>
            </div>
          </form>

          {/* Icons */}
          <div className="flex items-center gap-2 md:gap-5">
            <Link href="/wishlist" className="relative p-2 text-dark hover:text-primary transition-colors hidden sm:block">
              <Heart className="w-6 h-6" />
              {mounted && wishlistCount > 0 && (
                <span className="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link href="/account" className="p-2 text-dark hover:text-primary transition-colors hidden sm:block">
              <User className="w-6 h-6" />
            </Link>

            <Sheet>
              <SheetTrigger className="relative p-2 text-dark hover:text-primary transition-colors cursor-pointer outline-none">
                <ShoppingCart className="w-6 h-6" />
                {mounted && cartItemCount > 0 && (
                  <span className="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white">
                    {cartItemCount}
                  </span>
                )}
              </SheetTrigger>
              <SheetContent className="w-full sm:max-w-md p-0">
                <MiniCartDrawer />
              </SheetContent>
            </Sheet>

            <Sheet>
              <SheetTrigger
                render={
                  <Button variant="ghost" size="icon" className="md:hidden outline-none" />
                }
              >
                <Menu className="w-6 h-6" />
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] p-0 flex flex-col border-none bg-white">
                <div className="p-6 border-b">
                  <Link href="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                      <span className="text-white font-bold text-xl">O</span>
                    </div>
                    <h1 className="text-xl font-heading font-extrabold text-dark tracking-tighter">
                      Orange <span className="text-primary">Commerce</span>
                    </h1>
                  </Link>
                </div>
                
                <div className="flex-grow py-6 overflow-y-auto">
                  <div className="px-6 space-y-1">
                    <p className="text-[10px] font-bold text-gray uppercase tracking-[0.2em] mb-4">Navigation</p>
                    {[
                      { label: 'Home', href: '/', icon: React.createElement('div', { className: 'w-1.5 h-1.5 rounded-full bg-primary' }) },
                      { label: 'All Products', href: '/products', icon: null },
                      { label: 'Flash Sale', href: '/#flash-sale', icon: null },
                      { label: 'Special Offers', href: '/offers', icon: null },
                      { label: 'Track Order', href: '/track-order', icon: null },
                    ].map((link) => (
                      <Link 
                        key={link.label} 
                        href={link.href}
                        className="flex items-center gap-3 py-3 font-bold text-dark hover:text-primary transition-colors group"
                      >
                        {link.icon || <div className="w-1.5 h-1.5 rounded-full bg-gray/20 group-hover:bg-primary transition-colors" />}
                        {link.label}
                      </Link>
                    ))}
                  </div>

                  <div className="mt-8 px-6 pt-8 border-t space-y-1">
                    <p className="text-[10px] font-bold text-gray uppercase tracking-[0.2em] mb-4">All Categories</p>
                    {[
                      'Mobile', 'Laptop', 'Tablet', 'Smart Watch', 'Headphones', 'Camera', 'Gaming', 'Accessories'
                    ].map((cat) => (
                      <Link 
                        key={cat} 
                        href={`/products?category=${cat.toLowerCase().replace(' ', '-')}`}
                        className="flex items-center justify-between py-3 font-bold text-dark hover:text-primary border-b border-gray/5 last:border-none transition-colors group"
                      >
                        <span className="text-sm">{cat}</span>
                        <ChevronRight size={14} className="text-gray/40 group-hover:text-primary transition-colors" />
                      </Link>
                    ))}
                  </div>

                  <div className="mt-8 px-6 pt-8 border-t space-y-1">
                    <p className="text-[10px] font-bold text-gray uppercase tracking-[0.2em] mb-4">Account & Settings</p>
                    <Link href="/orders" className="flex items-center gap-4 py-3 font-bold text-dark hover:text-primary transition-colors">
                      <Package size={20} className="text-gray" /> My Orders
                    </Link>
                    <Link href="/wishlist" className="flex items-center gap-4 py-3 font-bold text-dark hover:text-primary transition-colors">
                      <Heart size={20} className="text-gray" /> Wishlist
                    </Link>
                    <Link href="/account" className="flex items-center gap-4 py-3 font-bold text-dark hover:text-primary transition-colors">
                      <User size={20} className="text-gray" /> My Account
                    </Link>
                  </div>
                </div>

                <div className="p-6 bg-primary-light">
                  <p className="text-xs font-bold text-primary mb-1">Need help?</p>
                  <p className="text-sm font-medium text-dark">+880 1234 567890</p>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="mt-4 md:hidden">
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch(mobileSearch);
            }}
            className="flex w-full"
          >
            <Input
              type="text"
              placeholder="Search gadgets..."
              className="rounded-r-none border-primary h-11"
              value={mobileSearch}
              onChange={(e) => setMobileSearch(e.target.value)}
            />
            <Button type="submit" className="rounded-l-none h-11 bg-primary">
              <Search className="w-5 h-5" />
            </Button>
          </form>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
