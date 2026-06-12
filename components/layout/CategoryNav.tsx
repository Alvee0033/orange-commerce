"use client";

import React from 'react';
import Link from 'next/link';
import { routeBuilders, routes } from '@/lib/routes';
import { ChevronDown, LayoutGrid, Smartphone, Laptop, Tablet, Watch, Headphones, Camera, Gamepad2, Cable, Speaker, Tv } from 'lucide-react';
import categories from '@/data/categories.json';

const iconMap: Record<string, React.ElementType> = {
  Smartphone,
  Laptop,
  Tablet,
  Watch,
  Headphones,
  Camera,
  Gamepad2,
  Cable,
  Speaker,
  Tv,
};

const CategoryNav = () => {
  const [timeLeft, setTimeLeft] = React.useState({ hours: 3, minutes: 59, seconds: 59 });
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    // 4-hour countdown loop
    const target = new Date();
    target.setHours(target.getHours() + 4);
    
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = target.getTime() - now;
      
      if (distance < 0) {
        // Reset
        target.setHours(target.getHours() + 4);
        return;
      }
      
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);
      
      setTimeLeft({ hours, minutes, seconds });
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);

  const formatNum = (num: number) => num.toString().padStart(2, '0');

  return (
    <div className="bg-white border-b hidden md:block">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-2">
          {/* All Categories Dropdown */}
          <div className="group relative">
            <button className="flex items-center gap-2 bg-primary text-white px-6 py-4 font-bold text-sm transition-colors hover:bg-primary-dark cursor-pointer">
              <LayoutGrid size={18} />
              ALL CATEGORIES
              <ChevronDown size={16} />
            </button>
            <div className="absolute top-full left-0 w-64 bg-white shadow-xl border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 py-2">
              {categories.map((cat) => {
                const IconComponent = iconMap[cat.icon] || Smartphone;
                return (
                  <Link
                    key={cat.id}
                    href={routeBuilders.productsByCategory(cat.id)}
                    className="flex items-center gap-3 px-5 py-3 text-sm text-dark hover:bg-primary-light hover:text-primary transition-all group/item"
                  >
                    <IconComponent size={18} className="text-gray-400 group-hover/item:text-primary transition-colors" />
                    <span className="flex-grow">{cat.name}</span>
                    <ChevronDown size={14} className="-rotate-90 opacity-40 group-hover/item:opacity-100 group-hover/item:translate-x-1 transition-all" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Popular Categories */}
          <div className="flex items-center overflow-x-auto no-scrollbar">
            {categories.slice(0, 8).map((cat) => (
              <Link
                key={cat.id}
                href={routeBuilders.productsByCategory(cat.id)}
                className="px-5 py-4 text-sm font-bold text-dark hover:text-primary whitespace-nowrap transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </div>

          {/* Flash Deals / Special Link */}
          <Link
            href={routes.flashSale}
            className="ml-auto flex items-center gap-2 text-primary font-black text-xs tracking-wider transition-all"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span>FLASH DEALS</span>
            {mounted && (
              <span className="font-price font-extrabold bg-primary/10 text-primary px-2 py-0.5 rounded text-[10px] tracking-tight ml-1 select-none">
                {formatNum(timeLeft.hours)}:{formatNum(timeLeft.minutes)}:{formatNum(timeLeft.seconds)}
              </span>
            )}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CategoryNav;
