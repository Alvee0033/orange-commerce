"use client";

import React from 'react';
import Image from 'next/image';
import brands from '@/data/brands.json';

const BrandLogoStrip = () => {
  return (
    <section className="py-16 bg-white border-t border-b">
      <div className="container mx-auto px-4">
        <h2 className="text-center text-xl font-bold text-gray uppercase tracking-[0.3em] mb-12">
          Shop by <span className="text-primary">Brand</span>
        </h2>
        
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {brands.map((brand) => (
            <div 
              key={brand.id}
              className="grayscale hover:grayscale-0 opacity-50 hover:opacity-100 transition-all duration-300 transform hover:scale-110"
              title={brand.name}
            >
              <div className="relative w-24 md:w-32 h-12">
                <Image
                  src={brand.logo}
                  alt={brand.name}
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandLogoStrip;
