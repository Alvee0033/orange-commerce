"use client";

import { Plus, TrendingUp, Users } from "lucide-react";

import { AdminCard, AdminStatCard } from "@/components/admin/admin-primitives";

const customers = [
  { name: "Alex Thompson", email: "alex@example.com", orders: 12, spend: "$2,450" },
  { name: "Maria Garcia", email: "m.garcia@mail.com", orders: 4, spend: "$890" },
  { name: "James Bond", email: "double-0-7@mi6.gov", orders: 1, spend: "$45,000" },
  { name: "Lisa Wong", email: "lisa.w@tech.co", orders: 28, spend: "$6,120" },
];

export default function AdminCustomersPage() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <AdminStatCard title="New Customers" value="48" trend="+12%" icon={Plus} />
        <AdminStatCard title="Returning Rate" value="64%" trend="+5%" icon={TrendingUp} />
        <AdminStatCard title="Avg. Customer Value" value="$420" trend="+2%" icon={Users} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {customers.map((customer) => (
          <AdminCard
            key={customer.email}
            className="group flex flex-col items-center space-y-4 p-6 text-center"
          >
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-tr from-orange-500 to-amber-400 text-3xl font-black text-white shadow-2xl transition-all group-hover:scale-105">
              {customer.name.charAt(0)}
            </div>
            <div>
              <h4 className="text-xl font-black tracking-tight">{customer.name}</h4>
              <p className="text-xs font-bold text-slate-500">{customer.email}</p>
            </div>
            <div className="grid w-full grid-cols-2 gap-4 border-t border-slate-100 pt-6 dark:border-slate-800">
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                  Transactions
                </p>
                <p className="text-lg font-black">{customer.orders}</p>
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                  Total Value
                </p>
                <p className="text-lg font-black">{customer.spend}</p>
              </div>
            </div>
          </AdminCard>
        ))}
      </div>
    </div>
  );
}
