"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { toast } from 'sonner';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ProductProps {
  product: {
    id: string;
    name: string;
    brand: string;
    category: string;
    price: number;
    originalPrice: number;
    discount: number;
    rating: string;
    reviewCount: number;
    image: string;
    badge: string | null;
    isNew: boolean;
    isSale: boolean;
    isHot: boolean;
    description?: string;
    specs?: { key: string; value: string }[];
  };
}

const ProductCard = ({ product }: ProductProps) => {
  const [mounted, setMounted] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const { toggleItem, isInWishlist } = useWishlistStore();
  
  useEffect(() => {
    setMounted(true);
  }, []);

  const inWishlist = mounted ? isInWishlist(product.id) : false;
  const shouldReduceMotion = useReducedMotion();
  const shouldAnimate = !shouldReduceMotion;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
    toast.success(`"${product.name}" added to cart`, {
      style: {
        background: 'rgba(255, 107, 0, 0.1)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 107, 0, 0.2)',
        color: '#FF6B00',
      }
    });
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    if (!inWishlist) {
      toast.success("Added to wishlist");
    }
  };

  const containerVariants: Variants = {
    rest: { 
      scale: 1,
      y: 0,
    },
    hover: shouldAnimate ? { 
      scale: 1.02, 
      y: -6,
      transition: { 
        type: "spring", 
        stiffness: 300, 
        damping: 25,
        mass: 0.8,
      }
    } : {},
  };

  const imageVariants: Variants = {
    rest: { scale: 1 },
    hover: { scale: 1.08 },
  };

  const overlayVariants: Variants = {
    rest: { 
      y: "100%", 
      opacity: 0,
    },
    hover: { 
      y: "0%", 
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 350,
        damping: 26,
        mass: 0.6,
        staggerChildren: 0.05,
        delayChildren: 0.05,
      },
    },
  };

  const contentVariants: Variants = {
    rest: { 
      opacity: 0, 
      y: 15,
      scale: 0.96,
    },
    hover: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 350,
        damping: 24,
        mass: 0.5,
      },
    },
  };

  const buttonVariants_motion: Variants = {
    rest: { scale: 1, y: 0 },
    hover: shouldAnimate ? { 
      scale: 1.03, 
      y: -1,
      transition: { 
        type: "spring", 
        stiffness: 450, 
        damping: 22 
      }
    } : {},
    tap: shouldAnimate ? { scale: 0.97 } : {},
  };

  const favoriteVariants: Variants = {
    rest: { scale: 1, rotate: 0 },
    favorite: { 
      scale: [1, 1.25, 1], 
      rotate: [0, 8, -8, 0],
      transition: { 
        duration: 0.4,
        ease: "easeInOut"
      }
    },
  };

  const ratingVal = parseFloat(product.rating) || 4.5;
  const warrantySpec = product.specs?.find(s => s.key === "Warranty")?.value || "1 Year Warranty";
  const conditionSpec = product.specs?.find(s => s.key === "Condition")?.value || "Brand New";

  return (
    <motion.div
      data-slot="product-reveal-card"
      initial="rest"
      whileHover="hover"
      variants={containerVariants}
      className={cn(
        "relative w-full h-full rounded-2xl border border-orange-100/75 bg-white text-zinc-900 overflow-hidden",
        "shadow-sm hover:shadow-[0_20px_40px_-10px_rgba(255,107,0,0.18)] hover:border-primary/60 cursor-pointer group flex flex-col transition-all duration-300"
      )}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] w-full bg-zinc-50 border-b border-zinc-100 overflow-hidden flex-shrink-0">
        <motion.div 
          variants={imageVariants}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="relative w-full h-full"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover"
          />
        </motion.div>
        
        {/* Favorite Button */}
        <motion.button
          onClick={handleToggleWishlist}
          variants={favoriteVariants}
          animate={inWishlist ? "favorite" : "rest"}
          className={cn(
            "absolute top-3 right-3 p-1.5 rounded-full backdrop-blur-md border shadow-sm z-30 transition-colors",
            inWishlist 
              ? "bg-primary border-primary text-white" 
              : "bg-white/90 border-zinc-200/50 text-zinc-500 hover:text-primary hover:border-primary"
          )}
        >
          <Heart className={cn("w-3.5 h-3.5", inWishlist && "fill-current")} />
        </motion.button>

        {/* Discount Badge */}
        {product.discount > 0 && (
          <div className="absolute top-3 left-3 bg-gradient-to-r from-primary to-orange-500 text-white px-2 py-0.5 rounded-full text-[10px] font-black shadow-sm z-20">
            {product.discount}% OFF
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-3.5 flex flex-col justify-between flex-grow space-y-2.5">
        {/* Brand & Title */}
        <div className="space-y-0.5">
          <span className="text-[8px] font-black text-primary/70 uppercase tracking-widest block">
            {product.brand}
          </span>
          <h3 className="text-xs font-extrabold text-zinc-900 leading-snug line-clamp-2 hover:text-primary transition-colors duration-200">
            {product.name}
          </h3>
        </div>

        {/* Rating & Price */}
        <div className="space-y-2">
          {/* Rating */}
          <div className="flex items-center gap-1">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "w-3 h-3",
                    i < Math.floor(ratingVal) 
                      ? "text-yellow-400 fill-current" 
                      : "text-zinc-200"
                  )}
                />
              ))}
            </div>
            <span className="text-[10px] font-bold text-zinc-400">
              ({product.reviewCount})
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-sm md:text-base font-black text-zinc-950 font-price">
              ৳{product.price.toLocaleString()}
            </span>
            {product.discount > 0 && (
              <span className="text-[10px] text-zinc-400 line-through font-bold">
                ৳{product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Reveal Overlay (Premium Light-Orange Theme) */}
      <motion.div
        variants={overlayVariants}
        className="absolute inset-0 bg-gradient-to-b from-orange-50/98 via-orange-50/98 to-orange-100/98 backdrop-blur-xl flex flex-col justify-end z-20 border-t border-orange-100 text-zinc-900"
      >
        <div className="p-3.5 space-y-3">
          {/* Product Description */}
          <motion.div variants={contentVariants} className="space-y-1">
            <h4 className="text-[10px] font-black text-zinc-900 uppercase tracking-wider">Product Details</h4>
            <p className="text-[10px] text-zinc-600 leading-relaxed line-clamp-3">
              {product.description || `Experience premium quality with this state-of-the-art ${product.category} from ${product.brand}.`}
            </p>
          </motion.div>

          {/* Features */}
          <motion.div variants={contentVariants}>
            <div className="grid grid-cols-2 gap-2 text-[8px]">
              <div className="bg-white/80 rounded-lg p-1.5 text-center border border-orange-200/50 shadow-sm">
                <div className="font-extrabold text-zinc-800">{warrantySpec}</div>
                <div className="text-primary/70 uppercase tracking-widest text-[6px] font-bold">Warranty</div>
              </div>
              <div className="bg-white/80 rounded-lg p-1.5 text-center border border-orange-200/50 shadow-sm">
                <div className="font-extrabold text-zinc-800">{conditionSpec}</div>
                <div className="text-primary/70 uppercase tracking-widest text-[6px] font-bold">Condition</div>
              </div>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div variants={contentVariants} className="space-y-1.5">
            <motion.button
              onClick={handleAddToCart}
              variants={buttonVariants_motion}
              initial="rest"
              whileHover="hover"
              whileTap="tap"
              className={cn(
                "w-full h-8 font-black text-[9px] tracking-wider uppercase rounded-lg cursor-pointer flex items-center justify-center gap-1.5 transition-all",
                "bg-primary text-white hover:bg-primary/95 shadow-md shadow-primary/20"
              )}
            >
              <ShoppingCart className="w-3 h-3" />
              Add to Cart
            </motion.button>
            
            <Link href={`/products/${product.id}`} className="block w-full">
              <motion.div
                variants={buttonVariants_motion}
                initial="rest"
                whileHover="hover"
                whileTap="tap"
                className={cn(
                  "w-full h-7 font-black text-[9px] tracking-wider uppercase rounded-lg border border-orange-200/80 bg-white hover:bg-orange-50 flex items-center justify-center text-zinc-800 hover:text-primary transition-all duration-200"
                )}
              >
                View Details
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProductCard;
