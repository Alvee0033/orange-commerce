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

type StatCardColor = "orange" | "blue" | "emerald" | "purple" | "neutral";

const colorStyles: Record<StatCardColor, {
  bg: string;
  text: string;
  hoverBorder: string;
}> = {
  orange: {
    bg: "bg-orange-50 text-orange-600 dark:bg-orange-950/20 dark:text-orange-400",
    text: "text-orange-600 dark:text-orange-400",
    hoverBorder: "hover:border-orange-500/40 hover:shadow-sm",
  },
  blue: {
    bg: "bg-blue-50 text-blue-600 dark:bg-blue-950/20 dark:text-blue-400",
    text: "text-blue-600 dark:text-blue-400",
    hoverBorder: "hover:border-blue-500/40 hover:shadow-sm",
  },
  emerald: {
    bg: "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400",
    text: "text-emerald-600 dark:text-emerald-400",
    hoverBorder: "hover:border-emerald-500/40 hover:shadow-sm",
  },
  purple: {
    bg: "bg-purple-50 text-purple-600 dark:bg-purple-950/20 dark:text-purple-400",
    text: "text-purple-600 dark:text-purple-400",
    hoverBorder: "hover:border-purple-500/40 hover:shadow-sm",
  },
  neutral: {
    bg: "bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
    text: "text-slate-600 dark:text-slate-300",
    hoverBorder: "hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-sm",
  },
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
      className={`rounded-2xl border border-slate-200 bg-white shadow-xs transition-colors dark:border-slate-800/80 dark:bg-slate-900/90 ${className}`}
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
      className={`rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider ${badgeStyles[variant]}`}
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
  color = "neutral",
}: {
  title: string;
  value: string;
  trend: string;
  icon: LucideIcon;
  trendType?: "up" | "down";
  color?: StatCardColor;
}) {
  const styles = colorStyles[color];
  return (
    <AdminCard className={`group flex cursor-default flex-col gap-2.5 p-4 transition-all duration-300 ${styles.hoverBorder}`}>
      <div className="flex items-start justify-between">
        <div className={`rounded-xl p-2.5 transition-all group-hover:scale-105 duration-300 ${styles.bg}`}>
          <Icon size={18} />
        </div>
        <div
          className={`flex items-center gap-0.5 text-[10px] font-bold ${
            trendType === "up" ? "text-emerald-600" : "text-rose-600"
          }`}
        >
          {trendType === "up" ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          {trend}
        </div>
      </div>
      <div>
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
          {title}
        </p>
        <h3 className="mt-0.5 text-2xl font-black tracking-tight text-slate-900 dark:text-white">
          {value}
        </h3>
      </div>
    </AdminCard>
  );
}
