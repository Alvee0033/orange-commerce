"use client";

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Package, 
  Truck, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  Phone,
  Box,
  ChevronRight,
  AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const TrackOrderContent = () => {
  const searchParams = useSearchParams();
  const initialId = searchParams.get('id') || '';
  
  const [orderId, setOrderId] = useState(initialId);
  const [trackingData, setTrackingData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTrack = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!orderId) return;

    setLoading(true);
    setError('');
    
    // Simulate API call
    setTimeout(() => {
      if (orderId.length < 5) {
        setError("Please enter a valid Order ID (e.g., OC-XXXXX)");
        setTrackingData(null);
      } else {
        setTrackingData({
          id: orderId,
          status: 'on-the-way',
          estimatedDelivery: 'Tomorrow, by 6:00 PM',
          steps: [
            { title: 'Order Placed', time: 'Oct 12, 10:30 AM', status: 'completed', icon: Box },
            { title: 'Processing', time: 'Oct 12, 02:15 PM', status: 'completed', icon: Clock },
            { title: 'Shipped', time: 'Oct 13, 09:00 AM', status: 'completed', icon: Truck },
            { title: 'On the Way', time: 'In Transit', status: 'current', icon: MapPin },
            { title: 'Delivered', time: 'Pending', status: 'future', icon: CheckCircle2 },
          ],
          customer: {
            name: "Customer Name",
            address: "House 12, Road 5, Dhanmondi, Dhaka",
            phone: "+880 17XX-XXXXXX"
          }
        });
      }
      setLoading(false);
    }, 1500);
  };

  // Auto track if ID is provided in URL
  React.useEffect(() => {
    if (initialId) {
      handleTrack();
    }
  }, [initialId]);

  return (
    <div className="bg-white min-h-screen py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-heading font-extrabold text-dark mb-4 tracking-tight">
            Track <span className="text-primary">Your Order</span>
          </h1>
          <p className="text-gray max-w-lg mx-auto font-medium">
            Enter your Order ID to see real-time updates on your delivery status.
          </p>
        </div>

        {/* Search Bar */}
        <div className="bg-primary-light/20 p-8 rounded-[2.5rem] mb-12">
          <form onSubmit={handleTrack} className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <Package className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={20} />
              <Input 
                value={orderId}
                onChange={(e) => setOrderId(e.target.value.toUpperCase())}
                placeholder="Enter Order ID (e.g. OC-A1B2C3D4)" 
                className="h-16 pl-12 pr-6 rounded-[1.5rem] border-none bg-white shadow-xl shadow-primary/5 text-lg font-bold focus-visible:ring-primary uppercase"
              />
            </div>
            <Button 
              type="submit" 
              disabled={loading}
              className="h-16 px-10 bg-primary hover:bg-primary-dark text-white rounded-[1.5rem] font-bold text-lg shadow-xl shadow-primary/20 transition-all hover:-translate-y-1 active:scale-95 disabled:opacity-70"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  TRACKING...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Search size={20} /> TRACK NOW
                </div>
              )}
            </Button>
          </form>
          {error && (
            <div className="mt-4 flex items-center gap-2 text-red-500 text-sm font-bold bg-red-50 p-3 rounded-xl border border-red-100 italic">
              <AlertCircle size={16} /> {error}
            </div>
          )}
        </div>

        <AnimatePresence>
          {trackingData && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              {/* Order Status Header */}
              <div className="bg-dark rounded-[2.5rem] p-8 md:p-12 text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl" />
                
                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                      <span className="text-primary font-bold uppercase tracking-[0.2em] text-[10px]">In Transit</span>
                    </div>
                    <h2 className="text-3xl font-black mb-1">Estimated Delivery</h2>
                    <p className="text-gray-400 font-bold">{trackingData.estimatedDelivery}</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-3xl border border-white/10 text-center min-w-[140px]">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Carrier</p>
                    <p className="font-black text-lg">Orange Express</p>
                  </div>
                </div>
              </div>

              {/* Progress Timeline */}
              <div className="bg-white rounded-[2.5rem] border p-8 md:p-12">
                <h3 className="text-xl font-bold text-dark mb-10 pb-4 border-b">Tracking Details</h3>
                
                <div className="relative">
                  {/* Vertical Line */}
                  <div className="absolute left-[23px] top-2 bottom-2 w-0.5 bg-gray-100 md:left-1/2 md:-ml-[1px]" />
                  
                  <div className="space-y-12">
                    {trackingData.steps.map((step: any, index: number) => {
                      const Icon = step.icon;
                      const isCompleted = step.status === 'completed';
                      const isCurrent = step.status === 'current';
                      
                      return (
                        <div key={index} className={`flex items-start md:items-center gap-6 md:justify-center relative ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                          {/* Info Side (Hidden on mobile grid, shown in flex) */}
                          <div className={`flex-grow md:w-1/2 hidden md:block ${index % 2 === 0 ? 'text-right pr-12' : 'text-left pl-12'}`}>
                            <h4 className={`font-black uppercase text-xs tracking-widest ${isCompleted ? 'text-gray' : isCurrent ? 'text-primary' : 'text-gray-300'}`}>
                              {step.title}
                            </h4>
                            <p className="text-sm font-bold text-dark mt-1">{step.time}</p>
                          </div>

                          {/* Icon Circle */}
                          <div className={`w-12 h-12 rounded-full z-10 flex items-center justify-center shrink-0 border-4 border-white shadow-xl ${
                            isCompleted ? 'bg-primary text-white' : 
                            isCurrent ? 'bg-white text-primary border-primary ring-4 ring-primary-light/50' : 
                            'bg-gray-100 text-gray-300'
                          }`}>
                            <Icon size={20} />
                          </div>

                          {/* Mobile Info + Desktop Opposite Side */}
                          <div className={`flex-grow md:w-1/2 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12 md:text-right'}`}>
                            <div className="md:hidden">
                              <h4 className={`font-black uppercase text-[10px] tracking-widest ${isCompleted ? 'text-gray' : isCurrent ? 'text-primary' : 'text-gray-300'}`}>
                                {step.title}
                              </h4>
                              <p className="text-sm font-bold text-dark mt-1">{step.time}</p>
                            </div>
                            {isCurrent && (
                              <div className={`mt-3 p-4 rounded-2xl bg-primary-light/20 border border-primary/10 text-xs font-medium text-dark italic ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                                Your package is currently being sorted at the main logistics hub in Dhaka.
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Bottom Info Details */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-8 rounded-[2.5rem] border border-gray-100">
                  <h4 className="font-bold text-dark mb-6 flex items-center gap-2">
                    <MapPin size={18} className="text-primary" /> Delivery Address
                  </h4>
                  <div className="space-y-4">
                    <p className="font-bold text-dark">{trackingData.customer.name}</p>
                    <p className="text-sm text-gray leading-relaxed font-medium">
                      {trackingData.customer.address}
                    </p>
                    <div className="flex items-center gap-2 text-sm font-bold text-primary">
                      <Phone size={14} /> {trackingData.customer.phone}
                    </div>
                  </div>
                </div>

                <div className="bg-primary/5 p-8 rounded-[2.5rem] border border-primary/10 flex flex-col justify-center items-center text-center">
                   <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center text-primary shadow-lg mb-4">
                     <AlertCircle size={32} />
                   </div>
                   <h4 className="font-bold text-dark mb-2">Need Help?</h4>
                   <p className="text-xs text-gray mb-6 font-medium">If you have any questions regarding your delivery, our team is here for you.</p>
                   <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white rounded-full font-bold">
                     Contact Support
                   </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const TrackOrderPage = () => {
  return (
    <Suspense fallback={<div className="container mx-auto p-16 text-center">Loading Tracking System...</div>}>
      <TrackOrderContent />
    </Suspense>
  );
};

export default TrackOrderPage;
