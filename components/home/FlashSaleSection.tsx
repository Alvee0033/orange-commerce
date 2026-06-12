"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Cable,
  Camera,
  Gamepad2,
  Headphones,
  Laptop,
  Smartphone,
  Speaker,
  Tablet,
  Tv,
  Watch,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import allCategories from "@/data/categories.json";
import products from "@/data/products.json";
import ProductCard from "../product/ProductCard";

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

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 58,
    seconds: 59,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const format = (value: number) => value.toString().padStart(2, "0");

  return (
    <div className="flex items-center gap-1 bg-white border border-orange-200/80 rounded-xl p-0.5 shadow-sm">
      {[
        { label: "Hrs", value: timeLeft.hours },
        { label: "Min", value: timeLeft.minutes },
        { label: "Sec", value: timeLeft.seconds },
      ].map((item, idx) => (
        <React.Fragment key={item.label}>
          {idx > 0 && (
            <span className="font-black text-primary text-sm -translate-y-[1px] select-none">:</span>
          )}
          <div className="min-w-[44px] px-1.5 py-1 text-center">
            <div className="font-price text-lg font-black text-zinc-950 leading-none">{format(item.value)}</div>
            <div className="mt-0.5 text-[7px] font-black uppercase tracking-wider text-zinc-400">
              {item.label}
            </div>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
};

const FlashSaleSection = () => {
  const categories = allCategories.slice(0, 5);
  const [activeCategory, setActiveCategory] = useState(categories[0]?.name ?? "Mobile");

  const saleProducts = products.filter(
    (product) => product.category === activeCategory && product.isSale
  );

  return (
    <section className="overflow-x-hidden bg-white py-8 border-b border-zinc-100">
      <div className="container mx-auto px-4">
        {/* Banner Card */}
        <div className="rounded-[2rem] bg-gradient-to-br from-white via-orange-50/20 to-amber-50/10 px-6 py-5 md:px-8 md:py-5 shadow-[0_20px_40px_rgba(255,107,0,0.04)] relative overflow-hidden border border-orange-100 border-l-primary border-l-[5px]">
          {/* Radial Dot Pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(#ff6b00_1px,transparent_1px)] [background-size:16px_16px] opacity-[0.05] pointer-events-none" />
          <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full bg-primary/5 blur-[100px] pointer-events-none" />
          
          {/* Floating Rotate Save Badge - scaled down for compact height */}
          <div className="absolute top-3 right-8 hidden xl:flex h-14 w-14 flex-col items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/10 border border-white rotate-12 transition-transform duration-500 hover:rotate-45 cursor-default select-none z-20">
            <span className="text-[7px] font-black tracking-widest leading-none uppercase">UP TO</span>
            <span className="text-sm font-black font-price leading-none mt-0.5">60%</span>
            <span className="text-[7px] font-black tracking-widest leading-none uppercase text-white/95">OFF</span>
          </div>

          <div className="relative z-10 flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between mr-0 xl:mr-20">
            <div className="flex flex-col gap-4 md:flex-row md:items-center">
              <div className="relative flex h-12 w-12 md:h-13 md:w-13 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-primary to-orange-500 text-white shadow-md shadow-primary/20 hover:rotate-6 transition-transform duration-300">
                <Zap className="h-5 w-5 fill-current" />
              </div>

              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2 py-0.5 text-[8px] font-black uppercase tracking-[0.2em] text-primary border border-primary/20">
                  <span className="relative flex h-1 w-1">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1 w-1 bg-primary"></span>
                  </span>
                  Limited Time Event
                </div>
                <h2 className="mt-1 text-2xl font-heading font-black tracking-tight text-zinc-900 md:text-3xl leading-none">
                  Flash <span className="bg-gradient-to-r from-primary to-orange-600 bg-clip-text text-transparent italic font-serif">Sale</span>
                </h2>
                <p className="mt-1 max-w-xl text-[11px] md:text-xs font-semibold leading-relaxed text-zinc-600">
                  Dhaka&apos;s fastest-moving tech products at jaw-dropping discounts. Stock is extremely limited.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6 shrink-0">
              <div className="flex items-center gap-3">
                <p className="text-[8px] font-black uppercase tracking-[0.2em] text-zinc-400">
                  Ends In
                </p>
                <CountdownTimer />
              </div>

              <Link href="/offers">
                <Button className="h-9 md:h-10 rounded-lg bg-zinc-950 hover:bg-zinc-900 text-white font-extrabold uppercase text-[10px] tracking-wider px-6 shadow-md transition-all duration-300 border border-zinc-800">
                  View All Offers
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Categories Selector */}
        <div className="mt-10">
          <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between px-1">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-2.5 py-0.5 text-[9px] font-black uppercase tracking-[0.2em] text-primary border border-orange-100">
                Category Selection
              </div>
              <h3 className="mt-2 text-2xl font-heading font-black tracking-tight text-zinc-900 leading-none">
                Pick your discount zone
              </h3>
            </div>
            <p className="max-w-[260px] text-xs font-semibold leading-relaxed text-zinc-500 md:text-right">
              Quickly switch categories to discover flash deals live right now.
            </p>
          </div>

          <div className="flex overflow-x-auto no-scrollbar gap-2.5 pb-2 md:pb-0 md:flex-wrap">
            {categories.map((category) => {
              const IconComponent = iconMap[category.icon] || Smartphone;
              const isActive = activeCategory === category.name;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.name)}
                  className={[
                    "flex items-center gap-2 rounded-full px-4 py-2 border transition-all duration-300 select-none group",
                    isActive
                      ? "bg-primary border-primary text-white shadow-md shadow-primary/20 scale-102"
                      : "bg-white border-zinc-200 text-zinc-600 hover:bg-orange-50/20 hover:border-orange-200/50 hover:text-zinc-900"
                  ].join(" ")}
                >
                  <IconComponent className={[
                    "h-4 w-4 transition-colors",
                    isActive ? "text-white" : "text-zinc-400 group-hover:text-primary"
                  ].join(" ")} />
                  <span className="text-xs font-bold tracking-tight">
                    {category.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8">
          {saleProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3.5">
              {saleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="rounded-[2rem] border border-dashed border-primary/25 bg-primary/5 px-6 py-14 text-center">
              <p className="text-lg font-bold text-[#2a2018]">No flash deals in this category yet.</p>
              <p className="mt-2 text-sm text-[#7f6b5d]">
                Try another category or visit the offers page for more discounts.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default FlashSaleSection;
