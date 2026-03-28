"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Star, ShoppingCart, Heart, ShieldCheck, Truck, RefreshCw, Minus, Plus, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import products from '@/data/products.json';
import ProductCard from '@/components/product/ProductCard';

const ProductDetailPage = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === id) || products[0];
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(product.image);
  
  const addItem = useCartStore(state => state.addItem);
  const { toggleItem, isInWishlist } = useWishlistStore();
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity,
    });
    toast.success("Added to cart successfully!");
  };

  const handleToggleWishlist = () => {
    toggleItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    toast.success(inWishlist ? "Removed from wishlist" : "Added to wishlist");
  };

  return (
    <div className="bg-white">
      {/* Breadcrumbs */}
      <div className="bg-muted py-3">
        <div className="container mx-auto px-4 text-xs font-medium text-gray flex gap-2">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-primary transition-colors">Products</Link>
          <span>/</span>
          <span className="text-dark font-bold">{product.name}</span>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 md:py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Gallery */}
          <div className="space-y-4">
            <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden bg-muted border group">
              <Image
                src={activeImage}
                alt={product.name}
                fill
                className="object-contain transition-transform duration-700 group-hover:scale-105"
              />
              <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-gray hover:text-primary transition-colors">
                <Share2 size={20} />
              </button>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[product.image, ...Array(3).fill('https://placehold.co/400x400/FF6B00/white?text=Detail+View')].map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(img as string)}
                  className={`relative h-24 rounded-lg overflow-hidden border-2 transition-all ${
                    activeImage === img ? 'border-primary' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <Image src={img as string} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Badge className="bg-primary-light text-primary border-none font-bold uppercase tracking-wider">
                  {product.category}
                </Badge>
                {product.isHot && <Badge className="bg-orange-500 text-white border-none uppercase">HOT</Badge>}
                <span className={`text-sm font-bold ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {product.stock > 0 ? '• In Stock' : '• Out of Stock'}
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-heading font-extrabold text-dark leading-tight">
                {product.name}
              </h1>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={16} 
                        className={i < Math.floor(Number(product.rating)) ? "fill-orange-400 text-orange-400" : "text-gray-300"} 
                      />
                    ))}
                  </div>
                  <span className="text-sm font-bold text-dark">{product.rating}</span>
                  <span className="text-sm text-gray font-medium">({product.reviewCount} Reviews)</span>
                </div>
                <span className="text-sm text-gray font-medium">SKU: OC-8829-{product.id}</span>
              </div>
            </div>

            <div className="bg-primary-light/30 p-6 rounded-2xl border border-primary-light inline-block w-full">
              <div className="flex items-end gap-3 mb-2">
                <span className="text-3xl md:text-5xl font-price font-extrabold text-primary">
                  ৳{product.price.toLocaleString()}
                </span>
                {product.discount > 0 && (
                  <>
                    <span className="text-xl text-gray line-through mb-1">
                      ৳{product.originalPrice.toLocaleString()}
                    </span>
                    <Badge className="bg-red-500 text-white border-none text-base mb-1">
                      SAVE {product.discount}%
                    </Badge>
                  </>
                )}
              </div>
              <p className="text-sm text-gray font-medium italic">Incl. all taxes. Free delivery in Dhaka.</p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="flex items-center border-2 border-primary/20 rounded-lg h-14 overflow-hidden bg-white">
                <button 
                  className="px-4 py-2 hover:bg-muted text-primary disabled:opacity-30"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus size={20} />
                </button>
                <div className="w-12 text-center text-lg font-bold text-dark">{quantity}</div>
                <button 
                  className="px-4 py-2 hover:bg-muted text-primary"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <Plus size={20} />
                </button>
              </div>
              <Button 
                onClick={handleAddToCart}
                className="flex-grow h-14 bg-primary hover:bg-primary-dark text-white font-bold text-lg gap-3 shadow-xl shadow-primary/20 transition-all active:scale-95"
              >
                <ShoppingCart size={24} />
                ADD TO CART
              </Button>
              <Button 
                variant="outline"
                onClick={handleToggleWishlist}
                className={`h-14 w-14 border-2 p-0 ${inWishlist ? 'border-primary text-primary' : 'border-gray/20'}`}
              >
                <Heart size={24} className={inWishlist ? "fill-primary" : ""} />
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y py-6">
              {[
                { icon: ShieldCheck, text: "100% Genuine Product" },
                { icon: Truck, text: "Fastest Home Delivery" },
                { icon: RefreshCw, text: "Easy Return Policy" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-sm font-bold text-gray uppercase tracking-tighter">
                  <item.icon className="text-primary" size={20} />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-dark uppercase tracking-widest text-xs">Quick Specifications</h4>
              <div className="grid grid-cols-2 gap-x-8 gap-y-3">
                {product.specs.map((spec, i) => (
                  <div key={i} className="flex justify-between border-b border-dashed pb-2">
                    <span className="text-sm text-gray font-medium">{spec.key}</span>
                    <span className="text-sm text-dark font-bold">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-16 bg-white border rounded-2xl overflow-hidden shadow-sm">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="bg-muted w-full justify-start h-16 rounded-none border-b p-0">
              {["Description", "Specifications", "Reviews"].map((tab) => (
                <TabsTrigger 
                  key={tab.toLowerCase()} 
                  value={tab.toLowerCase()}
                  className="h-full px-8 data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:border-t-2 data-[state=active]:border-primary rounded-none font-bold"
                >
                  {tab}
                </TabsTrigger>
              ))}
            </TabsList>
            <div className="p-8 md:p-12">
              <TabsContent value="description" className="space-y-6 mt-0">
                <h3 className="text-2xl font-bold text-dark">About this {product.category}</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {product.description}
                </p>
                <div className="grid md:grid-cols-2 gap-8 mt-8">
                  <div className="bg-primary-light/20 p-6 rounded-xl">
                    <h4 className="font-bold text-primary mb-3">Key Features</h4>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                        <li>Official {product.brand} Bangladesh Warranty</li>
                        <li>High-quality performance and endurance</li>
                        <li>Ergonomic and modern design aesthetics</li>
                        <li>Advanced connectivity features</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-xl">
                    <h4 className="font-bold text-dark mb-3">In the Box</h4>
                    <p className="text-gray-600">Main Unit, User Manual, Warranty Card, Charging Cable (if applicable).</p>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="specifications" className="mt-0">
                <div className="max-w-2xl overflow-hidden border rounded-lg">
                  <table className="w-full text-left">
                    <tbody>
                      {product.specs.map((spec, i) => (
                        <tr key={i} className={i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                          <td className="px-6 py-4 text-sm font-bold text-gray-700 w-1/3 border-r">{spec.key}</td>
                          <td className="px-6 py-4 text-sm text-dark font-medium">{spec.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </TabsContent>
              <TabsContent value="reviews" className="mt-0">
                <div className="flex flex-col items-center justify-center py-12 text-center bg-gray-50 rounded-xl">
                  <div className="text-5xl font-extrabold text-dark mb-2">{product.rating}</div>
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={24} className={i < 4 ? "fill-primary text-primary" : "text-gray-300"} />
                    ))}
                  </div>
                  <p className="text-gray font-medium mb-6">Based on {product.reviewCount} customer reviews</p>
                  <Button variant="outline" className="border-primary text-primary font-bold">Write a Review</Button>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </div>

        {/* Related Products */}
        <div className="mt-20">
          <h2 className="text-2xl font-heading font-extrabold text-dark border-l-4 border-primary pl-4 mb-8">Related Products</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {products
              .filter(p => p.category === product.category && p.id !== product.id)
              .slice(0, 5)
              .map(p => (
                <ProductCard key={p.id} product={p} />
              ))
            }
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
