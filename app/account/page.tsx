"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Package, 
  MapPin, 
  Settings, 
  LogOut, 
  ChevronRight, 
  CreditCard, 
  Heart, 
  Bell,
  Camera,
  ShieldCheck,
  Smartphone
} from 'lucide-react';
import Link from 'next/link';
import { routes } from '@/lib/routes';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useOrderStore } from '@/store/orderStore';
import { useWishlistStore } from '@/store/wishlistStore';

const AccountPage = () => {
  const orders = useOrderStore((state) => state.orders);
  const wishlistItems = useWishlistStore((state) => state.items);
  const [activeTab, setActiveTab] = useState('dashboard');

  const userData = {
    name: "Morsalin Islam Alvy",
    email: "alvy@orange-commerce.com",
    phone: "+880 1234 567890",
    memberSince: "March 2024",
    totalOrders: orders.length,
    wishlistCount: wishlistItems.length,
    addresses: [
      { id: 1, type: "Home", address: "House 24, Road 12, Sector 4, Uttara, Dhaka 1230", isDefault: true },
      { id: 2, type: "Office", address: "Flat 4A, Level 4, Plot 82, Block E, Banani, Dhaka 1213", isDefault: false }
    ]
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, staggerChildren: 0.08 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -15 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <div className="admin-shell min-h-screen py-10 md:py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        <Tabs value={activeTab} onValueChange={setActiveTab} orientation="vertical" className="w-full">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="flex flex-col lg:flex-row gap-8"
          >
            {/* Sidebar (Frosted Glass Panel) */}
            <div className="w-full lg:w-1/4">
              <div className="admin-soft-panel border-white/60 bg-white/80 overflow-hidden shadow-[0_12px_40px_-12px_rgba(26,26,26,0.08)] sticky top-24">
                {/* Profile Header Block */}
                <div className="p-6 text-center bg-gradient-to-br from-primary/8 via-primary/4 to-transparent border-b border-zinc-100">
                  <div className="relative w-16 h-16 mx-auto mb-3">
                    <div className="absolute inset-0 bg-primary blur-2xl opacity-15"></div>
                    
                    {/* Instant Local Initials Avatar - No Network Lag, No Double Alt Text */}
                    <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-white shadow-lg bg-gradient-to-br from-primary to-orange-600 flex items-center justify-center text-white font-black text-lg select-none">
                      MA
                    </div>
                    
                    <button className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary text-white rounded-lg flex items-center justify-center border-2 border-white shadow-md hover:scale-110 transition-transform">
                      <Camera size={10} />
                    </button>
                  </div>
                  <h2 className="text-sm font-black text-zinc-900 tracking-tight leading-tight">{userData.name}</h2>
                  <p className="text-[9px] font-black text-primary uppercase tracking-[0.2em] mt-1">Prime Member</p>
                </div>

                {/* Sidebar Navigation */}
                <div className="p-3">
                  <TabsList className="flex flex-col w-full h-auto bg-transparent gap-1">
                    {[
                      { id: 'dashboard', label: 'Dashboard', icon: User },
                      { id: 'orders', label: 'My Orders', icon: Package, badge: userData.totalOrders },
                      { id: 'address', label: 'Addresses', icon: MapPin },
                      { id: 'settings', label: 'Profile Settings', icon: Settings },
                      { id: 'security', label: 'Security', icon: ShieldCheck },
                    ].map((tab) => {
                      const Icon = tab.icon;
                      const isActive = activeTab === tab.id;
                      return (
                        <TabsTrigger
                          key={tab.id}
                          value={tab.id}
                          className={`
                            flex items-center justify-between w-full px-4 py-3 rounded-xl transition-all duration-300
                            font-bold border-none text-xs group cursor-pointer
                            ${isActive 
                              ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                              : 'text-zinc-650 hover:text-primary hover:bg-orange-50/60'
                            }
                          `}
                        >
                          <div className="flex items-center gap-3">
                            <Icon size={16} className={isActive ? "scale-105" : "group-hover:scale-105 transition-transform"} />
                            {tab.label}
                          </div>
                          {tab.badge !== undefined && (
                             <span className={`
                               text-[9px] w-5 h-5 rounded-md flex items-center justify-center font-black
                               ${isActive ? 'bg-white/20 text-white' : 'bg-zinc-100 text-zinc-600'}
                             `}>
                               {tab.badge}
                             </span>
                          )}
                        </TabsTrigger>
                      );
                    })}
                  </TabsList>

                  <div className="mt-6 pt-3 border-t border-zinc-100 px-1.5">
                    <Button variant="ghost" className="w-full justify-start gap-3 text-red-500 hover:text-red-650 hover:bg-red-50/50 rounded-xl h-10 font-bold text-xs px-3">
                      <LogOut size={16} /> Sign Out
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="w-full lg:w-3/4 space-y-6">
              {/* Dashboard Content */}
              <TabsContent value="dashboard" className="mt-0 outline-none space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {[
                    { label: 'Total Orders', value: userData.totalOrders, icon: Package, color: 'text-blue-600 border-blue-100', bg: 'bg-blue-50/60' },
                    { label: 'Wishlist', value: userData.wishlistCount, icon: Heart, color: 'text-pink-600 border-pink-100', bg: 'bg-pink-50/60' },
                    { label: 'Rewards Balance', value: '৳250', icon: CreditCard, color: 'text-primary border-orange-100', bg: 'bg-orange-50/60' },
                  ].map((stat, i) => {
                    const Icon = stat.icon;
                    return (
                      <motion.div 
                        key={i}
                        variants={itemVariants}
                        className="admin-soft-panel bg-white/80 p-5 rounded-2xl border-white/60 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow"
                      >
                        <div className={`w-11 h-11 ${stat.bg} ${stat.color} border rounded-xl flex items-center justify-center flex-shrink-0`}>
                          <Icon size={20} />
                        </div>
                        <div>
                          <p className="text-zinc-400 text-[10px] font-black uppercase tracking-wider">{stat.label}</p>
                          <h3 className="text-xl font-black text-zinc-900 mt-0.5">{stat.value}</h3>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="admin-soft-panel bg-white/80 rounded-2xl border-white/60 p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-base font-black text-zinc-900 tracking-tight">Recent Activity</h3>
                    <Button variant="link" className="text-primary text-xs font-bold hover:no-underline flex items-center gap-0.5 group">
                      View all <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                    </Button>
                  </div>

                  <div className="space-y-3.5">
                    {orders.length > 0 ? (
                      orders.slice(0, 3).map((order) => (
                        <div key={order.id} className="flex items-center justify-between p-3.5 rounded-xl bg-zinc-50/50 border border-zinc-100 hover:border-primary/20 transition-all">
                          <div className="flex items-center gap-3.5">
                            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center border shadow-sm">
                              <Package size={18} className="text-primary" />
                            </div>
                            <div>
                              <p className="text-xs font-bold text-zinc-900">Order #{order.id}</p>
                              <p className="text-[9px] text-zinc-400 uppercase font-black tracking-widest mt-1">
                                {new Date(order.date).toLocaleDateString()} • {order.status}
                              </p>
                            </div>
                          </div>
                          <p className="font-price font-black text-xs text-zinc-950">৳{order.totalAmount.toLocaleString()}</p>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-10">
                         <div className="w-12 h-12 bg-zinc-100 rounded-full flex items-center justify-center mx-auto mb-3 text-zinc-400/60">
                            <Package size={20} />
                         </div>
                         <p className="text-xs text-zinc-400 font-bold">No recent activities found.</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="bg-gradient-to-br from-zinc-950 to-zinc-900 rounded-2xl p-6 text-white relative overflow-hidden group border border-zinc-800 shadow-sm">
                     <div className="absolute top-0 right-0 w-48 h-48 bg-primary blur-[80px] opacity-20 group-hover:opacity-35 transition-opacity"></div>
                     <h3 className="text-sm font-black mb-1 flex items-center gap-2">
                        <Smartphone size={16} className="text-primary" /> Download Our App
                     </h3>
                     <p className="text-[11px] text-zinc-400 mb-4 leading-relaxed">Get faster experience and exclusive deals right on your mobile phone.</p>
                     <div className="flex gap-2">
                        <div className="bg-white/10 hover:bg-white/15 p-1.5 px-3.5 rounded-lg cursor-not-allowed transition-colors border border-white/5">
                           <span className="text-[9px] block opacity-60 font-bold uppercase tracking-wider">App Store</span>
                        </div>
                        <div className="bg-white/10 hover:bg-white/15 p-1.5 px-3.5 rounded-lg cursor-not-allowed transition-colors border border-white/5">
                           <span className="text-[9px] block opacity-60 font-bold uppercase tracking-wider">Play Store</span>
                        </div>
                     </div>
                  </div>
                  <div className="admin-soft-panel bg-primary/4 border-primary/15 rounded-2xl p-6 flex flex-col justify-between">
                     <div>
                       <h3 className="text-sm font-black text-zinc-900 mb-1 flex items-center gap-2">
                          <Bell size={16} className="text-primary" /> Notifications
                       </h3>
                       <p className="text-[11px] text-zinc-500 leading-relaxed font-medium">You have 2 unread notifications regarding your orders and rewards.</p>
                     </div>
                     <Button className="bg-primary hover:bg-primary-dark text-xs font-black uppercase tracking-wider h-8 rounded-lg mt-4 w-full md:w-auto px-6 shadow-sm shadow-primary/10">
                        View Notifications
                     </Button>
                  </div>
                </div>
              </TabsContent>

              {/* Orders Content */}
              <TabsContent value="orders" className="mt-0 outline-none">
                <div className="admin-soft-panel bg-white/80 rounded-2xl border-white/60 p-6 shadow-sm min-h-[400px]">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                    <div>
                      <h3 className="text-base font-black text-zinc-900 tracking-tight">Purchase History</h3>
                      <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mt-0.5">Manage all your orders</p>
                    </div>
                    <Button variant="outline" asChild className="rounded-lg h-8 px-4 text-[10px] font-black border-primary text-primary hover:bg-primary hover:text-white">
                       <Link href={routes.orders}>View Full Orders Page</Link>
                    </Button>
                  </div>
                  
                  <div className="space-y-3.5">
                    {orders.length > 0 ? (
                      orders.map((order) => (
                        <div key={order.id} className="group p-4 rounded-xl border border-zinc-100 bg-zinc-50/40 hover:bg-white hover:shadow-md transition-all">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="flex items-center gap-3.5">
                               <div className="w-12 h-12 rounded-xl border bg-white overflow-hidden p-1.5 flex-shrink-0">
                                  {order.items[0] && <img src={order.items[0].image} alt="" className="w-full h-full object-contain" />}
                               </div>
                               <div>
                                  <p className="font-bold text-xs text-zinc-900 mb-0.5">Order #{order.id}</p>
                                  <p className="text-[9px] text-zinc-400 font-bold">{new Date(order.date).toDateString()}</p>
                                  <Badge className="mt-1.5 text-[8px] font-extrabold uppercase bg-blue-50 text-blue-600 border-none px-2 py-0.5">
                                     {order.status}
                                  </Badge>
                               </div>
                            </div>
                            <div className="flex items-center justify-between sm:flex-col sm:items-end gap-1">
                               <p className="text-sm font-price font-black text-primary">৳{order.totalAmount.toLocaleString()}</p>
                               <Link href={`/orders/${order.id}`} className="text-[9px] font-bold uppercase tracking-widest text-zinc-450 hover:text-primary transition-colors flex items-center gap-0.5">
                                  Details <ChevronRight size={10} />
                                </Link>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                       <div className="text-center py-16">
                          <div className="w-14 h-14 bg-zinc-100 rounded-full flex items-center justify-center mx-auto mb-4 text-zinc-400/30">
                             <Package size={28} />
                          </div>
                          <h4 className="text-sm font-bold text-zinc-900 mb-1">No orders found</h4>
                          <p className="text-zinc-500 text-xs mb-6">You haven't placed any orders yet.</p>
                          <Button asChild className="bg-primary hover:bg-primary-dark rounded-lg px-6 h-9 font-bold text-xs">
                             <Link href={routes.products}>Shop Now</Link>
                          </Button>
                       </div>
                    )}
                  </div>
                </div>
              </TabsContent>

              {/* Address Content */}
              <TabsContent value="address" className="mt-0 outline-none">
                <div className="admin-soft-panel bg-white/80 rounded-2xl border-white/60 p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-base font-black text-zinc-900 tracking-tight">My Addresses</h3>
                      <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mt-0.5">Shipping & Billing destinations</p>
                    </div>
                    <Button className="bg-primary hover:bg-primary-dark rounded-lg h-9 text-xs font-bold flex items-center gap-1.5 shadow-sm shadow-primary/10">
                      <MapPin size={14} /> Add New
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {userData.addresses.map((addr) => (
                      <div key={addr.id} className={`p-4 rounded-xl border transition-all ${addr.isDefault ? 'border-primary bg-primary-light/5' : 'border-zinc-150 hover:border-zinc-200'}`}>
                        <div className="flex items-center justify-between mb-3">
                           <div className="flex items-center gap-2">
                              <div className={`p-1.5 rounded-lg ${addr.isDefault ? 'bg-primary text-white' : 'bg-zinc-150 text-zinc-500'}`}>
                                 <MapPin size={12} />
                              </div>
                              <span className="font-bold text-xs text-zinc-900">{addr.type}</span>
                           </div>
                           {addr.isDefault && <Badge className="bg-primary text-white text-[9px] font-bold border-none px-2 py-0.5">Default</Badge>}
                        </div>
                        <p className="text-xs text-zinc-500 font-medium leading-relaxed mb-4">{addr.address}</p>
                        <div className="flex gap-3 pt-1.5 border-t border-zinc-100">
                           <button className="text-[10px] font-black uppercase text-zinc-900 hover:text-primary transition-colors">Edit</button>
                           <button className="text-[10px] font-black uppercase text-red-500 hover:text-red-650 transition-colors">Delete</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              {/* Settings Content */}
              <TabsContent value="settings" className="mt-0 outline-none">
                <div className="admin-soft-panel bg-white/80 rounded-2xl border-white/60 p-6 shadow-sm">
                   <h3 className="text-base font-black text-zinc-900 tracking-tight mb-6">Profile Settings</h3>
                   
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black uppercase tracking-wider text-zinc-400 ml-1">Full Name</label>
                        <Input defaultValue={userData.name} className="h-10 rounded-xl border border-zinc-250 bg-white/90 focus-visible:ring-primary text-xs font-bold" />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black uppercase tracking-wider text-zinc-400 ml-1">Email Address</label>
                        <Input defaultValue={userData.email} className="h-10 rounded-xl border border-zinc-250 bg-white/90 focus-visible:ring-primary text-xs font-bold" disabled />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black uppercase tracking-wider text-zinc-400 ml-1">Phone Number</label>
                        <Input defaultValue={userData.phone} className="h-10 rounded-xl border border-zinc-250 bg-white/90 focus-visible:ring-primary text-xs font-bold" />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black uppercase tracking-wider text-zinc-400 ml-1">Birth Date</label>
                        <Input type="date" defaultValue="2000-01-01" className="h-10 rounded-xl border border-zinc-250 bg-white/90 focus-visible:ring-primary text-xs font-bold" />
                      </div>
                   </div>

                   <div className="mt-6 flex justify-end">
                      <Button className="bg-primary hover:bg-primary-dark h-10 rounded-lg px-8 font-black text-xs uppercase tracking-wider shadow-sm shadow-primary/10">
                        Save Changes
                      </Button>
                   </div>
                </div>
              </TabsContent>

              {/* Security Content */}
              <TabsContent value="security" className="mt-0 outline-none">
                <div className="admin-soft-panel bg-white/80 rounded-2xl border-white/60 p-6 shadow-sm">
                   <h3 className="text-base font-black text-zinc-900 tracking-tight mb-1">Security Settings</h3>
                   <p className="text-xs text-zinc-400 font-medium mb-6">Change your password and manage login devices for extra security.</p>
                   
                   <div className="max-w-md space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black uppercase tracking-wider text-zinc-400 ml-1">Current Password</label>
                        <Input type="password" placeholder="••••••••" className="h-10 rounded-xl border border-zinc-250 bg-white/90 focus-visible:ring-primary text-xs font-bold" />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black uppercase tracking-wider text-zinc-400 ml-1">New Password</label>
                        <Input type="password" placeholder="Min 8 characters" className="h-10 rounded-xl border border-zinc-250 bg-white/90 focus-visible:ring-primary text-xs font-bold" />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black uppercase tracking-wider text-zinc-400 ml-1">Confirm New Password</label>
                        <Input type="password" placeholder="••••••••" className="h-10 rounded-xl border border-zinc-250 bg-white/90 focus-visible:ring-primary text-xs font-bold" />
                      </div>
                      
                      <Button className="bg-primary hover:bg-primary-dark h-9 rounded-lg px-6 font-bold text-xs uppercase tracking-wider mt-2 shadow-sm shadow-primary/10">
                        Update Password
                      </Button>
                   </div>

                   <div className="mt-8 pt-6 border-t border-zinc-100">
                      <h4 className="text-xs font-black text-zinc-900 mb-3">Two-Factor Authentication</h4>
                      <div className="flex items-center justify-between p-4 rounded-xl bg-zinc-50 border border-zinc-100">
                         <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-green-500 border shadow-sm">
                               <Smartphone size={20} />
                            </div>
                            <div>
                               <p className="font-bold text-xs text-zinc-900">Mobile Authentication</p>
                               <p className="text-[10px] text-zinc-500">Protect your account with SMS codes.</p>
                            </div>
                         </div>
                         <Button variant="outline" className="rounded-lg h-8 px-4 text-[10px] font-bold border-green-500 text-green-500 hover:bg-green-50">Enable</Button>
                      </div>
                   </div>
                </div>
              </TabsContent>
            </div>
          </motion.div>
        </Tabs>
      </div>
    </div>
  );
};

export default AccountPage;
