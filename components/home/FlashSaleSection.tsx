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
    <div className="flex items-center gap-3">
      {[
        { label: "Hr", value: timeLeft.hours },
        { label: "Min", value: timeLeft.minutes },
        { label: "Sec", value: timeLeft.seconds },
      ].map((item) => (
        <div
          key={item.label}
          className="min-w-[72px] rounded-2xl bg-white/10 px-3 py-3 text-center backdrop-blur"
        >
          <div className="font-price text-2xl font-black text-white">{format(item.value)}</div>
          <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">
            {item.label}
          </div>
        </div>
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
    <section className="overflow-x-hidden bg-white py-16">
      <div className="container mx-auto px-4">
        <div className="rounded-[2rem] bg-[linear-gradient(120deg,#151515_0%,#23170f_50%,#4a260c_100%)] px-6 py-8 shadow-[0_24px_70px_rgba(34,22,12,0.16)] md:px-8">
          <div className="flex flex-col gap-8 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <div className="flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-2xl md:rounded-[1.75rem] bg-[linear-gradient(180deg,#ff8a1c_0%,#ff6b00_100%)] shadow-[0_18px_40px_rgba(255,107,0,0.3)]">
                <Zap className="h-8 w-8 md:h-10 md:w-10 fill-white text-white" />
              </div>

              <div>
                <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.32em] text-primary/80">
                  Daily special
                </p>
                <h2 className="mt-1 md:mt-2 text-3xl font-black tracking-[-0.05em] text-white md:text-5xl">
                  Flash Sale
                </h2>
                <p className="mt-2 md:mt-3 max-w-xl text-xs md:text-base leading-relaxed text-white/70">
                  Today&apos;s fastest-moving deals across phones, laptops, and must-have tech.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-5 sm:items-start xl:items-end">
              <div>
                <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.28em] text-white/50">
                  Offer ends in
                </p>
                <CountdownTimer />
              </div>

              <Link href="/offers">
                <Button className="h-13 rounded-2xl bg-[linear-gradient(180deg,#ff8a1c_0%,#ff6b00_100%)] px-8 font-black uppercase tracking-wide text-white shadow-[0_14px_30px_rgba(255,107,0,0.28)] hover:opacity-95">
                  View All Offers
                </Button>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between px-2">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary/80">
                Categories
              </p>
              <h3 className="mt-1 text-2xl font-black tracking-tight text-[#1a1512]">
                Pick a deal zone
              </h3>
            </div>
            <p className="max-w-[200px] text-[12px] font-medium leading-relaxed text-[#8a796d] md:text-right">
              Compact icon selector with quick switching.
            </p>
          </div>

          <div className="flex overflow-x-auto no-scrollbar gap-3 md:gap-4 pb-4 md:pb-0 md:flex-wrap">
            {categories.map((category) => {
              const IconComponent = iconMap[category.icon] || Smartphone;
              const isActive = activeCategory === category.name;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.name)}
                  className={[
                    "flex min-w-[120px] flex-1 items-center gap-2.5 rounded-xl border p-2 transition-all duration-500 md:flex-initial",
                    isActive
                      ? "border-primary bg-white shadow-[0_15px_30px_rgba(255,107,0,0.1)] ring-1 ring-primary/10"
                      : "border-[#f2ebe4] bg-white/50 hover:bg-white hover:shadow-[0_8px_20px_rgba(0,0,0,0.03)]",
                  ].join(" ")}
                >
                  <div
                    className={[
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-all duration-500",
                      isActive 
                        ? "bg-primary text-white scale-105 shadow-md shadow-primary/10" 
                        : "bg-[#fff1e6] text-primary",
                    ].join(" ")}
                  >
                    <IconComponent className="h-4.5 w-4.5" />
                  </div>

                  <div className="flex flex-col items-start overflow-hidden">
                    <p className={[
                      "truncate text-[11px] font-black uppercase tracking-wide transition-colors duration-500",
                      isActive ? "text-[#1a1512]" : "text-[#5c4d43]"
                    ].join(" ")}>
                      {category.name}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8">
          {saleProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4 xl:grid-cols-5">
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
