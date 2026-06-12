"use client";

import { ArrowUpRight, Globe, Smartphone, Users, Zap } from "lucide-react";

import { AdminBadge, AdminCard } from "@/components/admin/admin-primitives";

export default function AdminReportsPage() {
  return (
    <div className="space-y-5 animate-in fade-in duration-700">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black tracking-tight">Store Analytics</h2>
          <p className="text-xs text-slate-500">Detailed overview of your store's sales and shopper data</p>
        </div>
        <button className="flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-[11px] font-black uppercase tracking-widest text-white shadow-md transition-all hover:scale-105 dark:bg-white dark:text-slate-900">
          <Zap size={14} />
          Refresh Stats
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <AdminCard className="group relative overflow-hidden p-5">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-orange-50 blur-3xl transition-all group-hover:bg-orange-100 dark:bg-orange-900/10 dark:group-hover:bg-orange-900/20" />
          <div className="relative z-10">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h3 className="text-xl font-black tracking-tighter">Where store money goes</h3>
                <p className="mt-0.5 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                  Revenue Allocation
                </p>
              </div>
              <div className="relative overflow-hidden rounded-xl border border-slate-100 bg-white p-2.5 shadow-xs dark:border-slate-700 dark:bg-slate-800">
                <Zap size={18} className="relative z-10 text-orange-500" />
                <div className="absolute inset-0 opacity-0 transition-opacity group-hover:bg-orange-50 group-hover:opacity-100 dark:group-hover:bg-orange-500/10" />
              </div>
            </div>

            <div className="flex w-full flex-col items-center gap-6 2xl:flex-row">
              <div className="relative flex h-36 w-36 flex-shrink-0 items-center justify-center drop-shadow-md transition-all xl:h-40 xl:w-40">
                <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
                  <defs>
                    <linearGradient id="costGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#f97316" />
                      <stop offset="100%" stopColor="#ea580c" />
                    </linearGradient>
                  </defs>
                  <circle cx="100" cy="100" r="84" fill="none" className="stroke-slate-100 dark:stroke-slate-800" strokeWidth="12" />
                  <circle cx="100" cy="100" r="84" fill="none" className="stroke-slate-900 dark:stroke-white" strokeWidth="12" strokeLinecap="round" strokeDasharray="528" strokeDashoffset={528 * (1 - 0.74)} />
                  <circle cx="100" cy="100" r="68" fill="none" className="stroke-slate-100 dark:stroke-slate-800" strokeWidth="12" />
                  <circle cx="100" cy="100" r="68" fill="none" stroke="url(#costGrad)" strokeWidth="12" strokeLinecap="round" strokeDasharray="427" strokeDashoffset={427 * (1 - 0.22)} />
                  <circle cx="100" cy="100" r="52" fill="none" className="stroke-slate-100 dark:stroke-slate-800" strokeWidth="12" />
                  <circle cx="100" cy="100" r="52" fill="none" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="12" strokeLinecap="round" strokeDasharray="327" strokeDashoffset={327 * (1 - 0.04)} />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="z-10 flex h-[72px] w-[72px] flex-col items-center justify-center rounded-full border border-slate-100 bg-white shadow-md transition-transform group-hover:scale-105 dark:border-slate-800 dark:bg-slate-900">
                    <p className="text-lg font-black leading-none text-slate-900 dark:text-white">74%</p>
                    <p className="mt-0.5 text-[7px] font-black uppercase tracking-widest text-slate-400">
                      Profit Margin
                    </p>
                  </div>
                </div>
              </div>

              <div className="w-full flex-1 space-y-4">
                {[
                  { label: "Net profit (money kept)", val: "৳3,81,000", perc: "74%", color: "bg-slate-900 dark:bg-white" },
                  { label: "Running costs (delivery, fees)", val: "৳1,22,000", perc: "22%", color: "bg-orange-500" },
                  { label: "Other expenses", val: "৳21,000", perc: "4%", color: "bg-slate-300 dark:bg-slate-600" },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="mb-1.5 flex items-end justify-between gap-4">
                      <div className="flex items-center gap-2">
                        <div className={`h-3.5 w-3.5 flex-shrink-0 rounded-[4px] shadow-xs ${item.color}`} />
                        <span className="whitespace-nowrap text-xs font-bold text-slate-600 dark:text-slate-300">
                          {item.label}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="block text-base font-black leading-none">{item.val}</span>
                        <span className="mt-0.5 hidden text-[9px] font-black uppercase tracking-widest text-slate-400 sm:block">
                          {item.perc} of Total
                        </span>
                      </div>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div className={`h-full rounded-full ${item.color}`} style={{ width: item.perc }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AdminCard>

        <div className="grid grid-cols-1 gap-5">
          <AdminCard className="flex items-center justify-between p-5">
            <div>
              <p className="mb-0.5 text-[9px] font-black uppercase tracking-widest text-slate-400">
                Average total spend per customer
              </p>
              <h4 className="text-3xl font-black tracking-tighter">৳12,400</h4>
              <div className="mt-1 flex items-center gap-1.5 text-xs font-black text-emerald-600">
                <ArrowUpRight size={12} />
                +22% this quarter
              </div>
            </div>
            <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-600 dark:bg-emerald-900/20">
              <Users size={24} />
            </div>
          </AdminCard>

          <AdminCard className="grid grid-cols-2 gap-5 p-5">
            <div>
              <p className="mb-0.5 text-[9px] font-black uppercase tracking-widest text-slate-400">
                Shoppers who left immediately
              </p>
              <h4 className="text-2xl font-black tracking-tighter">24.8%</h4>
              <AdminBadge variant="success">Good</AdminBadge>
            </div>
            <div>
              <p className="mb-0.5 text-[9px] font-black uppercase tracking-widest text-slate-400">
                Shoppers who placed an order
              </p>
              <h4 className="text-2xl font-black tracking-tighter">4.2%</h4>
              <AdminBadge variant="primary">Great</AdminBadge>
            </div>
          </AdminCard>

          <AdminCard className="p-5">
            <h4 className="mb-3 flex items-center gap-2 text-xs font-black tracking-tight uppercase tracking-wider text-slate-400">
              <Globe size={16} className="text-orange-500" />
              Sales by location (Bangladesh)
            </h4>
            <div className="space-y-3">
              {[
                { region: "Dhaka Division", count: "1,200 orders", perc: 60 },
                { region: "Chittagong Division", count: "420 orders", perc: 25 },
                { region: "Sylhet Division", count: "150 orders", perc: 10 },
                { region: "Other Divisions", count: "80 orders", perc: 5 },
              ].map((item) => (
                <div key={item.region} className="flex items-center gap-4 text-xs">
                  <span className="w-32 truncate font-medium">{item.region}</span>
                  <div className="h-1 flex-1 rounded-full bg-slate-100 dark:bg-slate-800">
                    <div className="h-full rounded-full bg-orange-500" style={{ width: `${item.perc}%` }} />
                  </div>
                  <span className="w-20 text-right font-bold">{item.count}</span>
                </div>
              ))}
            </div>
          </AdminCard>

          <AdminCard className="p-5">
            <h4 className="mb-3 flex items-center gap-2 text-xs font-black tracking-tight uppercase tracking-wider text-slate-400">
              <Smartphone size={16} className="text-orange-500" />
              Devices used by shoppers
            </h4>
            <div className="space-y-4 pt-1">
              <div className="flex items-center justify-around">
                <div className="text-center">
                  <div className="text-xl font-black text-orange-600">82%</div>
                  <div className="text-[9px] font-black text-slate-400">MOBILE PHONES</div>
                </div>
                <div className="h-8 w-px bg-slate-200 dark:bg-slate-700" />
                <div className="text-center">
                  <div className="text-xl font-black text-slate-400">18%</div>
                  <div className="text-[9px] font-black text-slate-400">COMPUTERS</div>
                </div>
              </div>
              <p className="text-center text-[11px] italic leading-relaxed text-slate-500">
                Most shoppers are using mobile phones to place their orders this week.
              </p>
            </div>
          </AdminCard>
        </div>
      </div>
    </div>
  );
}
