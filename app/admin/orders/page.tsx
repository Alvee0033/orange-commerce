"use client";

import { CheckCircle2, Clock, Truck } from "lucide-react";

import { AdminBadge, AdminCard } from "@/components/admin/admin-primitives";

const orders = [
  { id: "#ORD-9921", user: "Sarah Jenkins", items: 2, total: "$245.00", date: "2 mins ago", status: "Processing" },
  { id: "#ORD-9920", user: "Michael Chen", items: 1, total: "$89.50", date: "1 hour ago", status: "Shipped" },
  { id: "#ORD-9919", user: "Emily Davis", items: 5, total: "$1,240.00", date: "4 hours ago", status: "Delivered" },
];

export default function AdminOrdersPage() {
  return (
    <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
      <div className="grid grid-cols-3 gap-4">
        <AdminCard className="group p-5 text-center transition-colors hover:bg-orange-50 dark:hover:bg-orange-900/10">
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-orange-600">
            Pending
          </p>
          <p className="mt-1 text-2xl font-black">12</p>
        </AdminCard>
        <AdminCard className="group p-5 text-center transition-colors hover:bg-orange-50 dark:hover:bg-orange-900/10">
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-orange-600">
            Active
          </p>
          <p className="mt-1 text-2xl font-black">45</p>
        </AdminCard>
        <AdminCard className="group p-5 text-center transition-colors hover:bg-orange-50 dark:hover:bg-orange-900/10">
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-orange-600">
            Shipped
          </p>
          <p className="mt-1 text-2xl font-black">128</p>
        </AdminCard>
      </div>

      <AdminCard className="divide-y divide-slate-100 dark:divide-slate-800">
        {orders.map((order) => (
          <div
            key={order.id}
            className="group flex cursor-pointer items-center justify-between p-6 transition-all hover:bg-slate-50 dark:hover:bg-slate-800/30"
          >
            <div className="flex items-center gap-5">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-all ${
                  order.status === "Delivered"
                    ? "bg-emerald-50 text-emerald-600"
                    : "bg-slate-50 text-slate-400 group-hover:bg-orange-600 group-hover:text-white dark:bg-slate-800"
                }`}
              >
                {order.status === "Shipped" ? (
                  <Truck size={20} />
                ) : order.status === "Delivered" ? (
                  <CheckCircle2 size={20} />
                ) : (
                  <Clock size={20} />
                )}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-black text-slate-900 dark:text-white">{order.id}</h4>
                  <AdminBadge variant={order.status === "Delivered" ? "success" : "primary"}>
                    {order.status}
                  </AdminBadge>
                </div>
                <p className="mt-1 text-sm font-bold text-slate-500">
                  {order.user} • {order.items} items
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-lg font-black">{order.total}</p>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                {order.date}
              </p>
            </div>
          </div>
        ))}
      </AdminCard>
    </div>
  );
}
