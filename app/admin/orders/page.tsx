"use client";

import { CheckCircle2, Clock, Truck } from "lucide-react";

import { AdminBadge, AdminCard } from "@/components/admin/admin-primitives";

const orders = [
  { id: "#ORD-9921", user: "Nabil Ahmed", items: 2, total: "৳1,45,000", date: "2 mins ago", status: "Preparing" },
  { id: "#ORD-9920", user: "Sultana Razia", items: 1, total: "৳12,500", date: "1 hour ago", status: "Shipped" },
  { id: "#ORD-9919", user: "Abrar Fahim", items: 3, total: "৳1,80,000", date: "4 hours ago", status: "Delivered" },
];

export default function AdminOrdersPage() {
  return (
    <div className="space-y-5 animate-in fade-in zoom-in-95 duration-500">
      <div className="grid grid-cols-3 gap-4">
        <AdminCard className="group p-3.5 text-center transition-colors hover:bg-orange-50 dark:hover:bg-orange-900/10">
          <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 group-hover:text-orange-600">
            Waiting to pack
          </p>
          <p className="mt-0.5 text-xl font-black">12</p>
        </AdminCard>
        <AdminCard className="group p-3.5 text-center transition-colors hover:bg-orange-50 dark:hover:bg-orange-900/10">
          <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 group-hover:text-orange-600">
            Ready to ship
          </p>
          <p className="mt-0.5 text-xl font-black">45</p>
        </AdminCard>
        <AdminCard className="group p-3.5 text-center transition-colors hover:bg-orange-50 dark:hover:bg-orange-900/10">
          <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 group-hover:text-orange-600">
            Sent out
          </p>
          <p className="mt-0.5 text-xl font-black">128</p>
        </AdminCard>
      </div>

      <AdminCard className="divide-y divide-slate-100 dark:divide-slate-800">
        {orders.map((order) => (
          <div
            key={order.id}
            className="group flex cursor-pointer items-center justify-between p-4 transition-all hover:bg-slate-50 dark:hover:bg-slate-800/30"
          >
            <div className="flex items-center gap-4">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all ${
                  order.status === "Delivered"
                    ? "bg-emerald-50 text-emerald-600"
                    : "bg-slate-50 text-slate-400 group-hover:bg-orange-600 group-hover:text-white dark:bg-slate-800"
                }`}
              >
                {order.status === "Shipped" ? (
                  <Truck size={18} />
                ) : order.status === "Delivered" ? (
                  <CheckCircle2 size={18} />
                ) : (
                  <Clock size={18} />
                )}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-black text-slate-900 dark:text-white">{order.id}</h4>
                  <AdminBadge variant={order.status === "Delivered" ? "success" : "primary"}>
                    {order.status === "Preparing" ? "Preparing to pack" : order.status === "Shipped" ? "Sent out" : "Delivered"}
                  </AdminBadge>
                </div>
                <p className="mt-0.5 text-xs font-bold text-slate-500">
                  {order.user} • {order.items} items
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-base font-black">{order.total}</p>
              <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">
                {order.date}
              </p>
            </div>
          </div>
        ))}
      </AdminCard>
    </div>
  );
}
