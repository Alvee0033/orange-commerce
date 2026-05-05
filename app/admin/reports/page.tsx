"use client";

import { ArrowUpRight, Globe, Smartphone, Users, Zap } from "lucide-react";

import { AdminBadge, AdminCard } from "@/components/admin/admin-primitives";

export default function AdminReportsPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black tracking-tight">Intelligence</h2>
          <p className="text-sm text-slate-500">Advanced store performance overview</p>
        </div>
        <button className="flex items-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 text-xs font-black uppercase tracking-widest text-white shadow-xl transition-all hover:scale-105 dark:bg-white dark:text-slate-900">
          <Zap size={16} />
          Refresh Snapshot
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <AdminCard className="group relative overflow-hidden p-8">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-orange-50 blur-3xl transition-all group-hover:bg-orange-100 dark:bg-orange-900/10 dark:group-hover:bg-orange-900/20" />
          <div className="relative z-10">
            <div className="mb-10 flex items-start justify-between">
              <div>
                <h3 className="text-2xl font-black tracking-tighter">Performance Mix</h3>
                <p className="mt-1 text-xs font-bold uppercase tracking-widest text-slate-500">
                  Revenue Allocation
                </p>
              </div>
              <div className="relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-3 shadow-sm dark:border-slate-700 dark:bg-slate-800">
                <Zap size={20} className="relative z-10 text-orange-500" />
                <div className="absolute inset-0 opacity-0 transition-opacity group-hover:bg-orange-50 group-hover:opacity-100 dark:group-hover:bg-orange-500/10" />
              </div>
            </div>

            <div className="flex w-full flex-col items-center gap-8 2xl:flex-row">
              <div className="relative flex h-48 w-48 flex-shrink-0 items-center justify-center drop-shadow-xl transition-all xl:h-56 xl:w-56">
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
                  <div className="z-10 flex h-[84px] w-[84px] flex-col items-center justify-center rounded-full border border-slate-100 bg-white shadow-lg transition-transform group-hover:scale-110 dark:border-slate-800 dark:bg-slate-900">
                    <p className="text-xl font-black leading-none text-slate-900 dark:text-white">74%</p>
                    <p className="mt-1 text-[8px] font-black uppercase tracking-widest text-slate-400">
                      Margin
                    </p>
                  </div>
                </div>
              </div>

              <div className="w-full flex-1 space-y-5">
                {[
                  { label: "Net Profit", val: "$38.1k", perc: "74%", color: "bg-slate-900 dark:bg-white" },
                  { label: "Operating Cost", val: "$12.2k", perc: "22%", color: "bg-orange-500" },
                  { label: "Unallocated", val: "$2.1k", perc: "4%", color: "bg-slate-300 dark:bg-slate-600" },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="mb-2 flex items-end justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className={`h-4 w-4 flex-shrink-0 rounded-[6px] shadow-sm ${item.color}`} />
                        <span className="whitespace-nowrap text-sm font-bold text-slate-600 dark:text-slate-300">
                          {item.label}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="block text-lg font-black leading-none">{item.val}</span>
                        <span className="mt-1 hidden text-[10px] font-black uppercase tracking-widest text-slate-400 sm:block">
                          {item.perc} of Total
                        </span>
                      </div>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div className={`h-full rounded-full ${item.color}`} style={{ width: item.perc }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AdminCard>

        <div className="grid grid-cols-1 gap-6">
          <AdminCard className="flex items-center justify-between p-8">
            <div>
              <p className="mb-1 text-[10px] font-black uppercase tracking-widest text-slate-400">
                Customer LTV
              </p>
              <h4 className="text-4xl font-black tracking-tighter">$1,240.00</h4>
              <div className="mt-2 flex items-center gap-2 text-xs font-black text-emerald-600">
                <ArrowUpRight size={14} />
                +22% this quarter
              </div>
            </div>
            <div className="rounded-3xl bg-emerald-50 p-4 text-emerald-600 dark:bg-emerald-900/20">
              <Users size={32} />
            </div>
          </AdminCard>

          <AdminCard className="grid grid-cols-2 gap-8 p-8">
            <div>
              <p className="mb-1 text-[10px] font-black uppercase tracking-widest text-slate-400">
                Bounce Rate
              </p>
              <h4 className="text-3xl font-black tracking-tighter">24.8%</h4>
              <AdminBadge variant="success">Optimal</AdminBadge>
            </div>
            <div>
              <p className="mb-1 text-[10px] font-black uppercase tracking-widest text-slate-400">
                Conversion
              </p>
              <h4 className="text-3xl font-black tracking-tighter">4.2%</h4>
              <AdminBadge variant="primary">High</AdminBadge>
            </div>
          </AdminCard>

          <AdminCard className="p-6">
            <h4 className="mb-4 flex items-center gap-2 font-black tracking-tight">
              <Globe size={18} className="text-orange-500" />
              Regional Velocity
            </h4>
            <div className="space-y-4">
              {[
                { region: "North America", count: "1.2k", perc: 60 },
                { region: "Europe", count: "420", perc: 25 },
                { region: "Asia", count: "150", perc: 10 },
                { region: "Others", count: "80", perc: 5 },
              ].map((item) => (
                <div key={item.region} className="flex items-center gap-4">
                  <span className="w-24 truncate text-sm font-medium">{item.region}</span>
                  <div className="h-1.5 flex-1 rounded-full bg-slate-100 dark:bg-slate-800">
                    <div className="h-full rounded-full bg-orange-500" style={{ width: `${item.perc}%` }} />
                  </div>
                  <span className="w-12 text-right text-sm font-bold">{item.count}</span>
                </div>
              ))}
            </div>
          </AdminCard>

          <AdminCard className="p-6">
            <h4 className="mb-4 flex items-center gap-2 font-black tracking-tight">
              <Smartphone size={18} className="text-orange-500" />
              Device Split
            </h4>
            <div className="space-y-6 pt-2">
              <div className="flex items-center justify-around">
                <div className="text-center">
                  <div className="text-2xl font-black text-orange-600">82%</div>
                  <div className="text-[10px] font-black text-slate-400">MOBILE</div>
                </div>
                <div className="h-10 w-px bg-slate-200 dark:bg-slate-700" />
                <div className="text-center">
                  <div className="text-2xl font-black text-slate-400">18%</div>
                  <div className="text-[10px] font-black text-slate-400">DESKTOP</div>
                </div>
              </div>
              <p className="text-center text-xs italic leading-relaxed text-slate-500">
                Mobile sessions are carrying the bulk of conversion activity this cycle.
              </p>
            </div>
          </AdminCard>
        </div>
      </div>
    </div>
  );
}
