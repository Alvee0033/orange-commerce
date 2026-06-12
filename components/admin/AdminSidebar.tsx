"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { usePathname } from "next/navigation";

import { adminMenuItems } from "@/components/admin/admin-config";

export default function AdminSidebar({
  onNavigate,
}: {
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <aside className="h-screen w-64 border-r border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="flex h-full flex-col px-5 py-5">
        <div className="mb-8 flex items-center gap-3.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-[1.25rem] bg-slate-900 text-xl font-black text-white shadow-xl dark:bg-white dark:text-slate-900">
            O
          </div>
          <div>
            <h1 className="text-xl font-black italic leading-none tracking-tighter">
              ORANGE
            </h1>
            <div className="mt-1 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-600" />
              <p className="text-[9px] font-black uppercase tracking-[2px] text-slate-400">
                COMMERCE
              </p>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-1.5">
          {adminMenuItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={`group flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider transition-all ${
                  isActive
                    ? "bg-slate-900 text-white shadow-md dark:bg-white dark:text-slate-900"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-white"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <item.icon
                    size={16}
                    className={isActive ? "" : "transition-transform group-hover:scale-110"}
                  />
                  {item.label}
                </div>
                {isActive ? <ChevronRight size={14} /> : null}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto cursor-pointer">
          <div className="rounded-2xl border border-transparent bg-slate-50 p-3 transition-all hover:border-orange-200 dark:bg-slate-800/50">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 font-black text-orange-600 dark:bg-orange-950/40">
                MA
              </div>
              <div className="overflow-hidden">
                <p className="truncate text-xs font-black">Morsalin Islam Alvy</p>
                <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                  Store Owner
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
