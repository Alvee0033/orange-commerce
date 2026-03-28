"use client";

import React from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  MoreVertical, 
  Mail, 
  Phone,
  Calendar,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const customers = [
  { id: 1, name: 'Tanvir Rahman', email: 'tanvir@gmail.com', phone: '01712-345678', location: 'Dhaka', orders: 12, spent: '৳145,000', joined: 'Mar 10, 2024' },
  { id: 2, name: 'Sadat Ahmed', email: 'sadat@example.com', phone: '01812-765432', location: 'Chittagong', orders: 5, spent: '৳24,500', joined: 'Jan 15, 2024' },
  { id: 3, name: 'Nusrat Jahan', email: 'nusrat.j@hotmail.com', phone: '01912-112233', location: 'Sylhet', orders: 8, spent: '৳125,000', joined: 'Feb 20, 2024' },
  { id: 4, name: 'Arif Khan', email: 'arif_khan@yahoo.com', phone: '01612-998877', location: 'Rajshahi', orders: 3, spent: '৳115,000', joined: 'Mar 01, 2024' },
  { id: 5, name: 'Mehedi Hasan', email: 'mehedi@live.com', phone: '01512-445566', location: 'Dhaka', orders: 15, spent: '৳238,000', joined: 'Dec 05, 2023' },
];

const AdminCustomers = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-extrabold text-dark tracking-tight">
            Customer <span className="text-primary text-xl">Database</span>
          </h1>
          <p className="text-gray text-sm font-medium mt-1">Manage your active user base and marketing insights.</p>
        </div>
        <Button className="bg-primary hover:bg-primary-dark font-bold shadow-lg shadow-primary/20 h-11 px-8 rounded-xl uppercase tracking-wider text-xs">
          Add New Customer
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Customers', value: '12,450', icon: Users, color: 'text-primary' },
          { label: 'New This Month', value: '458', icon: Calendar, color: 'text-blue-500' },
          { label: 'Avg. Retention', value: '78%', icon: Users, color: 'text-green-500' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-border shadow-sm">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-xl bg-muted/30 ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <div>
                <p className="text-[10px] text-gray uppercase font-bold tracking-widest">{stat.label}</p>
                <h3 className="text-2xl font-black text-dark">{stat.value}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
        <div className="p-4 border-b border-border flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-grow w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input placeholder="Search by name, email or phone..." className="pl-10 h-11 border-border focus:ring-primary rounded-xl" />
          </div>
          <Button variant="outline" className="h-11 border-border font-bold text-gray uppercase tracking-wider text-[10px] rounded-xl">
            <Filter size={16} className="mr-2" /> Filters
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-muted/30">
                <th className="px-6 py-4 text-xs font-bold text-gray uppercase tracking-wider">Customer</th>
                <th className="px-6 py-4 text-xs font-bold text-gray uppercase tracking-wider">Contact Info</th>
                <th className="px-6 py-4 text-xs font-bold text-gray uppercase tracking-wider">Location</th>
                <th className="px-6 py-4 text-xs font-bold text-gray uppercase tracking-wider">Total Orders</th>
                <th className="px-6 py-4 text-xs font-bold text-gray uppercase tracking-wider">Total Spent</th>
                <th className="px-6 py-4 text-xs font-bold text-gray uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {customers.map((user) => (
                <tr key={user.id} className="hover:bg-muted/10 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary-light text-primary flex items-center justify-center font-bold">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <span className="text-sm font-bold text-dark block">{user.name}</span>
                        <span className="text-[10px] text-gray font-medium">Joined {user.joined}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-dark font-medium">
                        <Mail size={12} className="text-gray" /> {user.email}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-dark font-medium">
                        <Phone size={12} className="text-gray" /> {user.phone}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs font-medium text-dark">{user.location}</td>
                  <td className="px-6 py-4 text-sm font-bold text-dark">{user.orders}</td>
                  <td className="px-6 py-4 text-sm font-bold text-primary">{user.spent}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-gray hover:text-dark">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-6 border-t border-border flex items-center justify-between">
          <p className="text-xs font-bold text-gray uppercase tracking-widest">Showing 1-5 of 12,450</p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="h-8 w-8 p-0 rounded-lg border-border" disabled><ChevronLeft size={16} /></Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0 rounded-lg border-primary bg-primary text-white font-bold">1</Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0 rounded-lg border-border hover:bg-primary-light hover:text-primary"><ChevronRight size={16} /></Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminCustomers;
