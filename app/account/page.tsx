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
import Image from 'next/image';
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
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alvy",
    memberSince: "March 2024",
    totalOrders: orders.length,
    wishlistCount: wishlistItems.length,
    addresses: [
      { id: 1, type: "Home", address: "House 24, Road 12, Sector 4, Uttara, Dhaka 1230", isDefault: true },
      { id: 2, type: "Office", address: "Flat 4A, Level 4, Plot 82, Block E, Banani, Dhaka 1213", isDefault: false }
    ]
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8 md:py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="flex flex-col lg:flex-row gap-8"
          >
            {/* Sidebar */}
            <div className="w-full lg:w-1/4">
              <div className="bg-white rounded-[2rem] border overflow-hidden shadow-sm sticky top-24">
                <div className="p-8 text-center bg-gradient-to-br from-primary/5 to-primary/10 border-b">
                  <div className="relative w-24 h-24 mx-auto mb-4 group lowercase">
                    <div className="absolute inset-0 bg-primary blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                    <div className="relative w-full h-full rounded-3xl overflow-hidden border-4 border-white shadow-xl">
                      <Image src={userData.avatar} alt={userData.name} fill className="object-cover" />
                    </div>
                    <button className="absolute -bottom-2 -right-2 w-10 h-10 bg-primary text-white rounded-2xl flex items-center justify-center border-4 border-white shadow-lg hover:scale-110 transition-transform">
                      <Camera size={18} />
                    </button>
                  </div>
                  <h2 className="text-xl font-black text-dark tracking-tight">{userData.name}</h2>
                  <p className="text-xs font-bold text-gray uppercase tracking-widest mt-1">Prime Member</p>
                </div>

                <div className="p-4">
                  <TabsList className="flex flex-col w-full h-auto bg-transparent gap-1">
                    {[
                      { id: 'dashboard', label: 'Dashboard', icon: User },
                      { id: 'orders', label: 'My Orders', icon: Package, badge: userData.totalOrders },
                      { id: 'address', label: 'Addresses', icon: MapPin },
                      { id: 'settings', label: 'Profile Settings', icon: Settings },
                      { id: 'security', label: 'Security', icon: ShieldCheck },
                    ].map((tab) => {
                      const Icon = tab.icon;
                      return (
                        <TabsTrigger
                          key={tab.id}
                          value={tab.id}
                          className={`
                            flex items-center justify-between w-full px-5 py-4 rounded-2xl transition-all duration-300
                            data-active:bg-primary data-active:text-white data-active:shadow-lg shadow-primary/20
                            text-gray font-bold hover:bg-primary-light hover:text-primary border-none text-sm group
                          `}
                        >
                          <div className="flex items-center gap-4">
                            <Icon size={20} className="group-data-active:scale-110 transition-transform" />
                            {tab.label}
                          </div>
                          {tab.badge !== undefined && (
                             <span className={`
                               text-[10px] w-6 h-6 rounded-lg flex items-center justify-center
                               ${activeTab === tab.id ? 'bg-white text-primary' : 'bg-muted text-gray'}
                             `}>
                               {tab.badge}
                             </span>
                          )}
                        </TabsTrigger>
                      );
                    })}
                  </TabsList>

                  <div className="mt-8 pt-4 border-t px-2">
                    <Button variant="ghost" className="w-full justify-start gap-4 text-red-500 hover:text-red-600 hover:bg-red-50 rounded-2xl h-12 font-bold px-4">
                      <LogOut size={20} /> Sign Out
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="w-full lg:w-3/4">
              <div className="w-full">
                {/* Dashboard Content */}
                <TabsContent value="dashboard" className="mt-0 outline-none">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {[
                      { label: 'Total Orders', value: userData.totalOrders, icon: Package, color: 'text-blue-600', bg: 'bg-blue-50' },
                      { label: 'Wishlist', value: userData.wishlistCount, icon: Heart, color: 'text-pink-600', bg: 'bg-pink-50' },
                      { label: 'Rewards', value: '৳250', icon: CreditCard, color: 'text-orange-600', bg: 'bg-orange-50' },
                    ].map((stat, i) => {
                      const Icon = stat.icon;
                      return (
                        <motion.div 
                          key={i}
                          variants={itemVariants}
                          className="bg-white p-6 rounded-[2rem] border shadow-sm hover:shadow-md transition-shadow"
                        >
                          <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-4`}>
                            <Icon size={24} />
                          </div>
                          <p className="text-gray text-xs font-bold uppercase tracking-widest">{stat.label}</p>
                          <h3 className="text-2xl font-black text-dark mt-1">{stat.value}</h3>
                        </motion.div>
                      );
                    })}
                  </div>

                  <div className="bg-white rounded-[2.5rem] border p-8 shadow-sm">
                    <div className="flex items-center justify-between mb-8">
                      <h3 className="text-2xl font-black text-dark tracking-tight">Recent Activity</h3>
                      <Button variant="link" className="text-primary font-bold hover:no-underline flex items-center gap-1 group">
                        View all <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>

                    <div className="space-y-6">
                      {orders.length > 0 ? (
                        orders.slice(0, 3).map((order) => (
                          <div key={order.id} className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 border hover:border-primary/20 transition-colors">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border shadow-sm">
                                <Package size={20} className="text-primary" />
                              </div>
                              <div>
                                <p className="text-sm font-bold text-dark">Order #{order.id}</p>
                                <p className="text-xs text-gray uppercase font-bold tracking-widest mt-0.5">
                                  {new Date(order.date).toLocaleDateString()} • {order.status}
                                </p>
                              </div>
                            </div>
                            <p className="font-price font-black text-dark">৳{order.totalAmount.toLocaleString()}</p>
                          </div>
                        ))
                      ) : (
                        <div className="text-center py-12">
                           <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4 text-gray/50">
                              <Package size={32} />
                           </div>
                           <p className="text-gray font-bold">No recent activities found.</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-gradient-to-br from-dark to-dark/90 rounded-[2.5rem] p-8 text-white relative overflow-hidden group">
                       <div className="absolute top-0 right-0 w-64 h-64 bg-primary blur-[100px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
                       <h3 className="text-xl font-black mb-2 flex items-center gap-2">
                          <Smartphone size={20} className="text-primary" /> Download Our App
                       </h3>
                       <p className="text-sm text-white/70 mb-6">Get faster experience and exclusive deals right on your mobile phone.</p>
                       <div className="flex gap-3">
                          <div className="bg-white/10 hover:bg-white/20 p-2 px-4 rounded-xl cursor-not-allowed transition-colors border border-white/10">
                             <span className="text-[10px] block opacity-50 font-bold uppercase tracking-widest">App Store</span>
                          </div>
                          <div className="bg-white/10 hover:bg-white/20 p-2 px-4 rounded-xl cursor-not-allowed transition-colors border border-white/10">
                             <span className="text-[10px] block opacity-50 font-bold uppercase tracking-widest">Play Store</span>
                          </div>
                       </div>
                    </div>
                    <div className="bg-primary/5 rounded-[2.5rem] p-8 border border-primary/20">
                       <h3 className="text-xl font-black text-dark mb-2 flex items-center gap-2">
                          <Bell size={20} className="text-primary" /> Notifications
                       </h3>
                       <p className="text-sm text-gray font-medium mb-6">You have 2 unread notifications regarding your orders and rewards.</p>
                       <Button className="bg-primary hover:bg-primary-dark rounded-xl font-bold w-full md:w-auto px-8">
                          View Notifications
                       </Button>
                    </div>
                  </div>
                </TabsContent>

                {/* Orders Content */}
                <TabsContent value="orders" className="mt-0 outline-none">
                  <div className="bg-white rounded-[2.5rem] border p-8 shadow-sm min-h-[500px]">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                      <div>
                        <h3 className="text-2xl font-black text-dark tracking-tight">Purchase History</h3>
                        <p className="text-xs font-bold text-gray uppercase tracking-widest mt-1">Manage all your orders</p>
                      </div>
                      <Button variant="outline" asChild className="rounded-xl font-bold border-primary text-primary hover:bg-primary hover:text-white">
                         <Link href="/orders">View Full Orders Page</Link>
                      </Button>
                    </div>
                    
                    <div className="space-y-4">
                      {orders.length > 0 ? (
                        orders.map((order) => (
                          <div key={order.id} className="group p-5 rounded-[1.5rem] border bg-gray-50/50 hover:bg-white hover:shadow-lg transition-all">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                              <div className="flex items-center gap-4">
                                 <div className="w-16 h-16 rounded-2xl border bg-white overflow-hidden p-2">
                                    {order.items[0] && <img src={order.items[0].image} alt="" className="w-full h-full object-contain" />}
                                 </div>
                                 <div>
                                    <p className="font-bold text-dark mb-0.5">Order #{order.id}</p>
                                    <p className="text-xs text-gray font-bold">{new Date(order.date).toDateString()}</p>
                                    <Badge className="mt-2 text-[10px] font-bold uppercase bg-blue-100 text-blue-600 border-none px-3">
                                       {order.status}
                                    </Badge>
                                 </div>
                              </div>
                              <div className="flex items-center justify-between md:flex-col md:items-end gap-2">
                                 <p className="text-xl font-price font-black text-primary text-right">৳{order.totalAmount.toLocaleString()}</p>
                                 <Link href={`/orders/${order.id}`} className="text-xs font-bold uppercase tracking-widest text-gray hover:text-primary transition-colors flex items-center gap-1">
                                    Details <ChevronRight size={12} />
                                  </Link>
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                         <div className="text-center py-20">
                            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6 text-gray/30">
                               <Package size={40} />
                            </div>
                            <h4 className="text-lg font-bold text-dark mb-2">No orders found</h4>
                            <p className="text-gray text-sm mb-8">You haven't placed any orders yet.</p>
                            <Button asChild className="bg-primary hover:bg-primary-dark rounded-xl px-10 h-12 font-bold">
                               <Link href="/products">Shop Now</Link>
                            </Button>
                         </div>
                      )}
                    </div>
                  </div>
                </TabsContent>

                {/* Address Content */}
                <TabsContent value="address" className="mt-0 outline-none">
                  <div className="bg-white rounded-[2.5rem] border p-8 shadow-sm">
                    <div className="flex items-center justify-between mb-8">
                      <div>
                        <h3 className="text-2xl font-black text-dark tracking-tight">My Addresses</h3>
                        <p className="text-xs font-bold text-gray uppercase tracking-widest mt-1">Shipping & Billing destinations</p>
                      </div>
                      <Button className="bg-primary hover:bg-primary-dark rounded-xl font-bold flex items-center gap-2">
                        <MapPin size={18} /> Add New
                      </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {userData.addresses.map((addr) => (
                        <div key={addr.id} className={`p-6 rounded-[2rem] border-2 transition-all ${addr.isDefault ? 'border-primary bg-primary-light/10' : 'border-gray-100 hover:border-gray-200'}`}>
                          <div className="flex items-center justify-between mb-4">
                             <div className="flex items-center gap-3">
                                <div className={`p-2 rounded-xl ${addr.isDefault ? 'bg-primary text-white' : 'bg-gray-100 text-gray'}`}>
                                   <MapPin size={16} />
                                </div>
                                <span className="font-bold text-dark">{addr.type}</span>
                             </div>
                             {addr.isDefault && <Badge className="bg-primary text-white text-[10px] font-bold border-none">Default</Badge>}
                          </div>
                          <p className="text-sm text-gray font-medium leading-relaxed mb-6">{addr.address}</p>
                          <div className="flex gap-4">
                             <button className="text-xs font-black uppercase text-dark hover:text-primary transition-colors">Edit</button>
                             <button className="text-xs font-black uppercase text-red-500 hover:text-red-600 transition-colors">Delete</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>

                {/* Settings Content */}
                <TabsContent value="settings" className="mt-0 outline-none">
                  <div className="bg-white rounded-[2.5rem] border p-8 shadow-sm">
                     <h3 className="text-2xl font-black text-dark tracking-tight mb-8">Profile Settings</h3>
                     
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                          <label className="text-xs font-black uppercase tracking-widest text-gray ml-1">Full Name</label>
                          <Input defaultValue={userData.name} className="h-14 rounded-2xl border-2 focus-visible:ring-primary font-bold" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-black uppercase tracking-widest text-gray ml-1">Email Address</label>
                          <Input defaultValue={userData.email} className="h-14 rounded-2xl border-2 focus-visible:ring-primary font-bold" disabled />
                          <p className="text-[10px] text-gray/60 ml-1">Contact support to change your email.</p>
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-black uppercase tracking-widest text-gray ml-1">Phone Number</label>
                          <Input defaultValue={userData.phone} className="h-14 rounded-2xl border-2 focus-visible:ring-primary font-bold" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-black uppercase tracking-widest text-gray ml-1">Birth Date</label>
                          <Input type="date" defaultValue="2000-01-01" className="h-14 rounded-2xl border-2 focus-visible:ring-primary font-bold" />
                        </div>
                     </div>

                     <div className="mt-12 flex justify-end">
                        <Button className="bg-primary hover:bg-primary-dark h-14 rounded-2xl px-12 font-black text-lg">
                          Save Changes
                        </Button>
                     </div>
                  </div>
                </TabsContent>

                {/* Security Content */}
                <TabsContent value="security" className="mt-0 outline-none">
                  <div className="bg-white rounded-[2.5rem] border p-8 shadow-sm">
                     <h3 className="text-2xl font-black text-dark tracking-tight mb-2">Security Settings</h3>
                     <p className="text-sm text-gray font-medium mb-10 text-pretty">Change your password and manage login devices for extra security.</p>
                     
                     <div className="max-w-md space-y-6">
                        <div className="space-y-2">
                          <label className="text-xs font-black uppercase tracking-widest text-gray ml-1">Current Password</label>
                          <Input type="password" placeholder="••••••••" className="h-14 rounded-2xl border-2 focus-visible:ring-primary font-bold" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-black uppercase tracking-widest text-gray ml-1">New Password</label>
                          <Input type="password" placeholder="Min 8 characters" className="h-14 rounded-2xl border-2 focus-visible:ring-primary font-bold" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-black uppercase tracking-widest text-gray ml-1">Confirm New Password</label>
                          <Input type="password" placeholder="••••••••" className="h-14 rounded-2xl border-2 focus-visible:ring-primary font-bold" />
                        </div>
                        
                        <Button className="bg-primary hover:bg-primary-dark h-14 rounded-2xl px-10 font-bold mt-4">
                          Update Password
                        </Button>
                     </div>

                     <div className="mt-16 pt-8 border-t">
                        <h4 className="font-black text-dark mb-4">Two-Factor Authentication</h4>
                        <div className="flex items-center justify-between p-6 rounded-[2rem] bg-gray-50 border">
                           <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-green-500 border shadow-sm">
                                 <Smartphone size={24} />
                              </div>
                              <div>
                                 <p className="font-bold text-dark">Mobile Authentication</p>
                                 <p className="text-xs text-gray">Protect your account with SMS codes.</p>
                              </div>
                           </div>
                           <Button variant="outline" className="rounded-xl border-green-500 text-green-500 hover:bg-green-50">Enable</Button>
                        </div>
                     </div>
                  </div>
                </TabsContent>
              </div>
            </div>
          </motion.div>
        </Tabs>
      </div>
    </div>
  );
};

export default AccountPage;
