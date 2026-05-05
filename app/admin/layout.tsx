"use client";

import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Bell, Menu, Settings, X } from "lucide-react";
import { usePathname } from "next/navigation";

import AdminSidebar from "@/components/admin/AdminSidebar";
import { adminMenuItems } from "@/components/admin/admin-config";
import PageTransition from "@/components/admin/PageTransition";

export default function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  const activeItem = useMemo(
    () => adminMenuItems.find((item) => item.href === pathname) ?? adminMenuItems[0],
    [pathname]
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FDFDFD] font-sans text-slate-900 selection:bg-orange-100 selection:text-orange-900 dark:bg-slate-950 dark:text-slate-100">
      <div
        className={`fixed left-0 top-0 z-50 h-screen w-72 transition-all duration-500 lg:translate-x-0 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <AdminSidebar onNavigate={() => setIsSidebarOpen(false)} />
      </div>

      <main className="relative min-h-screen lg:ml-72">
        <header className="sticky top-0 z-40 flex items-center justify-between border-b border-slate-100 bg-[#FDFDFD]/90 px-8 py-6 backdrop-blur-2xl dark:border-slate-800/50 dark:bg-slate-950/90">
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setIsSidebarOpen(true)}
              className="rounded-2xl p-3 text-slate-500 transition-all hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
            >
              <Menu size={24} />
            </button>
            <div>
              <h2 className="text-xs font-black uppercase tracking-[4px] text-slate-400">
                System / {activeItem.label}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-4 rounded-2xl border border-slate-100 bg-slate-50 px-6 py-2.5 dark:border-slate-800 dark:bg-slate-800/50 sm:flex">
              <div className="flex -space-x-2">
                {[1, 2].map((item) => (
                  <div
                    key={item}
                    className="h-6 w-6 rounded-full border-2 border-white bg-slate-200 dark:border-slate-900"
                  />
                ))}
              </div>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                3 Active Admins
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsNotificationsOpen((open) => !open)}
              className="relative rounded-2xl border border-slate-200 bg-white p-3 text-slate-900 shadow-sm transition-all hover:scale-105 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
            >
              <Bell size={20} />
              <span className="absolute right-0 top-0 h-4 w-4 rounded-full border-4 border-[#FDFDFD] bg-orange-600 dark:border-slate-950" />
            </button>
          </div>
        </header>

        <div className="mx-auto max-w-7xl p-8 pb-32 lg:pb-12">
          <PageTransition>{children}</PageTransition>
        </div>
      </main>

      <nav className="fixed bottom-8 left-1/2 z-[60] flex w-[calc(100%-64px)] max-w-sm -translate-x-1/2 items-center justify-around rounded-[32px] border border-white/10 bg-slate-900 p-3 text-white shadow-2xl dark:bg-white dark:text-slate-900 lg:hidden">
        {adminMenuItems.slice(0, 4).map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-[24px] p-4 transition-all ${
                isActive ? "bg-orange-600 text-white shadow-lg" : "opacity-40 hover:opacity-100"
              }`}
            >
              <item.icon size={22} strokeWidth={isActive ? 2.5 : 2} />
            </Link>
          );
        })}
        <Link
          href="/admin/settings"
          className={`rounded-[24px] p-4 transition-all ${
            pathname === "/admin/settings"
              ? "bg-orange-600 text-white shadow-lg"
              : "opacity-40 hover:opacity-100"
          }`}
        >
          <Settings size={22} strokeWidth={pathname === "/admin/settings" ? 2.5 : 2} />
        </Link>
      </nav>

      {isSidebarOpen ? (
        <button
          type="button"
          aria-label="Close sidebar"
          className="fixed inset-0 z-[55] bg-slate-950/60 backdrop-blur-md lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      ) : null}

      {isNotificationsOpen ? (
        <div className="fixed right-8 top-24 z-[70] w-96 animate-in slide-in-from-top-4 rounded-[32px] border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-6 flex items-center justify-between">
            <h4 className="text-xs font-black uppercase tracking-[3px] text-slate-400">
              Activity Feed
            </h4>
            <button
              type="button"
              onClick={() => setIsNotificationsOpen(false)}
              className="rounded-xl p-2 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X size={18} />
            </button>
          </div>
          <div className="space-y-4">
            {[
              {
                title: "Anomaly Detected",
                desc: "Unusual traffic spike from Singapore node.",
                time: "4m ago",
                tone: "text-orange-600 bg-orange-50 dark:bg-orange-900/20",
              },
              {
                title: "Payout Processed",
                desc: "Your weekly revenue has been sent to Bank.",
                time: "1h ago",
                tone: "text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20",
              },
            ].map((notification) => (
              <div
                key={notification.title}
                className="flex cursor-pointer gap-4 rounded-2xl p-3 transition-all hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <div
                  className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl ${notification.tone}`}
                >
                  <Bell size={18} />
                </div>
                <div>
                  <div className="flex items-start justify-between">
                    <p className="text-sm font-black tracking-tight">{notification.title}</p>
                    <span className="ml-2 whitespace-nowrap text-[10px] font-bold text-slate-400">
                      {notification.time}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium leading-snug text-slate-500">
                    {notification.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <button
            type="button"
            className="mt-6 w-full rounded-2xl border-2 border-slate-100 py-4 text-[10px] font-black uppercase tracking-widest transition-all hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800"
          >
            Archive All Notifications
          </button>
        </div>
      ) : null}
    </div>
  );
}
