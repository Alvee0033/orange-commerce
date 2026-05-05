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
    <aside className="h-screen w-72 border-r border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="flex h-full flex-col px-6 py-8">
        <div className="mb-16 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-[1.5rem] bg-slate-900 text-2xl font-black text-white shadow-2xl dark:bg-white dark:text-slate-900">
            O
          </div>
          <div>
            <h1 className="text-2xl font-black italic leading-none tracking-tighter">
              ORANGE
            </h1>
            <div className="mt-1 flex items-center gap-1.5">
              <span className="h-2 w-2 animate-pulse rounded-full bg-orange-600" />
              <p className="text-[10px] font-black uppercase tracking-[3px] text-slate-400">
                COMMERCE
              </p>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          {adminMenuItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={`group flex w-full items-center justify-between rounded-2xl px-5 py-4 text-xs font-black uppercase tracking-widest transition-all ${
                  isActive
                    ? "scale-[1.02] bg-slate-900 text-white shadow-2xl dark:bg-white dark:text-slate-900"
                    : "text-slate-400 hover:bg-slate-50 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
                }`}
              >
                <div className="flex items-center gap-4">
                  <item.icon
                    size={20}
                    className={isActive ? "" : "transition-transform group-hover:scale-110"}
                  />
                  {item.label}
                </div>
                {isActive ? <ChevronRight size={16} /> : null}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto cursor-pointer">
          <div className="rounded-3xl border border-transparent bg-slate-50 p-4 transition-all hover:border-orange-200 dark:bg-slate-800">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 font-black text-orange-600">
                AU
              </div>
              <div className="overflow-hidden">
                <p className="truncate text-sm font-black">Admin User</p>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Root Access
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
