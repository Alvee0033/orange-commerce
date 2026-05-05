"use client";

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';

const slides = [
  {
    id: 1,
    tag: "NEW ARRIVAL",
    title: "iPhone 17 Pro",
    titleHighlight: "Series",
    subtitle: "Experience the future with the most powerful iPhone yet. Built for the bold.",
    image: "/images/banners/iphone-v2.png",
    bg: "bg-gradient-to-br from-[#FF6B00] via-[#FF8533] to-[#E05A00]",
    cta: "Pre-order Now",
    darkText: false,
  },
  {
    id: 2,
    tag: "LIMITED OFFER",
    title: "MacBook Mega",
    titleHighlight: "Sale",
    subtitle: "Upgrade your productivity with latest M3 MacBooks. Up to 30% Off.",
    image: "/images/banners/mac-v2.png",
    bg: "bg-[#FFF0E6]",
    cta: "View Offers",
    darkText: true,
  },
  {
    id: 3,
    tag: "SMART AUDIO",
    title: "AirPods Max &",
    titleHighlight: "Pro",
    subtitle: "Immersive sound. Magical experience. Limited time offers now live.",
    image: "/images/banners/airPods_PNG24.png",
    bg: "bg-[#FF9500]",
    cta: "Explore Deals",
    darkText: false,
  },
];

const HeroBannerSlider = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.95
    })
  };

  return (
    <section className="relative h-[520px] md:h-[640px] overflow-hidden bg-muted group">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={current}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.4 },
            scale: { duration: 0.4 }
          }}
          className={`absolute inset-0 ${slides[current].bg} flex items-center`}
        >
          {/* Background Decorative Elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
            <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] rounded-full bg-white/20 blur-[100px]" />
            <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] rounded-full bg-black/10 blur-[100px]" />
          </div>

          <div className="container mx-auto px-6 h-full flex flex-col md:grid md:grid-cols-2 items-center justify-center md:justify-between gap-8 py-12 md:py-0">
            {/* Text Content */}
            <div className={`relative z-10 w-full max-w-xl text-center md:text-left space-y-4 md:space-y-8 order-2 md:order-1`}>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className={`inline-block px-4 py-1.5 rounded-full text-[10px] md:text-xs font-black tracking-[0.2em] uppercase mb-2 ${
                  slides[current].darkText 
                  ? 'bg-primary/10 text-primary' 
                  : 'bg-white/20 text-white backdrop-blur-md'
                }`}
              >
                {slides[current].tag}
              </motion.div>

              <div className={slides[current].darkText ? 'text-dark' : 'text-white'}>
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-4xl md:text-8xl font-heading font-black leading-[1.1] tracking-tighter"
                >
                  {slides[current].title} <br className="hidden md:block" />
                  <span className={slides[current].darkText ? 'text-primary' : 'text-white/60'}>
                    {slides[current].titleHighlight}
                  </span>
                </motion.h2>
                
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className={`mt-4 text-sm md:text-xl font-medium max-w-md mx-auto md:mx-0 leading-relaxed ${
                    slides[current].darkText ? 'text-gray/70' : 'text-white/80'
                  }`}
                >
                  {slides[current].subtitle}
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="pt-4 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4"
              >
                <Button 
                  size="lg" 
                  className={`group font-bold px-8 md:px-12 h-12 md:h-16 text-sm md:text-lg rounded-2xl shadow-2xl transition-all active:scale-95 ${
                    slides[current].darkText 
                    ? 'bg-primary text-white hover:bg-primary-dark shadow-primary/30' 
                    : 'bg-white text-primary hover:bg-white/95 shadow-white/10'
                  }`}
                >
                  {slides[current].cta}
                  <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </motion.div>
            </div>
            
            {/* Image Content */}
            <div className="relative w-full h-[200px] md:h-[500px] order-1 md:order-2 flex items-center justify-center">
              <motion.div
                initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ 
                  delay: 0.4, 
                  type: 'spring', 
                  stiffness: 100, 
                  damping: 15 
                }}
                className="relative h-full w-full max-w-[280px] md:max-w-none"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent blur-3xl opacity-30 scale-75 translate-y-12 rounded-full" />
                <Image
                  src={slides[current].image}
                  alt={slides[current].title}
                  fill
                  className="object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
                  priority
                />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation - Hidden on mobile, beautiful on desktop */}
      <div className="absolute inset-0 hidden md:flex items-center justify-between px-8 z-20 pointer-events-none">
        <button 
          onClick={prevSlide}
          className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all pointer-events-auto backdrop-blur-xl border border-white/10 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 ${
            slides[current].darkText 
            ? 'bg-dark/5 hover:bg-dark/10 text-dark' 
            : 'bg-white/10 hover:bg-white/20 text-white'
          }`}
        >
          <ChevronLeft size={28} />
        </button>
        <button 
          onClick={nextSlide}
          className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all pointer-events-auto backdrop-blur-xl border border-white/10 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 ${
            slides[current].darkText 
            ? 'bg-dark/5 hover:bg-dark/10 text-dark' 
            : 'bg-white/10 hover:bg-white/20 text-white'
          }`}
        >
          <ChevronRight size={28} />
        </button>
      </div>

      {/* Indicators - Premium Design */}
      <div className="absolute bottom-10 w-full flex justify-center items-end gap-3 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setDirection(i > current ? 1 : -1);
              setCurrent(i);
            }}
            className="group relative py-2"
          >
            <div className={`h-1 rounded-full transition-all duration-500 ${
              current === i 
              ? (slides[current].darkText ? 'bg-primary w-12' : 'bg-white w-12') 
              : (slides[current].darkText ? 'bg-dark/10 w-6 group-hover:bg-dark/20' : 'bg-white/30 w-6 group-hover:bg-white/50')
            }`} />
            {current === i && (
              <motion.div 
                layoutId="activeIndicator"
                className={`absolute inset-x-0 -bottom-1 h-0.5 rounded-full ${slides[current].darkText ? 'bg-primary' : 'bg-white'}`}
              />
            )}
          </button>
        ))}
      </div>
    </section>
  );
};

export default HeroBannerSlider;

