"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Trash2, Minus, Plus, ShoppingBag, ArrowLeft, Ticket } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCartStore } from '@/store/cartStore';

const CartPage = () => {
  const { items, removeItem, updateQuantity, totalPrice } = useCartStore();
  const subtotal = totalPrice();
  const shipping = items.length > 0 ? 100 : 0;
  const total = subtotal + shipping;

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/products" className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-gray hover:text-primary transition-all">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-3xl font-heading font-extrabold text-dark tracking-tight">
            My <span className="text-primary">Shopping Cart</span>
          </h1>
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-2xl p-20 text-center shadow-sm border">
            <div className="w-24 h-24 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-8">
              <ShoppingBag className="w-12 h-12 text-primary opacity-50" />
            </div>
            <h2 className="text-2xl font-bold text-dark mb-4">Your cart feels a bit light</h2>
            <p className="text-gray mb-8 max-w-sm mx-auto">Looks like you haven't added any gadgets to your cart yet. Let's find something amazing for you!</p>
            <Button asChild className="bg-primary hover:bg-primary-dark font-bold px-10 h-14 text-lg rounded-xl">
              <Link href="/products">CONTINUE SHOPPING</Link>
            </Button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {items.map((item) => (
                  <div 
                    key={item.id} 
                    className="relative bg-white rounded-2xl border border-zinc-150 p-4 flex flex-col justify-between shadow-sm hover:shadow-[0_12px_24px_-8px_rgba(255,107,0,0.12)] hover:border-primary/30 transition-all duration-300 group"
                  >
                    {/* Top Row: Square Image & Remove Button */}
                    <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-zinc-50 border border-zinc-100 flex items-center justify-center p-6 mb-4 flex-shrink-0">
                      <Image 
                        src={item.image} 
                        alt={item.name} 
                        fill 
                        className="object-contain p-4 group-hover:scale-105 transition-transform duration-300" 
                      />
                      
                      {/* Floating Remove Button */}
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white shadow-sm border border-zinc-100 flex items-center justify-center text-zinc-400 hover:text-red-500 hover:border-red-100 hover:shadow-md transition-all duration-200 active:scale-95"
                        title="Remove item"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    {/* Middle: Name and Price */}
                    <div className="flex-grow space-y-2 mb-4">
                      <div className="space-y-0.5">
                        <span className="text-[9px] font-bold text-primary/70 uppercase tracking-wider block">Tech Gadget</span>
                        <h3 className="font-extrabold text-sm text-zinc-900 leading-tight line-clamp-2 group-hover:text-primary transition-colors duration-200">
                          {item.name}
                        </h3>
                      </div>
                      
                      <div className="flex items-baseline justify-between pt-1">
                        <div className="text-xs text-zinc-400 font-medium">Unit Price:</div>
                        <div className="font-black text-sm text-zinc-900">৳{item.price.toLocaleString()}</div>
                      </div>
                    </div>

                    {/* Bottom: Action bar with Quantity and Total */}
                    <div className="border-t border-zinc-100 pt-3 flex items-center justify-between gap-4">
                      {/* Sleek Quantity Capsule */}
                      <div className="flex items-center border border-zinc-200 rounded-lg h-9 bg-zinc-50/50">
                        <button 
                          className="px-2.5 h-full hover:bg-zinc-100 text-zinc-500 hover:text-primary disabled:opacity-30 rounded-l-lg transition-colors"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-8 text-center font-bold text-xs text-zinc-800">{item.quantity}</span>
                        <button 
                          className="px-2.5 h-full hover:bg-zinc-100 text-zinc-500 hover:text-primary rounded-r-lg transition-colors"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      {/* Item Subtotal */}
                      <div className="text-right">
                        <div className="text-[9px] text-zinc-400 font-extrabold uppercase tracking-widest leading-none">Subtotal</div>
                        <div className="font-price font-extrabold text-primary text-base mt-0.5">
                          ৳{(item.price * item.quantity).toLocaleString()}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 py-4">
                 <Button variant="outline" asChild className="border-primary text-primary hover:bg-white rounded-xl h-12 px-8 font-bold">
                   <Link href="/products" className="flex items-center gap-2 italic">
                     <ArrowLeft size={16} /> Continue Shopping
                   </Link>
                 </Button>
                 <Button variant="ghost" onClick={() => useCartStore.getState().clearCart()} className="text-gray hover:text-red-500 font-bold">
                   Clear Shopping Cart
                 </Button>
              </div>
            </div>

            {/* Order Summary */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-sm border p-6 md:p-8 space-y-6">
                <h3 className="text-xl font-bold text-dark pb-4 border-b">Order Summary</h3>
                
                <div className="space-y-4">
                  <div className="flex justify-between text-gray font-medium">
                    <span>Subtotal</span>
                    <span className="text-dark font-bold font-price">৳{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray font-medium">
                    <span>Shipping Fee</span>
                    <span className="text-dark font-bold font-price">৳{shipping.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray font-medium pt-2">
                    <span>Discount</span>
                    <span className="text-green-600 font-bold font-price">-৳0</span>
                  </div>
                </div>
                
                <div className="pt-6 border-t flex justify-between items-center">
                  <span className="text-lg font-bold text-dark">Total</span>
                  <span className="text-3xl font-price font-extrabold text-primary">
                    ৳{total.toLocaleString()}
                  </span>
                </div>
                
                <div className="space-y-4 pt-4">
                  <div className="flex gap-2">
                    <div className="relative flex-grow">
                      <Ticket className="absolute left-3 top-1/2 -translate-y-1/2 text-gray" size={16} />
                      <Input placeholder="Coupon code" className="pl-10 h-12 rounded-xl focus-visible:ring-primary" />
                    </div>
                    <Button variant="outline" className="h-12 border-primary text-primary font-bold rounded-xl px-6">
                      Apply
                    </Button>
                  </div>
                  
                  <Button asChild className="w-full h-14 bg-primary hover:bg-primary-dark text-white font-bold text-lg rounded-xl shadow-xl shadow-primary/20 transition-all active:scale-95">
                    <Link href="/checkout">PROCEED TO CHECKOUT</Link>
                  </Button>
                </div>

                <div className="pt-6 space-y-4">
                   <p className="text-xs text-gray text-center font-bold uppercase tracking-widest">Safe & Secure Payments</p>
                   <div className="flex justify-center flex-wrap gap-4 grayscale opacity-60">
                     <div className="px-2 py-1 bg-gray-100 rounded text-[10px] font-bold">BKASH</div>
                     <div className="px-2 py-1 bg-gray-100 rounded text-[10px] font-bold">NAGAD</div>
                     <div className="px-2 py-1 bg-gray-100 rounded text-[10px] font-bold">VISA</div>
                     <div className="px-2 py-1 bg-gray-100 rounded text-[10px] font-bold">COD</div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
