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
    const timer = setInterval(nextSlide, 7000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 800 : -800,
      opacity: 0,
      filter: "blur(8px)"
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      filter: "blur(0px)"
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 800 : -800,
      opacity: 0,
      filter: "blur(8px)"
    })
  };

  return (
    <section className="relative h-[420px] md:h-[500px] overflow-hidden bg-zinc-950 group">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={current}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 180, damping: 25 },
            opacity: { duration: 0.5 },
            filter: { duration: 0.5 }
          }}
          className={`absolute inset-0 ${slides[current].bg} flex items-center`}
        >
          {/* Subtle Layered Decorative Radial Gradients */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            <div className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-white/10 blur-[100px]" />
            <div className="absolute -bottom-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-black/20 blur-[100px]" />
            {/* Fine Grid Pattern Overlay for Texture */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px] opacity-30 mix-blend-overlay" />
          </div>

          <div className="container mx-auto px-6 h-full flex flex-col md:grid md:grid-cols-12 items-center justify-center gap-4 md:gap-8 py-6 md:py-0 relative z-10">
            
            {/* Text Content Block */}
            <div className="w-full md:col-span-6 text-center md:text-left space-y-3 md:space-y-4 order-2 md:order-1">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className={`inline-block px-3 py-0.5 rounded-full text-[9px] md:text-10px font-black tracking-[0.25em] uppercase ${
                  slides[current].darkText 
                  ? 'bg-primary/10 text-primary border border-primary/10' 
                  : 'bg-white/15 text-white backdrop-blur-md border border-white/10'
                }`}
              >
                {slides[current].tag}
              </motion.div>

              <div className={slides[current].darkText ? 'text-zinc-900' : 'text-white'}>
                <motion.h1 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-black leading-[1.1] tracking-tighter"
                >
                  {slides[current].title} <br className="hidden lg:block" />
                  <span className={slides[current].darkText ? 'text-primary' : 'text-white/60'}>
                    {slides[current].titleHighlight}
                  </span>
                </motion.h1>
                
                <motion.p 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className={`mt-2 text-xs md:text-sm font-medium max-w-sm mx-auto md:mx-0 leading-relaxed opacity-95 ${
                    slides[current].darkText ? 'text-zinc-600' : 'text-zinc-100'
                  }`}
                >
                  {slides[current].subtitle}
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="pt-1"
              >
                <Button 
                  size="sm" 
                  className={`group font-bold px-6 h-10 text-xs rounded-xl shadow-md transition-all duration-300 active:scale-98 ${
                    slides[current].darkText 
                    ? 'bg-primary text-white hover:bg-primary-dark shadow-primary/15 border border-primary' 
                    : 'bg-white text-primary hover:bg-zinc-50 border border-white'
                  }`}
                >
                  {slides[current].cta}
                  <ArrowRight className="ml-1.5 w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Button>
              </motion.div>
            </div>
            
            {/* Visual Product Display Block */}
            <div className="w-full md:col-span-6 h-[180px] sm:h-[240px] md:h-[380px] order-1 md:order-2 flex items-center justify-center relative">
              <motion.div
                initial={{ scale: 0.85, opacity: 0, rotate: -4 }}
                animate={{ 
                  scale: 1, 
                  opacity: 1, 
                  rotate: 0,
                  y: [0, -8, 0] 
                }}
                transition={{ 
                  scale: { type: 'spring', stiffness: 120, damping: 20, delay: 0.3 },
                  opacity: { duration: 0.5, delay: 0.3 },
                  rotate: { type: 'spring', stiffness: 120, damping: 20, delay: 0.3 },
                  y: {
                    repeat: Infinity,
                    duration: 5,
                    ease: "easeInOut",
                    delay: 0.8
                  }
                }}
                className="relative h-full w-full max-w-[180px] sm:max-w-[220px] md:max-w-[320px]"
              >
                {/* Dynamic Product Shadow Backdrop */}
                <div className="absolute inset-8 bg-black/15 blur-2xl opacity-35 scale-75 translate-y-10 rounded-full mix-blend-multiply" />
                <Image
                  src={slides[current].image}
                  alt={slides[current].title}
                  fill
                  className="object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.18)] select-none"
                  priority
                />
              </motion.div>
            </div>

          </div>
        </motion.div>
      </AnimatePresence>

      {/* Modern Slide Controls - Clean Desktop Overlays */}
      <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 hidden md:flex items-center justify-between z-20 pointer-events-none">
        <button 
          onClick={prevSlide}
          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 pointer-events-auto backdrop-blur-xl border opacity-0 group-hover:opacity-100 -translate-x-3 group-hover:translate-x-0 ${
            slides[current].darkText 
            ? 'bg-white/40 hover:bg-white/60 border-zinc-950/5 text-zinc-900' 
            : 'bg-white/10 hover:bg-white/20 border-white/10 text-white'
          }`}
        >
          <ChevronLeft size={18} />
        </button>
        <button 
          onClick={nextSlide}
          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 pointer-events-auto backdrop-blur-xl border opacity-0 group-hover:opacity-100 translate-x-3 group-hover:translate-x-0 ${
            slides[current].darkText 
            ? 'bg-white/40 hover:bg-white/60 border-zinc-950/5 text-zinc-900' 
            : 'bg-white/10 hover:bg-white/20 border-white/10 text-white'
          }`}
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Slider Indicator Pills - Sleek Progress Design */}
      <div className="absolute bottom-5 w-full flex justify-center items-center gap-2 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setDirection(i > current ? 1 : -1);
              setCurrent(i);
            }}
            className="py-1 focus:outline-none"
          >
            <div className={`h-1 rounded-full transition-all duration-500 ease-out ${
              current === i 
              ? (slides[current].darkText ? 'bg-primary w-8' : 'bg-white w-8') 
              : (slides[current].darkText ? 'bg-zinc-950/15 w-1.5 hover:bg-zinc-950/25' : 'bg-white/25 w-1.5 hover:bg-white/45')
            }`} />
          </button>
        ))}
      </div>
    </section>
  );
};

export default HeroBannerSlider;

