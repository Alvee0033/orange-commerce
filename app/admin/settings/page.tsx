"use client";

import { Bell, ShieldCheck } from "lucide-react";

import { AdminCard } from "@/components/admin/admin-primitives";

function Toggle({ enabled }: { enabled: boolean }) {
  return (
    <button
      type="button"
      className={`relative h-6 w-12 rounded-full transition-all ${
        enabled ? "bg-orange-600" : "bg-slate-200 dark:bg-slate-700"
      }`}
    >
      <div
        className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-all ${
          enabled ? "left-7" : "left-1"
        }`}
      />
    </button>
  );
}

export default function AdminSettingsPage() {
  return (
    <div className="mx-auto max-w-2xl animate-in slide-in-from-right-4 space-y-6 pb-20 duration-500">
      <div className="space-y-1">
        <h3 className="text-2xl font-black tracking-tight">Configuration</h3>
        <p className="text-sm text-slate-500">System parameters and security nodes</p>
      </div>

      <AdminCard className="overflow-hidden divide-y divide-slate-100 dark:divide-slate-800">
        <div className="space-y-6 p-8">
          <h4 className="flex items-center gap-2 text-xs font-black uppercase tracking-[3px] text-slate-400">
            <ShieldCheck size={18} className="text-orange-600" />
            Identity
          </h4>
          <div className="grid grid-cols-1 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-500">
                Global Store Name
              </label>
              <input
                type="text"
                defaultValue="Orange Commerce"
                className="w-full rounded-2xl bg-slate-50 px-5 py-3 font-bold outline-none focus:ring-4 focus:ring-orange-500/10 dark:bg-slate-800"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-500">
                Admin Access Key
              </label>
              <div className="flex gap-2">
                <input
                  type="password"
                  value="••••••••••••"
                  readOnly
                  className="flex-1 rounded-2xl bg-slate-50 px-5 py-3 font-bold outline-none dark:bg-slate-800"
                />
                <button className="rounded-2xl bg-slate-900 px-5 text-[10px] font-black uppercase text-white dark:bg-white dark:text-slate-900">
                  Rotate
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6 p-8">
          <h4 className="flex items-center gap-2 text-xs font-black uppercase tracking-[3px] text-slate-400">
            <Bell size={18} className="text-orange-600" />
            Communication
          </h4>
          {[
            { label: "Real-time Sales Alerts", desc: "Push notifications for new transactions", enabled: true },
            { label: "AI Stock Forecasting", desc: "Predict inventory needs automatically", enabled: true },
            { label: "Global CDN Sync", desc: "Flush edge cache on every change", enabled: false },
          ].map((item) => (
            <div key={item.label} className="group flex items-center justify-between">
              <div>
                <p className="text-sm font-black transition-colors group-hover:text-orange-600">
                  {item.label}
                </p>
                <p className="mt-0.5 text-xs font-medium text-slate-400">{item.desc}</p>
              </div>
              <Toggle enabled={item.enabled} />
            </div>
          ))}
        </div>

        <div className="bg-slate-50 p-8 dark:bg-slate-800/50">
          <button className="w-full rounded-2xl bg-slate-900 py-4 text-xs font-black uppercase tracking-[4px] text-white shadow-2xl transition-all hover:scale-[1.02] active:scale-[0.98] dark:bg-white dark:text-slate-900">
            Commit System Updates
          </button>
        </div>
      </AdminCard>
    </div>
  );
}
