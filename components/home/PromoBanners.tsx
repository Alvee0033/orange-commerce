import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles, Headset } from 'lucide-react';
import { motion } from 'framer-motion';

const PromoBanners = () => {
  return (
    <section className="py-10 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Banner 1: Galaxy Series */}
          <div className="relative h-[300px] md:h-[350px] rounded-[2.5rem] overflow-hidden group shadow-2xl shadow-orange-500/10 border border-gray-100">
            <Image 
              src="/images/banners/smartphone-promo.png" 
              alt="Latest Galaxy Series" 
              fill 
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
            
            <div className="relative h-full flex items-center p-10 md:p-14">
              <div className="max-w-[280px] md:max-w-md space-y-5">
                <div className="inline-flex items-center gap-2 bg-primary/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black tracking-[0.2em] uppercase text-white shadow-xl shadow-primary/20">
                  <Sparkles size={12} />
                  Exclusive Deals
                </div>
                <h3 className="text-4xl md:text-5xl font-heading font-black leading-[1.1] text-white tracking-tighter">
                  Latest Galaxy <span className="text-primary italic">Series</span>
                </h3>
                <p className="text-white/70 text-sm md:text-base font-medium leading-relaxed">
                  Pre-order now and unlock exclusive gift bundles worth <span className="text-white font-bold">৳15,000</span>
                </p>
                <Link href="/products?category=mobile" className="block w-fit">
                  <Button className="h-12 bg-white text-dark hover:bg-primary hover:text-white font-black px-10 rounded-2xl shadow-2xl transition-all duration-500 group/btn">
                    Order Now
                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Banner 2: Audio Gear */}
          <div className="relative h-[300px] md:h-[350px] rounded-[2.5rem] overflow-hidden group shadow-2xl shadow-blue-500/10 border border-gray-100">
            <Image 
              src="/images/banners/audio-promo.png" 
              alt="Elite Audio Gear" 
              fill 
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
            
            <div className="relative h-full flex items-center p-10 md:p-14">
              <div className="max-w-[280px] md:max-w-md space-y-5">
                <div className="inline-flex items-center gap-2 bg-blue-600/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black tracking-[0.2em] uppercase text-white shadow-xl">
                  <Headset size={12} />
                  Accessories Deal
                </div>
                <h3 className="text-4xl md:text-5xl font-heading font-black leading-[1.1] text-white tracking-tighter">
                  Elite Audio <span className="text-blue-400 italic">Gear</span>
                </h3>
                <p className="text-white/70 text-sm md:text-base font-medium leading-relaxed">
                  Experience pure sound with 20% OFF on all premium lifestyle accessories.
                </p>
                <Link href="/products?category=accessories" className="block w-fit">
                  <Button className="h-12 bg-white text-dark hover:bg-blue-600 hover:text-white font-black px-10 rounded-2xl shadow-2xl transition-all duration-500 group/btn">
                    Shop Elite
                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanners;

