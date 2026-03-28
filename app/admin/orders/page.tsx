"use client";

import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Eye, 
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  Download,
  Calendar,
  CheckCircle2,
  Clock,
  Truck,
  AlertCircle,
  ShoppingBag
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const ordersData = [
  { id: '#ORD-7845', customer: 'Tanvir Rahman', email: 'tanvir@gmail.com', date: 'Mar 14, 2026', total: '৳145,000', status: 'Delivered', payment: 'Paid', method: 'Card' },
  { id: '#ORD-7844', customer: 'Sadat Ahmed', email: 'sadat@example.com', date: 'Mar 14, 2026', total: '৳24,500', status: 'Processing', payment: 'Pending', method: 'COD' },
  { id: '#ORD-7843', customer: 'Nusrat Jahan', email: 'nusrat.j@hotmail.com', date: 'Mar 13, 2026', total: '৳125,000', status: 'Shipped', payment: 'Paid', method: 'bKash' },
  { id: '#ORD-7842', customer: 'Arif Khan', email: 'arif_khan@yahoo.com', date: 'Mar 13, 2026', total: '৳115,000', status: 'Pending', payment: 'Pending', method: 'COD' },
  { id: '#ORD-7841', customer: 'Mehedi Hasan', email: 'mehedi@live.com', date: 'Mar 12, 2026', total: '৳38,000', status: 'Delivered', payment: 'Paid', method: 'Card' },
  { id: '#ORD-7840', customer: 'Farhana Ali', email: 'farhana@org.com', date: 'Mar 12, 2026', total: '৳55,000', status: 'Cancelled', payment: 'Refunded', method: 'Card' },
  { id: '#ORD-7839', customer: 'Imran Malik', email: 'imran.malik@gmail.com', date: 'Mar 11, 2026', total: '৳12,999', status: 'Delivered', payment: 'Paid', method: 'bKash' },
  { id: '#ORD-7838', customer: 'Ayesha Siddika', email: 'ayesha@example.net', date: 'Mar 11, 2026', total: '৳89,000', status: 'Shipped', payment: 'Paid', method: 'Card' },
];

const AdminOrders = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-extrabold text-dark tracking-tight">
            Order <span className="text-primary text-xl">Management</span>
          </h1>
          <p className="text-gray text-sm font-medium mt-1">Review and process your customer orders.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="font-bold border-border hover:bg-muted text-gray uppercase tracking-wider text-[10px] h-10 px-6">
            <Download size={16} className="mr-2" /> Export Orders
          </Button>
          <Button className="bg-primary hover:bg-primary-dark font-bold shadow-lg shadow-primary/20 h-10 px-6 uppercase tracking-wider text-[10px]">
             Manage Invoices
          </Button>
        </div>
      </div>

      {/* Orders Summary Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'All Orders', count: 1240, icon: ShoppingBag, color: 'text-dark', bg: 'bg-muted/30' },
          { label: 'Processing', count: 45, icon: Clock, color: 'text-primary', bg: 'bg-primary-light' },
          { label: 'Shipped', count: 102, icon: Truck, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Cancelled', count: 12, icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50' },
        ].map((stat, i) => (
          <div key={i} className={`p-4 rounded-2xl border border-border shadow-sm flex items-center gap-4 bg-white`}>
            <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
              <stat.icon size={20} />
            </div>
            <div>
              <p className="text-[10px] text-gray uppercase font-bold tracking-widest">{stat.label}</p>
              <h4 className="text-xl font-black text-dark leading-none">{stat.count}</h4>
            </div>
          </div>
        ))}
      </div>

      {/* Filters Area */}
      <div className="bg-white p-4 rounded-2xl border border-border shadow-sm flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-grow w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input 
            placeholder="Search orders by ID, name or email..." 
            className="pl-10 h-11 border-border focus:ring-primary focus:border-primary"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <Calendar size={18} className="text-gray" />
          <select className="h-11 border border-border rounded-lg bg-white px-4 text-sm font-medium text-dark focus:ring-1 focus:ring-primary outline-none">
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>Last 12 Months</option>
            <option>All Time</option>
          </select>
          <Button variant="outline" className="h-11 border-border hover:bg-muted font-bold text-gray uppercase tracking-wider text-[10px]">
            <Filter size={16} className="mr-2" /> More Filters
          </Button>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-muted/30">
                <th className="px-6 py-4 text-xs font-bold text-gray uppercase tracking-wider">Order ID</th>
                <th className="px-6 py-4 text-xs font-bold text-gray uppercase tracking-wider">Customer</th>
                <th className="px-6 py-4 text-xs font-bold text-gray uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-xs font-bold text-gray uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 text-xs font-bold text-gray uppercase tracking-wider">Payment</th>
                <th className="px-6 py-4 text-xs font-bold text-gray uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-gray uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {ordersData.map((order) => (
                <tr key={order.id} className="hover:bg-muted/10 transition-colors group">
                  <td className="px-6 py-4">
                    <span className="text-sm font-bold text-dark">{order.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-dark">{order.customer}</span>
                      <span className="text-[10px] text-gray uppercase font-bold tracking-tighter">{order.email}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-gray">{order.date}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-bold text-dark">{order.total}</span>
                    <p className="text-[10px] text-gray uppercase font-bold tracking-tighter">{order.method}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${
                      order.payment === 'Paid' 
                        ? 'bg-green-100 text-green-700' 
                        : order.payment === 'Refunded'
                          ? 'bg-gray-100 text-gray-700'
                          : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {order.payment}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider ${
                      order.status === 'Delivered' ? 'text-green-600' :
                      order.status === 'Processing' ? 'text-primary' :
                      order.status === 'Shipped' ? 'text-blue-600' :
                      order.status === 'Cancelled' ? 'text-red-500' :
                      'text-yellow-600'
                    }`}>
                      {order.status === 'Delivered' && <CheckCircle2 size={12} />}
                      {order.status === 'Processing' && <Clock size={12} />}
                      {order.status === 'Shipped' && <Truck size={12} />}
                      {order.status === 'Cancelled' && <AlertCircle size={12} />}
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="p-2 text-gray hover:text-primary hover:bg-primary-light rounded-lg transition-all" title="View Details">
                        <Eye size={16} />
                      </button>
                      <button className="p-2 text-gray hover:text-dark hover:bg-muted rounded-lg transition-all">
                        <MoreHorizontal size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination placeholder */}
        <div className="p-6 border-t border-border flex items-center justify-between">
          <p className="text-xs font-bold text-gray uppercase tracking-widest">Showing 1-8 of 1,240</p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="h-8 w-8 p-0 rounded-lg border-border" disabled>
              <ChevronLeft size={16} />
            </Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0 rounded-lg border-primary bg-primary text-white font-bold">1</Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0 rounded-lg border-border hover:bg-primary-light hover:text-primary">2</Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0 rounded-lg border-border">
              <ChevronRight size={16} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminOrders;
