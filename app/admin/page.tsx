"use client";

import React from 'react';
import { 
  TrendingUp, 
  Users, 
  ShoppingBag, 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownRight,
  MoreVertical
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const stats = [
  { 
    label: 'Total Revenue', 
    value: '৳458,230', 
    change: '+12.5%', 
    isPositive: true, 
    icon: DollarSign,
    bg: 'bg-green-50',
    color: 'text-green-600'
  },
  { 
    label: 'Total Orders', 
    value: '1,240', 
    change: '+5.2%', 
    isPositive: true, 
    icon: ShoppingBag,
    bg: 'bg-primary-light',
    color: 'text-primary'
  },
  { 
    label: 'Active Customers', 
    value: '845', 
    change: '-2.4%', 
    isPositive: false, 
    icon: Users,
    bg: 'bg-blue-50',
    color: 'text-blue-600'
  },
  { 
    label: 'Avg. Order Value', 
    value: '৳3,695', 
    change: '+8.1%', 
    isPositive: true, 
    icon: TrendingUp,
    bg: 'bg-purple-50',
    color: 'text-purple-600'
  },
];

const recentOrders = [
  { id: '#ORD-7845', customer: 'Tanvir Rahman', product: 'iPhone 15 Pro', amount: '৳145,000', status: 'Delivered', date: '2 min ago' },
  { id: '#ORD-7844', customer: 'Sadat Ahmed', product: 'AirPods Pro 2', amount: '৳24,500', status: 'Processing', date: '15 min ago' },
  { id: '#ORD-7843', customer: 'Nusrat Jahan', product: 'Samsung S24 Ultra', amount: '৳125,000', status: 'Shipped', date: '1 hour ago' },
  { id: '#ORD-7842', customer: 'Arif Khan', product: 'MacBook M3 Air', amount: '৳115,000', status: 'Pending', date: '3 hours ago' },
  { id: '#ORD-7841', customer: 'Mehedi Hasan', product: 'Sony XM5', amount: '৳38,000', status: 'Delivered', date: '5 hours ago' },
];

const AdminDashboard = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-extrabold text-dark tracking-tight">
            Dashboard <span className="text-primary text-xl">Overview</span>
          </h1>
          <p className="text-gray text-sm font-medium mt-1">Welcome back, John! Here's what's happening today.</p>
        </div>
        <Button className="bg-primary hover:bg-primary-dark font-bold shadow-lg shadow-primary/20">
          Download Report
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <div className={`flex items-center gap-1 text-xs font-bold ${stat.isPositive ? 'text-green-600' : 'text-red-500'}`}>
                {stat.change}
                {stat.isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
              </div>
            </div>
            <div>
              <p className="text-gray text-xs font-bold uppercase tracking-wider mb-1">{stat.label}</p>
              <h3 className="text-2xl font-price font-extrabold text-dark">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders Table */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
          <div className="p-6 border-b border-border flex items-center justify-between">
            <h3 className="text-lg font-bold text-dark">Recent Orders</h3>
            <button className="text-primary text-xs font-bold hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-muted/30">
                  <th className="px-6 py-4 text-xs font-bold text-gray uppercase tracking-wider">Order ID</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray uppercase tracking-wider">Customer</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray uppercase tracking-wider text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {recentOrders.map((order, i) => (
                  <tr key={i} className="hover:bg-muted/20 transition-colors">
                    <td className="px-6 py-4">
                      <span className="text-sm font-bold text-dark">{order.id}</span>
                      <p className="text-[10px] text-gray font-medium">{order.date}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium text-dark">{order.customer}</span>
                      <p className="text-[10px] text-gray">{order.product}</p>
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-dark">{order.amount}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                        order.status === 'Processing' ? 'bg-primary-light text-primary' :
                        order.status === 'Shipped' ? 'bg-blue-100 text-blue-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-2 text-gray hover:text-dark rounded-lg">
                        <MoreVertical size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Products / Notifications Area */}
        <div className="bg-white rounded-2xl border border-border shadow-sm p-6 overflow-hidden">
          <h3 className="text-lg font-bold text-dark mb-6">Top Selling Categories</h3>
          <div className="space-y-6">
            {[
              { name: 'Mobiles', sales: 450, percentage: 85, color: 'bg-primary' },
              { name: 'Laptops', sales: 280, percentage: 65, color: 'bg-blue-500' },
              { name: 'Accessories', sales: 620, percentage: 95, color: 'bg-green-500' },
              { name: 'Tablets', sales: 120, percentage: 35, color: 'bg-purple-500' },
            ].map((cat, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between items-end">
                  <span className="text-sm font-bold text-dark">{cat.name}</span>
                  <span className="text-xs text-gray font-medium">{cat.sales} sales</span>
                </div>
                <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${cat.color} rounded-full transition-all duration-1000`} 
                    style={{ width: `${cat.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 p-4 bg-primary rounded-2xl text-white relative overflow-hidden">
            <div className="relative z-10">
              <h4 className="font-bold mb-1">Scale your shop!</h4>
              <p className="text-[10px] opacity-90 mb-3 leading-relaxed">Try our new AI-powered inventory optimizer to increase sales by up to 20%.</p>
              <Button size="sm" className="bg-white text-primary hover:bg-white/90 text-[10px] font-black uppercase h-8 px-4">Learn More</Button>
            </div>
            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
