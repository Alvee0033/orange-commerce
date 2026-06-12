"use client";

import React from 'react';
import Link from 'next/link';
import { routeBuilders, routes } from '@/lib/routes';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { 
  Package, 
  ChevronRight, 
  Search, 
  Clock, 
  Truck, 
  CheckCircle2, 
  XCircle,
  ShoppingBag,
  ExternalLink
} from 'lucide-react';
import { useOrderStore } from '@/store/orderStore';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const statusConfig: any = {
  processing: { color: 'bg-blue-100 text-blue-600', icon: Clock, label: 'Processing' },
  shipped: { color: 'bg-purple-100 text-purple-600', icon: Truck, label: 'Shipped' },
  delivered: { color: 'bg-green-100 text-green-600', icon: CheckCircle2, label: 'Delivered' },
  cancelled: { color: 'bg-red-100 text-red-600', icon: XCircle, label: 'Cancelled' },
};

const MyOrdersPage = () => {
  const orders = useOrderStore((state) => state.orders);

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-heading font-extrabold text-dark tracking-tight">
              My <span className="text-primary">Orders</span>
            </h1>
            <p className="text-gray font-medium mt-1">Track and manage your order history</p>
          </div>
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray group-focus-within:text-primary transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search orders..." 
              className="h-12 pl-12 pr-6 rounded-2xl border-none bg-white shadow-sm focus:ring-2 focus:ring-primary w-full md:w-64 transition-all"
            />
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white rounded-[2.5rem] p-16 text-center border border-dashed border-gray-200">
            <div className="w-20 h-20 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
              <Package size={40} />
            </div>
            <h3 className="text-xl font-bold text-dark mb-2">No orders yet</h3>
            <p className="text-gray mb-8 max-w-sm mx-auto">Looks like you haven't placed any orders yet. Start shopping to see them here!</p>
            <Button asChild className="bg-primary hover:bg-primary-dark rounded-xl px-8 h-12 font-bold">
              <Link href={routes.products}>Explore Products</Link>
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order, index) => {
              const status = statusConfig[order.status];
              const StatusIcon = status.icon;
              
              return (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  key={order.id}
                  className="bg-white rounded-[2rem] border overflow-hidden hover:shadow-xl hover:shadow-primary/5 transition-all group"
                >
                  {/* Order Header */}
                  <div className="p-6 md:p-8 border-b bg-gray-50/50 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-2xl ${status.color}`}>
                        <StatusIcon size={24} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-bold text-gray uppercase tracking-widest">Order ID:</span>
                          <span className="text-sm font-black text-dark">{order.id}</span>
                        </div>
                        <p className="text-xs font-medium text-gray">Placed on {new Date(order.date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className={`${status.color} border-none font-bold px-4 py-1.5 rounded-full`}>
                        {status.label}
                      </Badge>
                      <Link 
                        href={routeBuilders.trackOrderById(order.id)}
                        className="p-2 rounded-xl bg-white border text-gray hover:text-primary hover:border-primary transition-all shadow-sm"
                        title="Track Order"
                      >
                        <ExternalLink size={18} />
                      </Link>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="p-6 md:p-8">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                      <div className="flex flex-wrap gap-4 items-center">
                        {order.items.slice(0, 3).map((item) => (
                          <div key={item.id} className="relative w-16 h-16 rounded-2xl bg-muted border overflow-hidden shadow-sm group-hover:scale-105 transition-transform">
                            <Image src={item.image} alt={item.name} fill className="object-cover" />
                            {item.quantity > 1 && (
                              <span className="absolute -top-1 -right-1 bg-dark text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                                {item.quantity}
                              </span>
                            )}
                          </div>
                        ))}
                        {order.items.length > 3 && (
                          <div className="w-16 h-16 rounded-2xl bg-muted border flex items-center justify-center text-xs font-black text-gray uppercase">
                            +{order.items.length - 3} more
                          </div>
                        )}
                        <div className="ml-2">
                           <p className="font-bold text-dark text-sm leading-tight">
                             {order.items[0].name}
                             {order.items.length > 1 && <span className="text-gray font-medium"> & {order.items.length - 1} other items</span>}
                           </p>
                           <p className="text-xs text-gray mt-1">Payment: <span className="capitalize">{order.paymentMethod}</span></p>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <p className="text-xs font-bold text-gray uppercase tracking-widest text-right">Total Amount</p>
                        <p className="text-2xl font-price font-black text-primary">৳{order.totalAmount.toLocaleString()}</p>
                        <Button variant="ghost" asChild className="p-0 h-auto hover:bg-transparent text-primary font-bold group">
                           <Link href={routeBuilders.orderDetail(order.id)} className="flex items-center gap-1 group-hover:gap-2 transition-all">
                             View Details <ChevronRight size={14} />
                           </Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Support Section */}
        <div className="mt-16 bg-primary-light/20 p-8 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-6 border border-primary/5">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm">
              <Clock size={24} />
            </div>
            <div>
              <h4 className="font-bold text-dark">Need help with an order?</h4>
              <p className="text-xs text-gray font-medium">Out support team is available 24/7 for you.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white rounded-xl font-bold">
              Chat Support
            </Button>
            <Button className="bg-primary hover:bg-primary-dark rounded-xl font-bold">
               Call Us
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyOrdersPage;
