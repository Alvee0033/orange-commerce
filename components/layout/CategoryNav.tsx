"use client";

import React from 'react';
import Link from 'next/link';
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
  return (
    <div className="bg-white border-b hidden md:block">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-2">
          {/* All Categories Dropdown */}
          <div className="group relative">
            <button className="flex items-center gap-2 bg-primary text-white px-6 py-4 font-bold text-sm transition-colors hover:bg-primary-dark">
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
                    href={`/products?category=${cat.id}`}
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
                href={`/products?category=${cat.id}`}
                className="px-5 py-4 text-sm font-bold text-dark hover:text-primary whitespace-nowrap transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </div>

          {/* Flash Deals / Special Link */}
          <Link
            href="/flash-sale"
            className="ml-auto flex items-center gap-2 text-primary font-bold text-sm animate-pulse"
          >
            <span className="w-2 h-2 rounded-full bg-primary" />
            FLASH DEALS
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CategoryNav;
