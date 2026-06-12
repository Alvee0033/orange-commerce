"use client";

import { Plus, TrendingUp, Users } from "lucide-react";

import { AdminCard, AdminStatCard } from "@/components/admin/admin-primitives";

const customers = [
  { name: "Morsalin Islam Alvy", email: "alvy@example.com", orders: 12, spend: "৳24,500" },
  { name: "Tasnim Rahman", email: "tasnim@example.com", orders: 4, spend: "৳8,900" },
  { name: "Sadia Chowdhury", email: "sadia.c@example.com", orders: 2, spend: "৳45,000" },
  { name: "Farhan Ahmed", email: "farhan@example.com", orders: 28, spend: "৳61,200" },
];

export default function AdminCustomersPage() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <AdminStatCard title="New sign-ups this week" value="48" trend="+12%" icon={Plus} color="blue" />
        <AdminStatCard title="Returning customer rate" value="64%" trend="+5%" icon={TrendingUp} color="orange" />
        <AdminStatCard title="Average spent per customer" value="৳4,200" trend="+2%" icon={Users} color="emerald" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {customers.map((customer) => (
          <AdminCard
            key={customer.email}
            className="group flex flex-col items-center space-y-3 p-4.5 text-center"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-orange-500 to-amber-400 text-xl font-black text-white shadow-md transition-all duration-300 group-hover:scale-105">
              {customer.name.charAt(0)}
            </div>
            <div>
              <h4 className="text-base font-black tracking-tight">{customer.name}</h4>
              <p className="text-[10px] font-bold text-slate-500">{customer.email}</p>
            </div>
            <div className="grid w-full grid-cols-2 gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
              <div>
                <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">
                  Orders placed
                </p>
                <p className="text-base font-black">{customer.orders}</p>
              </div>
              <div>
                <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">
                  Total amount spent
                </p>
                <p className="text-base font-black">{customer.spend}</p>
              </div>
            </div>
          </AdminCard>
        ))}
      </div>
    </div>
  );
}
