"use client";

import { useState } from "react";
import {
  CreditCard,
  ShoppingCart,
  TrendingUp,
  Users,
  ArrowUpRight,
  Tag,
  MessageSquare,
  AlertTriangle,
  Globe,
  Smartphone,
  Zap,
  Play,
  Pause,
  RefreshCw,
  Award,
} from "lucide-react";

import { AdminCard, AdminStatCard, AdminBadge } from "@/components/admin/admin-primitives";

export default function AdminDashboardPage() {
  const [storeStatus, setStoreStatus] = useState("Running");
  const [promoBanner, setPromoBanner] = useState(true);

  return (
    <div className="space-y-5 animate-in fade-in duration-500">
      {/* SECTION 1: Tripled KPI Stats Row 1 & 2 */}
      <div className="space-y-4">
        <div>
          <h4 className="text-[10px] font-black uppercase tracking-[2px] text-slate-400">
            Sales & Logistics
          </h4>
          <div className="mt-2 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            <AdminStatCard title="Total Sales" value="৳4,25,600" trend="+12.5%" icon={CreditCard} color="orange" />
            <AdminStatCard title="Orders to Deliver" value="156" trend="+8.2%" icon={ShoppingCart} color="blue" />
            <AdminStatCard title="Average Spend per Order" value="৳2,720" trend="-2.4%" trendType="down" icon={TrendingUp} color="purple" />
            <AdminStatCard title="Money Sent to Bank" value="৳3,81,000" trend="Payout Complete" icon={Zap} color="emerald" />
          </div>
        </div>

        <div>
          <h4 className="text-[10px] font-black uppercase tracking-[2px] text-slate-400">
            Shopper Activity & Health
          </h4>
          <div className="mt-2 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            <AdminStatCard title="Active Shoppers Online" value="84 shoppers" trend="+12% now" icon={Users} color="blue" />
            <AdminStatCard title="Reviews Awaiting Check" value="3 reviews" trend="Awaiting approval" icon={MessageSquare} color="purple" />
            <AdminStatCard title="Active Promo Codes" value="8 coupons" trend="EID2026 active" icon={Tag} color="orange" />
            <AdminStatCard title="Low Stock Products" value="2 items" trend="Check inventory" icon={AlertTriangle} color="neutral" />
          </div>
        </div>
      </div>

      {/* SECTION 2: Double Graphs Row */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Sales Chart */}
        <AdminCard className="p-5 lg:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-base font-black tracking-tight">Sales this week</h3>
              <p className="text-xs text-slate-500">Daily store orders and money coming in</p>
            </div>
            <div className="flex rounded-xl bg-slate-100 p-0.5 dark:bg-slate-800">
              <button className="rounded-lg bg-white px-3 py-1 text-xs font-bold shadow-xs dark:bg-slate-700">
                Weekly
              </button>
              <button className="px-3 py-1 text-xs font-bold text-slate-500">Monthly</button>
            </div>
          </div>
          <div className="flex h-44 items-end justify-between gap-2.5 px-1">
            {[40, 70, 45, 90, 65, 85, 100, 60, 40, 80, 50, 95].map((height, index) => (
              <div key={index} className="group flex flex-1 flex-col items-center gap-1.5">
                <div
                  className="relative w-full rounded-full bg-slate-100 transition-all duration-300 group-hover:bg-orange-500 dark:bg-slate-800"
                  style={{ height: `${height}%` }}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 rounded-md bg-slate-900 px-1.5 py-1 text-[9px] font-bold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:bg-slate-800">
                    ৳{height * 1200}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </AdminCard>

        {/* Shopper Locations */}
        <AdminCard className="p-5">
          <h3 className="text-base font-black tracking-tight mb-4 flex items-center gap-1.5">
            <Globe size={16} className="text-orange-500" />
            Top Locations (Bangladesh)
          </h3>
          <div className="space-y-3">
            {[
              { name: "Dhaka", val: 60, count: "1,200 orders" },
              { name: "Chittagong", val: 25, count: "420 orders" },
              { name: "Sylhet", val: 10, count: "150 orders" },
              { name: "Others", val: 5, count: "80 orders" },
            ].map((item) => (
              <div key={item.name} className="space-y-1 text-xs">
                <div className="flex justify-between font-bold">
                  <span className="text-slate-700 dark:text-slate-300">{item.name}</span>
                  <span className="text-slate-400">{item.count}</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div className="h-full rounded-full bg-orange-500" style={{ width: `${item.val}%` }} />
                </div>
              </div>
            ))}
          </div>
        </AdminCard>
      </div>

      {/* SECTION 3: Popular categories, Top selling products, and Quick Actions */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Popular Categories */}
        <AdminCard className="space-y-4 p-5">
          <h3 className="text-base font-black tracking-tight">Popular product categories</h3>
          <div className="space-y-3.5">
            {[
              { name: "Phones & Tablets", val: 65, color: "bg-orange-500" },
              { name: "Laptops & Computers", val: 45, color: "bg-amber-500" },
              { name: "Earbuds & Audio", val: 30, color: "bg-slate-900 dark:bg-white" },
              { name: "Smartwatches & Wearables", val: 20, color: "bg-slate-400" },
            ].map((item) => (
              <div key={item.name} className="space-y-1.5">
                <div className="flex justify-between text-[11px]">
                  <span className="font-bold text-slate-700 dark:text-slate-300">{item.name}</span>
                  <span className="font-black text-slate-400">{item.val}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.val}%` }} />
                </div>
              </div>
            ))}
          </div>
        </AdminCard>

        {/* Top Products */}
        <AdminCard className="p-5 space-y-4">
          <h3 className="text-base font-black tracking-tight flex items-center gap-1.5">
            <Award size={16} className="text-orange-500" />
            Top Selling Products
          </h3>
          <div className="space-y-3">
            {[
              { name: "Orange Air Buds Pro", cat: "Audio", sales: "128 sold", revenue: "৳16,00,000" },
              { name: "Orange Premium Jacket", cat: "Clothing", sales: "92 sold", revenue: "৳5,42,800" },
              { name: "Solar Power Bank", cat: "Accessories", sales: "84 sold", revenue: "৳3,78,000" },
            ].map((prod) => (
              <div key={prod.name} className="flex items-center justify-between text-xs border-b border-slate-50 dark:border-slate-800/50 pb-2 last:border-0 last:pb-0">
                <div>
                  <p className="font-black text-slate-900 dark:text-white leading-tight">{prod.name}</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">{prod.cat} • {prod.sales}</p>
                </div>
                <div className="text-right">
                  <p className="font-black text-slate-900 dark:text-white">{prod.revenue}</p>
                </div>
              </div>
            ))}
          </div>
        </AdminCard>

        {/* Quick Operations panel */}
        <AdminCard className="p-5 space-y-4">
          <h3 className="text-base font-black tracking-tight">Quick Operations</h3>
          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
              <div>
                <p className="font-black">Storefront Checks</p>
                <p className="text-[10px] text-slate-400">Current state: {storeStatus}</p>
              </div>
              <button
                type="button"
                onClick={() => setStoreStatus(storeStatus === "Running" ? "Paused" : "Running")}
                className={`flex h-8 items-center justify-center px-3 rounded-lg font-bold transition ${
                  storeStatus === "Running" ? "bg-orange-100 text-orange-600 dark:bg-orange-950/30" : "bg-emerald-100 text-emerald-600 dark:bg-emerald-950/30"
                }`}
              >
                {storeStatus === "Running" ? <Pause size={14} className="mr-1" /> : <Play size={14} className="mr-1" />}
                {storeStatus === "Running" ? "Pause" : "Resume"}
              </button>
            </div>

            <div className="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
              <div>
                <p className="font-black">Eid Discount Banner</p>
                <p className="text-[10px] text-slate-400">Status: {promoBanner ? "Showing" : "Hidden"}</p>
              </div>
              <button
                type="button"
                onClick={() => setPromoBanner(!promoBanner)}
                className="h-8 px-3 rounded-lg bg-slate-900 dark:bg-white dark:text-slate-900 text-white font-bold transition hover:bg-slate-800"
              >
                Toggle
              </button>
            </div>

            <div className="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
              <div>
                <p className="font-black">Flush Cache</p>
                <p className="text-[10px] text-slate-400">Reload frontend data</p>
              </div>
              <button
                type="button"
                className="h-8 w-8 flex items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
              >
                <RefreshCw size={14} />
              </button>
            </div>
          </div>
        </AdminCard>
      </div>
    </div>
  );
}
