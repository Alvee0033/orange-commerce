"use client";

import React from 'react';
import Link from 'next/link';
import { routeBuilders, routes } from '@/lib/routes';
import { usePathname } from 'next/navigation';
import { 
  Home, 
  Search, 
  LayoutGrid, 
  ShoppingCart, 
  User,
  Heart,
  ChevronRight,
  X
} from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import MiniCartDrawer from './MiniCartDrawer';
import { motion, AnimatePresence } from 'framer-motion';

const categories = [
  { name: 'Mobile', href: routeBuilders.productsByCategory('mobile') },
  { name: 'Laptop', href: routeBuilders.productsByCategory('laptop') },
  { name: 'Tablet', href: routeBuilders.productsByCategory('tablet') },
  { name: 'Smart Watch', href: routeBuilders.productsByCategory('smart-watch') },
  { name: 'Headphones', href: routeBuilders.productsByCategory('headphones') },
  { name: 'Camera', href: routeBuilders.productsByCategory('camera') },
  { name: 'Gaming', href: routeBuilders.productsByCategory('gaming') },
  { name: 'Accessories', href: routeBuilders.productsByCategory('accessories') },
];

const MobileBottomNav = () => {
  const pathname = usePathname();
  const cartCount = useCartStore((state) => state.totalItems());
  const [isSearchOpen, setIsSearchOpen] = React.useState(false);

  const navItems = [
    { label: 'Home', icon: Home, href: routes.home },
    { label: 'Categories', icon: LayoutGrid, type: 'sheet' },
    { label: 'Search', icon: Search, type: 'search' },
    { label: 'Cart', icon: ShoppingCart, type: 'cart', count: cartCount },
    { label: 'Account', icon: User, href: routes.account },
  ];

  return (
    <>
      {/* Bottom Nav Bar */}
      <div className="md:hidden fixed bottom-6 inset-x-4 z-50">
        <div className="bg-white border border-zinc-200/80 shadow-[0_10px_40px_rgba(0,0,0,0.08)] rounded-[2rem] px-4 py-3 flex items-center justify-between">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            
            if (item.type === 'sheet') {
              return (
                <Sheet key={item.label}>
                  <SheetTrigger
                    render={
                      <button className="flex flex-col items-center gap-1 group outline-none" />
                    }
                  >
                    <div className="w-10 h-10 rounded-2xl flex items-center justify-center transition-all group-active:scale-90 text-gray group-hover:text-primary">
                      <item.icon size={22} />
                    </div>
                    <span className="text-[9px] font-bold uppercase tracking-widest text-gray group-hover:text-primary">{item.label}</span>
                  </SheetTrigger>
                  <SheetContent side="bottom" className="rounded-t-[3rem] p-0 border-none bg-white max-h-[85vh] overflow-hidden">
                    <div className="p-8 pb-4">
                      <div className="w-12 h-1.5 bg-gray/10 rounded-full mx-auto mb-6" />
                      <SheetTitle className="text-2xl font-black text-dark text-center">Explore Categories</SheetTitle>
                    </div>
                    <div className="p-8 pt-0 overflow-y-auto max-h-[60vh]">
                      <div className="grid grid-cols-2 gap-4">
                        {categories.map((cat) => (
                          <Link 
                            key={cat.name} 
                            href={cat.href}
                            className="flex flex-col items-center justify-center p-6 rounded-3xl bg-primary-light hover:bg-primary/10 transition-colors group"
                          >
                            <span className="font-black text-dark group-hover:text-primary text-center">{cat.name}</span>
                            <span className="text-[10px] font-bold text-primary mt-1">View Collection</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </SheetContent>
                </Sheet>
              );
            }

            if (item.type === 'cart') {
              return (
                <Sheet key={item.label}>
                  <SheetTrigger
                    render={
                      <button className="flex flex-col items-center gap-1 group relative outline-none" />
                    }
                  >
                    <div className="w-10 h-10 rounded-2xl flex items-center justify-center transition-all group-active:scale-90 text-gray group-hover:text-primary">
                      <item.icon size={22} />
                      {(item.count ?? 0) > 0 && (
                        <span className="absolute top-1 right-2 bg-primary text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
                          {item.count}
                        </span>
                      )}
                    </div>
                    <span className="text-[9px] font-bold uppercase tracking-widest text-gray group-hover:text-primary">{item.label}</span>
                  </SheetTrigger>
                  <SheetContent side="right" className="w-full sm:max-w-md p-0">
                    <MiniCartDrawer />
                  </SheetContent>
                </Sheet>
              );
            }

            if (item.type === 'search') {
              return (
                <button 
                  key={item.label}
                  onClick={() => setIsSearchOpen(true)}
                  className="flex flex-col items-center gap-1 group outline-none"
                >
                  <div className="w-10 h-10 rounded-2xl flex items-center justify-center transition-all group-active:scale-90 text-gray group-hover:text-primary">
                    <item.icon size={22} />
                  </div>
                  <span className="text-[9px] font-bold uppercase tracking-widest text-gray group-hover:text-primary">{item.label}</span>
                </button>
              );
            }

            return (
              <Link 
                key={item.label} 
                href={item.href || '/'}
                className="flex flex-col items-center gap-1 group"
              >
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all group-active:scale-90 ${isActive ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-110' : 'text-gray group-hover:text-primary'}`}>
                  <item.icon size={22} />
                </div>
                <span className={`text-[9px] font-bold uppercase tracking-widest ${isActive ? 'text-primary scale-110' : 'text-gray group-hover:text-primary'}`}>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-white p-6 flex flex-col"
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-black text-dark">Search Shop</h2>
              <button 
                onClick={() => setIsSearchOpen(false)}
                className="p-2 rounded-2xl bg-muted text-gray hover:text-primary transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="relative mb-8">
              <input 
                autoFocus
                type="text" 
                placeholder="What are you looking for?"
                className="w-full h-16 rounded-[1.5rem] bg-muted border-none px-6 text-lg font-bold text-dark focus:ring-2 focus:ring-primary transition-all outline-none"
              />
              <Search size={22} className="absolute right-6 top-1/2 -translate-y-1/2 text-gray" />
            </div>

            <div className="space-y-6">
              <p className="text-xs font-black uppercase text-gray tracking-[0.2em]">Popular Searches</p>
              <div className="flex flex-wrap gap-2">
                {['iPhone 15', 'MacBook M3', 'Gaming Headset', 'Smart Watch', 'Samsung S24'].map(tag => (
                  <button key={tag} className="px-5 py-2 rounded-full border border-border text-sm font-bold text-dark hover:border-primary hover:text-primary transition-colors">
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default MobileBottomNav;
