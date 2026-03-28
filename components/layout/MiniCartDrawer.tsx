"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useCartStore } from '@/store/cartStore';
import { SheetHeader, SheetTitle } from '@/components/ui/sheet';

const MiniCartDrawer = () => {
  const { items, removeItem, updateQuantity, totalPrice } = useCartStore();

  return (
    <div className="flex flex-col h-full bg-white">
      <SheetHeader className="p-4 border-b">
        <SheetTitle className="flex items-center gap-2">
          <ShoppingBag className="text-primary" />
          Your Shopping Cart
        </SheetTitle>
      </SheetHeader>

      <ScrollArea className="flex-grow p-4">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <div className="w-20 h-20 bg-primary-light rounded-full flex items-center justify-center mb-4">
              <ShoppingBag className="w-10 h-10 text-primary opacity-50" />
            </div>
            <p className="text-gray font-medium">Your cart is empty</p>
            <Button asChild variant="link" className="text-primary mt-2">
              <Link href="/products">Browse Products</Link>
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4 group">
                <div className="relative w-20 h-20 bg-muted rounded-lg overflow-hidden flex-shrink-0 border">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <div className="flex-grow min-w-0">
                  <div className="flex justify-between items-start gap-2">
                    <h4 className="font-bold text-sm text-dark truncate leading-tight">
                      {item.name}
                    </h4>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-gray hover:text-destructive transition-colors"
                    >
                      <X size={16} />
                    </button>
                  </div>
                  <p className="text-primary font-bold text-sm mt-1">
                    ৳{item.price.toLocaleString()}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex items-center border rounded-md">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 hover:bg-muted text-gray"
                        disabled={item.quantity <= 1}
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center text-xs font-bold text-dark">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:bg-muted text-gray"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </ScrollArea>

      <div className="p-4 border-t bg-gray-50">
        <div className="flex justify-between items-center mb-4">
          <span className="text-gray font-medium">Subtotal</span>
          <span className="text-xl font-bold font-price text-primary">
            ৳{totalPrice().toLocaleString()}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" asChild className="border-primary text-primary hover:bg-primary-light">
            <Link href="/cart">View Cart</Link>
          </Button>
          <Button className="bg-primary hover:bg-primary-dark shadow-lg shadow-primary/20" asChild disabled={items.length === 0}>
            <Link href="/checkout">Checkout</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MiniCartDrawer;
