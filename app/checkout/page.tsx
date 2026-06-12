"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { routes } from '@/lib/routes';
import { CreditCard, Truck, ShieldCheck, MapPin, Phone, Mail, User, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useCartStore } from '@/store/cartStore';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { useOrderStore, Order } from '@/store/orderStore';

const CheckoutPage = () => {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCartStore();
  const addOrder = useOrderStore((state) => state.addOrder);
  const [paymentMethod, setPaymentMethod] = useState('cod');

  const subtotal = totalPrice();
  const shipping = items.length > 0 ? 100 : 0;
  const total = subtotal + shipping;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    
    const orderId = "OC-" + Math.random().toString(36).substr(2, 9).toUpperCase();
    
    const newOrder: Order = {
      id: orderId,
      date: new Date().toISOString(),
      items: items.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image
      })),
      totalAmount: total,
      status: 'processing',
      paymentMethod,
      shippingAddress: "Customer Address Details" // Ideally gathered from form
    };

    addOrder(newOrder);
    toast.success("Order placed successfully! Redirecting...");
    
    setTimeout(() => {
      clearCart();
      router.push(`${routes.checkoutSuccess}?orderId=${orderId}`);
    }, 2000);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
        <Button asChild><Link href={routes.products}>Go Shopping</Link></Button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-heading font-extrabold text-dark mb-10 text-center md:text-left">
          Checkout <span className="text-primary">Process</span>
        </h1>

        <form onSubmit={handlePlaceOrder} className="grid lg:grid-cols-3 gap-8">
          {/* Form Side */}
          <div className="lg:col-span-2 space-y-8">
            {/* Billing Details */}
            <div className="bg-white rounded-2xl shadow-sm border p-6 md:p-8">
              <div className="flex items-center gap-3 mb-8 border-b pb-4">
                <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center text-primary">
                  <User size={20} />
                </div>
                <h3 className="text-xl font-bold text-dark">Customer Information</h3>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="fullName" className="font-bold text-sm text-gray flex items-center gap-2">
                    <User size={14} className="text-primary" /> Full Name *
                  </Label>
                  <Input id="fullName" placeholder="Enter your full name" required className="h-12 rounded-xl focus-visible:ring-primary" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="font-bold text-sm text-gray flex items-center gap-2">
                    <Phone size={14} className="text-primary" /> Phone Number *
                  </Label>
                  <Input id="phone" placeholder="01XXXXXXXXX" required className="h-12 rounded-xl focus-visible:ring-primary" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <Label htmlFor="email" className="font-bold text-sm text-gray flex items-center gap-2">
                    <Mail size={14} className="text-primary" /> Email Address
                  </Label>
                  <Input id="email" type="email" placeholder="email@example.com" className="h-12 rounded-xl focus-visible:ring-primary" />
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-white rounded-2xl shadow-sm border p-6 md:p-8">
              <div className="flex items-center gap-3 mb-8 border-b pb-4">
                <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center text-primary">
                  <MapPin size={20} />
                </div>
                <h3 className="text-xl font-bold text-dark">Shipping Address</h3>
              </div>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="address" className="font-bold text-sm text-gray">Full Address *</Label>
                  <Input id="address" placeholder="House no, Road no, Area..." required className="h-12 rounded-xl focus-visible:ring-primary" />
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="city" className="font-bold text-sm text-gray">City / Town *</Label>
                    <Input id="city" placeholder="Dhaka" required className="h-12 rounded-xl focus-visible:ring-primary" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="area" className="font-bold text-sm text-gray">Area / District *</Label>
                    <Input id="area" placeholder="Gulshan" required className="h-12 rounded-xl focus-visible:ring-primary" />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-2xl shadow-sm border p-6 md:p-8">
               <div className="flex items-center gap-3 mb-8 border-b pb-4">
                <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center text-primary">
                  <CreditCard size={20} />
                </div>
                <h3 className="text-xl font-bold text-dark">Payment Method</h3>
              </div>

              <RadioGroup defaultValue="cod" onValueChange={setPaymentMethod} className="space-y-4">
                <div className={`flex items-center space-x-4 border-2 p-4 rounded-xl cursor-pointer transition-all ${paymentMethod === 'cod' ? 'border-primary bg-primary-light/10 ring-1 ring-primary' : 'border-gray/10'}`}>
                  <RadioGroupItem value="cod" id="cod" className="text-primary border-primary" />
                  <Label htmlFor="cod" className="flex-grow font-bold text-dark cursor-pointer">
                    Cash on Delivery
                    <p className="font-normal text-xs text-gray mt-1 italic">Pay when you receive the product.</p>
                  </Label>
                  <Truck className="text-primary" />
                </div>

                <div className={`flex items-center space-x-4 border-2 p-4 rounded-xl cursor-pointer transition-all ${paymentMethod === 'bkash' ? 'border-primary bg-primary-light/10 ring-1 ring-primary' : 'border-gray/10'}`}>
                  <RadioGroupItem value="bkash" id="bkash" className="text-primary border-primary" />
                  <Label htmlFor="bkash" className="flex-grow font-bold text-dark cursor-pointer flex items-center gap-3">
                    bKash / Mobile Banking
                    <div className="px-2 py-0.5 bg-pink-500 text-white text-[10px] rounded uppercase font-bold">Recommended</div>
                  </Label>
                  <div className="text-xs font-black text-pink-600">bKash</div>
                </div>

                <div className={`flex items-center space-x-4 border-2 p-4 rounded-xl cursor-pointer transition-all ${paymentMethod === 'card' ? 'border-primary bg-primary-light/10 ring-1 ring-primary' : 'border-gray/10'}`}>
                  <RadioGroupItem value="card" id="card" className="text-primary border-primary" />
                  <Label htmlFor="card" className="flex-grow font-bold text-dark cursor-pointer">Online Payment (Card/Banking)</Label>
                  <CreditCard className="text-gray" />
                </div>
              </RadioGroup>
            </div>
          </div>

          {/* Summary Side */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border p-6 md:p-8 space-y-6 sticky top-32">
              <h3 className="text-xl font-bold text-dark pb-4 border-b">Order Summary</h3>
              
              <div className="max-h-64 overflow-y-auto no-scrollbar space-y-4 pr-2">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 items-center animate-fade-in">
                    <div className="relative w-14 h-14 rounded-lg bg-muted border overflow-hidden flex-shrink-0">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-grow min-w-0">
                      <h4 className="font-bold text-xs text-dark truncate leading-tight mb-1">{item.name}</h4>
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] text-gray uppercase font-bold">Qty: {item.quantity}</span>
                        <span className="text-sm font-bold text-primary">৳{(item.price * item.quantity).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-6 border-t space-y-3">
                <div className="flex justify-between text-sm text-gray font-medium">
                  <span>Subtotal</span>
                  <span className="text-dark font-bold font-price">৳{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm text-gray font-medium">
                  <span>Shipping Fee</span>
                  <span className="text-dark font-bold font-price">৳{shipping.toLocaleString()}</span>
                </div>
                <div className="pt-4 flex justify-between items-center border-t border-dashed">
                  <span className="font-bold text-dark">Total Payable</span>
                  <span className="text-2xl font-price font-extrabold text-primary">
                    ৳{total.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="bg-muted p-4 rounded-xl space-y-3">
                 <div className="flex items-center gap-2 text-[10px] font-bold text-green-600 uppercase tracking-widest">
                   <ShieldCheck size={14} /> Official Warranty Included
                 </div>
                 <div className="flex items-center gap-2 text-[10px] font-bold text-primary uppercase tracking-widest">
                   <Truck size={14} /> Express Nationwide Delivery
                 </div>
              </div>

              <Button type="submit" className="w-full h-14 bg-primary hover:bg-primary-dark text-white font-bold text-lg rounded-xl shadow-xl shadow-primary/20 transition-all hover:-translate-y-1 active:scale-95">
                PLACE ORDER <ChevronRight className="ml-2" />
              </Button>
              
              <p className="text-[10px] text-gray text-center font-medium leading-relaxed">
                By placing an order, you agree to Orange Commerce's <Link href={routes.terms} className="text-primary underline">Terms of Service</Link> and <Link href={routes.privacy} className="text-primary underline">Privacy Policy</Link>.
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;
