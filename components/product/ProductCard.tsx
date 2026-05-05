"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Heart, ShoppingCart, Star, Eye, Zap, TrendingUp, ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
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
  };
}

const ProductCard = ({ product }: ProductProps) => {
  const [mounted, setMounted] = React.useState(false);
  const [isHovered, setIsHovered] = React.useState(false);
  const router = useRouter();
  const addItem = useCartStore((state) => state.addItem);
  const { toggleItem, isInWishlist } = useWishlistStore();
  
  React.useEffect(() => {
    setMounted(true);
  }, []);

  const inWishlist = mounted ? isInWishlist(product.id) : false;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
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

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
      className="group relative h-full flex flex-col bg-white rounded-[2rem] border border-gray-100 shadow-[0_4px_15px_-5px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-10px_rgba(255,107,0,0.12)] overflow-hidden transition-all duration-500"
    >
      {/* Dynamic Aura Background */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute inset-0 pointer-events-none z-0"
          >
            <div className="absolute -top-[10%] -left-[10%] w-[120%] h-[120%] bg-[radial-gradient(circle_at_50%_50%,rgba(255,107,0,0.06)_0%,transparent_70%)]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Glossy Reflection Overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out pointer-events-none z-20" />

      {/* Badges Container */}
      <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-30">
        {product.isNew && (
          <div className="px-2.5 py-0.5 bg-dark/95 backdrop-blur-md text-white text-[9px] font-black tracking-widest rounded-full border border-white/10 shadow-lg">
            NEW
          </div>
        )}
        {product.isHot && (
          <div className="px-2.5 py-0.5 bg-primary text-white text-[9px] font-black tracking-widest rounded-full shadow-lg">
            HOT
          </div>
        )}
      </div>

      {/* Visual Content Section (Strictly Square) */}
      <div className="relative aspect-square overflow-hidden bg-gradient-to-b from-gray-50/50 to-white flex-shrink-0 rounded-[1.5rem] m-1.5">
        <Link href={`/products/${product.id}`} className="block w-full h-full p-4 md:p-6 text-center">
          <motion.div
            animate={isHovered ? { scale: 1.05, y: -5 } : { scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="w-full h-full relative"
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.08)]"
              priority
            />
          </motion.div>
        </Link>
        
        {/* Floating Wishlist Button */}
        <div className="absolute top-2 right-2 z-30">
          <Button 
            size="icon"
            onClick={handleToggleWishlist}
            className={cn(
              "w-8 h-8 rounded-full transition-all duration-300",
              inWishlist 
                ? "bg-primary text-white" 
                : "bg-white/80 backdrop-blur-md text-dark hover:bg-primary hover:text-white shadow-sm"
            )}
          >
            <Heart size={14} className={cn(inWishlist && "fill-current")} />
          </Button>
        </div>

        {/* Discount Badge */}
        {product.discount > 0 && (
          <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-red-500 text-white text-[10px] font-black rounded-lg shadow-lg">
            -{product.discount}%
          </div>
        )}
      </div>

      {/* Product Details Section (Compressed) */}
      <div className="px-4 pb-4 pt-1 flex flex-col flex-grow relative z-10">
        <Link href={`/products/${product.id}`} className="group/title">
          <span className="text-[9px] font-black text-primary/70 uppercase tracking-widest block mb-0.5">
            {product.brand}
          </span>
          <h3 className="text-[14px] md:text-[15px] font-bold text-dark leading-tight group-hover/title:text-primary transition-colors duration-300 line-clamp-1">
            {product.name}
          </h3>
        </Link>

        {/* Rating Line */}
        <div className="flex items-center gap-1.5 mt-1 mb-2">
          <div className="flex items-center gap-0.5">
            <Star size={10} className="fill-primary text-primary" />
            <span className="text-[10px] font-black text-dark">{product.rating}</span>
          </div>
          <span className="text-[9px] text-gray/40 font-medium">({product.reviewCount})</span>
        </div>

        {/* Bottom Bar: Price & Action */}
        <div className="mt-auto flex items-center justify-between gap-2">
          <div className="flex flex-col">
            {product.discount > 0 && (
              <span className="text-[10px] text-gray/40 line-through font-bold leading-none mb-0.5">
                ৳{product.originalPrice.toLocaleString()}
              </span>
            )}
            <span className="text-[16px] md:text-[18px] font-black font-price text-dark tracking-tighter">
              <span className="text-[14px] mr-0.5">৳</span>
              {product.price.toLocaleString()}
            </span>
          </div>
          
          <motion.div whileTap={{ scale: 0.9 }}>
            <Button
              onClick={handleAddToCart}
              size="icon"
              className="w-9 h-9 rounded-xl bg-dark text-white hover:bg-primary transition-colors duration-300 shadow-lg"
            >
              <ShoppingCart size={16} />
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Subtle Border Hover Effect */}
      <div className="absolute inset-0 border border-primary/0 group-hover:border-primary/10 rounded-[2rem] pointer-events-none transition-colors duration-300 z-40" />
    </motion.div>
  );
};

export default ProductCard;

