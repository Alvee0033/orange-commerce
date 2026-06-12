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
    <div className="mx-auto max-w-xl animate-in slide-in-from-right-4 space-y-5 pb-20 duration-500">
      <div className="space-y-1">
        <h3 className="text-xl font-black tracking-tight">Configuration</h3>
        <p className="text-xs text-slate-500">Manage your store details and notification alerts</p>
      </div>

      <AdminCard className="overflow-hidden divide-y divide-slate-100 dark:divide-slate-800">
        <div className="space-y-5 p-5">
          <h4 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[2px] text-slate-400">
            <ShieldCheck size={16} className="text-orange-600" />
            Store Details
          </h4>
          <div className="grid grid-cols-1 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                Store Name
              </label>
              <input
                type="text"
                defaultValue="Orange Commerce"
                className="w-full rounded-xl bg-slate-50 px-4 py-2.5 text-xs font-bold outline-none focus:ring-4 focus:ring-orange-500/10 dark:bg-slate-800"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                Secret Access Key
              </label>
              <div className="flex gap-2">
                <input
                  type="password"
                  value="••••••••••••"
                  readOnly
                  className="flex-1 rounded-xl bg-slate-50 px-4 py-2.5 text-xs font-bold outline-none dark:bg-slate-800"
                />
                <button className="rounded-xl bg-slate-900 px-4 text-[9px] font-black uppercase text-white dark:bg-white dark:text-slate-900">
                  Change Key
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-5 p-5">
          <h4 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[2px] text-slate-400">
            <Bell size={16} className="text-orange-600" />
            Notifications & Alerts
          </h4>
          {[
            { label: "Email me when someone buys", desc: "Get an email notification immediately after a checkout is completed", enabled: true },
            { label: "Alert me when stock is getting low", desc: "Send an alert if any item stock falls below 10 units", enabled: true },
            { label: "Synchronize database changes instantly", desc: "Update storefront content immediately when changes are made", enabled: false },
          ].map((item) => (
            <div key={item.label} className="group flex items-center justify-between">
              <div>
                <p className="text-xs font-black transition-colors group-hover:text-orange-600">
                  {item.label}
                </p>
                <p className="mt-0.5 text-[10px] font-medium text-slate-400">{item.desc}</p>
              </div>
              <Toggle enabled={item.enabled} />
            </div>
          ))}
        </div>

        <div className="bg-slate-50 p-5 dark:bg-slate-800/50">
          <button className="w-full rounded-xl bg-slate-900 py-3 text-xs font-black uppercase tracking-[3px] text-white shadow-lg transition-all hover:scale-[1.01] active:scale-[0.99] dark:bg-white dark:text-slate-900">
            Save Settings
          </button>
        </div>
      </AdminCard>
    </div>
  );
}
