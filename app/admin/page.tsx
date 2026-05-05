"use client";

import { CreditCard, ShoppingCart, TrendingUp, Users, ArrowUpRight } from "lucide-react";

import { AdminCard, AdminStatCard } from "@/components/admin/admin-primitives";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <AdminStatCard title="Total Revenue" value="$42,560.00" trend="+12.5%" icon={CreditCard} />
        <AdminStatCard title="Active Orders" value="156" trend="+8.2%" icon={ShoppingCart} />
        <AdminStatCard title="Total Customers" value="2,840" trend="+14.1%" icon={Users} />
        <AdminStatCard title="Avg. Order Value" value="$272.80" trend="-2.4%" trendType="down" icon={TrendingUp} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <AdminCard className="p-8 lg:col-span-2">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-black tracking-tight">Revenue Pulse</h3>
              <p className="text-sm text-slate-500">Live transaction monitoring</p>
            </div>
            <div className="flex rounded-2xl bg-slate-100 p-1 dark:bg-slate-800">
              <button className="rounded-xl bg-white px-4 py-1.5 text-xs font-bold shadow-sm dark:bg-slate-700">
                W
              </button>
              <button className="px-4 py-1.5 text-xs font-bold text-slate-500">M</button>
            </div>
          </div>
          <div className="flex h-64 items-end justify-between gap-3 px-2">
            {[40, 70, 45, 90, 65, 85, 100, 60, 40, 80, 50, 95].map((height, index) => (
              <div key={index} className="group flex flex-1 flex-col items-center gap-2">
                <div
                  className="relative w-full rounded-full bg-slate-100 transition-all group-hover:bg-orange-500 dark:bg-slate-800"
                  style={{ height: `${height}%` }}
                >
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 rounded-lg bg-slate-900 px-2 py-1.5 text-[10px] font-bold text-white opacity-0 transition-opacity group-hover:opacity-100">
                    ${height * 120}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </AdminCard>

        <AdminCard className="space-y-6 p-8">
          <h3 className="text-xl font-black tracking-tight">Category Flow</h3>
          <div className="space-y-5">
            {[
              { name: "Electronics", val: 65, color: "bg-orange-500" },
              { name: "Fashion", val: 45, color: "bg-amber-500" },
              { name: "Home Decor", val: 30, color: "bg-slate-900 dark:bg-white" },
              { name: "Accessories", val: 20, color: "bg-slate-400" },
            ].map((item) => (
              <div key={item.name} className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-slate-700 dark:text-slate-300">{item.name}</span>
                  <span className="font-black text-slate-400">{item.val}%</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.val}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="rounded-2xl bg-orange-600 p-4 text-white">
            <p className="mb-1 text-[10px] font-black uppercase tracking-widest opacity-80">Top Growth</p>
            <div className="flex items-center justify-between">
              <h4 className="font-bold">Electronics</h4>
              <ArrowUpRight size={20} />
            </div>
          </div>
        </AdminCard>
      </div>
    </div>
  );
}
