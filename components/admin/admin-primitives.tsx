"use client";

import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type BadgeVariant =
  | "neutral"
  | "success"
  | "warning"
  | "danger"
  | "primary"
  | "ai";

const badgeStyles: Record<BadgeVariant, string> = {
  neutral:
    "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  success:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  warning:
    "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  danger:
    "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400",
  primary:
    "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
  ai: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
};

export function AdminCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 ${className}`}
    >
      {children}
    </div>
  );
}

export function AdminBadge({
  children,
  variant = "neutral",
}: {
  children: ReactNode;
  variant?: BadgeVariant;
}) {
  return (
    <span
      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${badgeStyles[variant]}`}
    >
      {children}
    </span>
  );
}

export function AdminStatCard({
  title,
  value,
  trend,
  icon: Icon,
  trendType = "up",
}: {
  title: string;
  value: string;
  trend: string;
  icon: LucideIcon;
  trendType?: "up" | "down";
}) {
  return (
    <AdminCard className="group flex cursor-default flex-col gap-4 p-6 transition-all hover:border-orange-200">
      <div className="flex items-start justify-between">
        <div className="rounded-2xl bg-slate-50 p-3 text-slate-600 transition-all group-hover:bg-orange-600 group-hover:text-white dark:bg-slate-800 dark:text-slate-300">
          <Icon size={22} />
        </div>
        <div
          className={`flex items-center gap-0.5 text-xs font-bold ${
            trendType === "up" ? "text-emerald-600" : "text-rose-600"
          }`}
        >
          {trendType === "up" ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {trend}
        </div>
      </div>
      <div>
        <p className="text-sm font-semibold tracking-tight text-slate-500 dark:text-slate-400">
          {title}
        </p>
        <h3 className="mt-1 text-3xl font-black tracking-tighter text-slate-900 dark:text-white">
          {value}
        </h3>
      </div>
    </AdminCard>
  );
}
