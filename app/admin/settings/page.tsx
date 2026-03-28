"use client";

import React, { useState } from 'react';
import { 
  Settings, 
  Store, 
  Bell, 
  ShieldCheck, 
  CreditCard, 
  Globe, 
  User, 
  Save,
  ChevronRight,
  ToggleLeft as ToggleIcon
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

const AdminSettings = () => {
  const [activeTab, setActiveTab] = useState('general');

  const handleSave = () => {
    toast.success("Settings updated successfully!");
  };

  const tabs = [
    { id: 'general', label: 'General Shop', icon: Store },
    { id: 'profile', label: 'Admin Profile', icon: User },
    { id: 'payments', label: 'Payments', icon: CreditCard },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: ShieldCheck },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-heading font-extrabold text-dark tracking-tight">
          System <span className="text-primary text-xl">Settings</span>
        </h1>
        <p className="text-gray text-sm font-medium mt-1">Configure your shop preferences and administrative controls.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Settings Sidebar */}
        <aside className="w-full lg:w-72 space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all duration-200 group ${
                activeTab === tab.id 
                  ? 'bg-white text-primary shadow-md border border-border' 
                  : 'text-gray hover:bg-white hover:text-dark'
              }`}
            >
              <div className="flex items-center gap-3">
                <tab.icon size={18} className={activeTab === tab.id ? 'text-primary' : 'group-hover:text-dark'} />
                <span className="font-bold text-sm">{tab.label}</span>
              </div>
              {activeTab === tab.id && <ChevronRight size={16} />}
            </button>
          ))}
        </aside>

        {/* Settings Content */}
        <div className="flex-grow bg-white rounded-3xl border border-border shadow-sm overflow-hidden p-8">
          <div className="max-w-3xl space-y-8">
            {activeTab === 'general' && (
              <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                <div className="border-b border-border pb-6">
                  <h3 className="text-lg font-bold text-dark mb-2 uppercase tracking-tight">General Information</h3>
                  <p className="text-xs text-gray font-medium">This is how your store appears to the public.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-black uppercase text-gray tracking-widest">Shop Name</Label>
                    <Input defaultValue="Orange Commerce" className="h-11 rounded-xl border-border" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-black uppercase text-gray tracking-widest">Customer Support Phone</Label>
                    <Input defaultValue="+880 1712-345678" className="h-11 rounded-xl border-border" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label className="text-xs font-black uppercase text-gray tracking-widest">Support Email</Label>
                    <Input defaultValue="support@orangecommerce.com" className="h-11 rounded-xl border-border" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label className="text-xs font-black uppercase text-gray tracking-widest">Shop Address</Label>
                    <Input defaultValue="Level 4, Bashundhara City Shopping Mall, Dhaka" className="h-11 rounded-xl border-border" />
                  </div>
                </div>

                <div className="pt-6 border-t border-border space-y-4">
                  <h4 className="text-sm font-bold text-dark">Store Status</h4>
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-muted/30 border border-border">
                    <div>
                      <p className="text-sm font-bold text-dark">Maintenance Mode</p>
                      <p className="text-[10px] text-gray">Temporarily disable the storefront for maintenance.</p>
                    </div>
                    <Switch />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                <div className="border-b border-border pb-6">
                  <h3 className="text-lg font-bold text-dark mb-2 uppercase tracking-tight">Email Notifications</h3>
                  <p className="text-xs text-gray font-medium">Control which events trigger an automated email.</p>
                </div>

                <div className="space-y-4">
                  {[
                    { label: 'New Order Placed', desc: 'Notify admin when a customer completes a purchase.' },
                    { label: 'Low Stock Alert', desc: 'Notify when a product stock drops below 5 units.' },
                    { label: 'New Customer Registered', desc: 'Receive a report for every new user sign-up.' },
                    { label: 'Daily Sales Report', desc: 'Get a summary of previous day sales every morning.' },
                  ].map((notif, i) => (
                    <div key={i} className="flex items-center justify-between py-4 border-b border-muted last:border-0 hover:bg-muted/5 transition-colors px-2">
                      <div className="max-w-md">
                        <p className="text-sm font-bold text-dark">{notif.label}</p>
                        <p className="text-[10px] text-gray leading-relaxed">{notif.desc}</p>
                      </div>
                      <Switch defaultChecked={i < 2} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'payments' && (
              <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                <div className="border-b border-border pb-6">
                  <h3 className="text-lg font-bold text-dark mb-2 uppercase tracking-tight">Payment Gateways</h3>
                  <p className="text-xs text-gray font-medium">Manage how you receive money from customers.</p>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {[
                    { name: 'SSLCommerz', type: 'Primary Aggregator', status: 'Active', logo: 'S' },
                    { name: 'bKash Merchant Pay', type: 'MFS Direct', status: 'Active', logo: 'B' },
                    { name: 'Cash on Delivery', type: 'Manual', status: 'Active', logo: 'C' },
                  ].map((p, i) => (
                    <div key={i} className="flex items-center justify-between p-5 rounded-3xl border border-border bg-muted/10 group hover:border-primary transition-all">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-white ${i === 0 ? 'bg-blue-600' : i === 1 ? 'bg-pink-600' : 'bg-green-600'}`}>
                          {p.logo}
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-dark">{p.name}</h4>
                          <p className="text-[10px] text-gray uppercase font-bold tracking-tighter">{p.type}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-[10px] font-black uppercase text-green-600 bg-green-50 px-3 py-1 rounded-full border border-green-200">{p.status}</span>
                        <Button variant="ghost" size="sm" className="text-gray hover:text-dark font-bold text-[10px]">CONFIGURE</Button>
                      </div>
                    </div>
                  ))}
                </div>
                
                <Button variant="outline" className="w-full h-11 border-dashed border-2 hover:border-primary hover:bg-primary-light hover:text-primary rounded-2xl font-bold text-xs uppercase tracking-widest">
                   + Connect New Gateway
                </Button>
              </div>
            )}

            {/* Profile and Security can be added similarly */}
            {['profile', 'security'].includes(activeTab) && (
              <div className="flex flex-col items-center justify-center py-20 text-center space-y-4 animate-in fade-in duration-500">
                 <div className="p-6 rounded-full bg-muted/50 text-gray">
                   <ShieldCheck size={48} />
                 </div>
                 <div>
                   <h3 className="text-lg font-bold text-dark uppercase tracking-tighter">Under Maintenance</h3>
                   <p className="text-sm text-gray max-w-xs mx-auto">We're currently upgrading the {activeTab} modules for higher reliability.</p>
                 </div>
                 <Button variant="outline" className="rounded-xl" onClick={() => setActiveTab('general')}>Back to General</Button>
              </div>
            )}

            {/* Global Save Button */}
            {['general', 'notifications', 'payments'].includes(activeTab) && (
              <div className="pt-8 border-t border-border flex justify-end">
                <Button className="bg-primary hover:bg-primary-dark font-black tracking-widest uppercase text-xs h-12 px-10 rounded-2xl shadow-xl shadow-primary/20 gap-2" onClick={handleSave}>
                  <Save size={18} />
                  Save Changes
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
