"use client";

import React, { Suspense } from 'react';
import Link from 'next/link';
import { routeBuilders, routes } from '@/lib/routes';
import { motion } from 'framer-motion';
import { CheckCircle2, Truck, ShoppingBag, ArrowRight, Printer, Share2 } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';

const OrderSuccessContent = () => {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId') || "OC-NEW-ORDER";

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl w-full bg-white rounded-[2.5rem] shadow-2xl shadow-primary/5 border border-white p-8 md:p-12 text-center"
      >
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", damping: 12, delay: 0.2 }}
          className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8"
        >
          <CheckCircle2 size={48} />
        </motion.div>

        <h1 className="text-3xl md:text-4xl font-heading font-extrabold text-dark mb-4 tracking-tight">
          Order <span className="text-primary">Confirmed!</span>
        </h1>
        <p className="text-gray text-lg mb-8 max-w-md mx-auto">
          Thank you for your purchase. Your order has been placed successfully and is being processed.
        </p>

        <div className="bg-primary-light/30 rounded-3xl p-6 mb-10 inline-block w-full max-w-sm">
          <p className="text-xs font-bold text-primary uppercase tracking-[0.2em] mb-2">Order ID</p>
          <h2 className="text-2xl font-black text-dark tracking-wider">{orderId}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
          <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100 group hover:border-primary/20 transition-all">
            <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center text-primary mb-4 shadow-sm">
              <Truck size={20} />
            </div>
            <h4 className="font-bold text-dark text-left mb-1">Track Order</h4>
            <p className="text-gray text-xs text-left mb-4">See exactly where your package is in real-time.</p>
            <Button asChild variant="link" className="p-0 h-auto text-primary font-bold group-hover:translate-x-1 transition-transform">
              <Link href={routeBuilders.trackOrderById(orderId)}>Track Now <ArrowRight size={14} className="ml-1" /></Link>
            </Button>
          </div>

          <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100 group hover:border-primary/20 transition-all">
            <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center text-primary mb-4 shadow-sm">
              <ShoppingBag size={20} />
            </div>
            <h4 className="font-bold text-dark text-left mb-1">Continue Shopping</h4>
            <p className="text-gray text-xs text-left mb-4">Explore more gadgets and tech accessories.</p>
            <Button asChild variant="link" className="p-0 h-auto text-primary font-bold group-hover:translate-x-1 transition-transform">
              <Link href={routes.products}>Go to Shop <ArrowRight size={14} className="ml-1" /></Link>
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-8 border-t">
          <button className="flex items-center gap-2 text-sm font-bold text-gray hover:text-primary transition-colors">
            <Printer size={16} /> Print Receipt
          </button>
          <div className="w-1 h-1 bg-gray/20 rounded-full" />
          <button className="flex items-center gap-2 text-sm font-bold text-gray hover:text-primary transition-colors">
            <Share2 size={16} /> Share Details
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const OrderSuccessPage = () => {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <OrderSuccessContent />
    </Suspense>
  )
}

export default OrderSuccessPage;
