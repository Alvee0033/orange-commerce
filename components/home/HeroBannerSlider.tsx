"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';

const slides = [
  {
    id: 1,
    title: "iPhone 17 Series – Now Available",
    subtitle: "Experience the future with the most powerful iPhone yet.",
    image: "/images/banners/iphone-v2.png",
    bg: "bg-gradient-to-r from-[#E05A00] to-[#FF6B00]",
    cta: "Shop Now",
    darkText: false,
  },
  {
    id: 2,
    title: "Laptop Mega Sale – Up to 30% Off",
    subtitle: "Upgrade your productivity with latest MacBooks and Windows laptops.",
    image: "/images/banners/mac-v2.png",
    bg: "bg-[#FFF0E6]",
    cta: "View Offers",
    darkText: true,
  },
  {
    id: 3,
    title: "AirPods Pro & Series 3",
    subtitle: "Magical experience. Immersive sound. Limited time offers now live.",
    image: "/images/banners/airPods_PNG24.png",
    bg: "bg-[#FF9500]",
    cta: "Explore Deals",
    darkText: false,
  },
];

const HeroBannerSlider = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[550px] md:h-[600px] overflow-hidden bg-muted">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.5 }}
          className={`absolute inset-0 ${slides[current].bg} flex items-center py-12 md:py-0`}
        >
          <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 items-center gap-8 h-full">
            <div className={`space-y-4 md:space-y-6 z-10 text-center md:text-left order-2 md:order-1 ${slides[current].darkText ? 'text-dark' : 'text-white'}`}>
              <motion.h2 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-3xl md:text-7xl font-heading font-extrabold leading-tight tracking-tight"
              >
                {slides[current].title}
              </motion.h2>
              <motion.p 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className={`text-sm md:text-xl max-w-lg mx-auto md:mx-0 ${slides[current].darkText ? 'text-gray-600' : 'opacity-90'}`}
              >
                {slides[current].subtitle}
              </motion.p>
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <Button 
                  size="lg" 
                  className={`font-bold px-8 md:px-10 h-12 md:h-14 text-sm md:text-lg rounded-full ${
                    slides[current].darkText 
                    ? 'bg-primary text-white hover:bg-primary-dark shadow-xl shadow-primary/20' 
                    : 'bg-white text-primary hover:bg-white/90'
                  }`}
                >
                  {slides[current].cta}
                </Button>
              </motion.div>
            </div>
            
            <div className="relative h-[250px] md:h-[500px] order-1 md:order-2">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3, type: 'spring' }}
                className="relative h-full w-full"
              >
                <Image
                  src={slides[current].image}
                  alt={slides[current].title}
                  fill
                  className="object-contain drop-shadow-2xl"
                  priority
                />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="absolute inset-0 flex items-center justify-between px-4 z-20 pointer-events-none">
        <button 
          onClick={prevSlide}
          className={`w-12 h-12 rounded-full flex items-center justify-center transition-all pointer-events-auto backdrop-blur-sm ${
            slides[current].darkText 
            ? 'bg-dark/5 hover:bg-dark/10 text-dark' 
            : 'bg-white/10 hover:bg-white/30 text-white'
          }`}
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={nextSlide}
          className={`w-12 h-12 rounded-full flex items-center justify-center transition-all pointer-events-auto backdrop-blur-sm ${
            slides[current].darkText 
            ? 'bg-dark/5 hover:bg-dark/10 text-dark' 
            : 'bg-white/10 hover:bg-white/30 text-white'
          }`}
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-8 w-full flex justify-center gap-3 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full transition-all ${
              current === i 
              ? (slides[current].darkText ? 'bg-primary w-8' : 'bg-white w-8') 
              : (slides[current].darkText ? 'bg-dark/20' : 'bg-white/40')
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroBannerSlider;
