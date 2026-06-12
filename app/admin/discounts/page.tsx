"use client";

import { useState } from "react";
import { Plus, Tag, TrendingUp, Users, Trash2 } from "lucide-react";

import { AdminCard, AdminStatCard, AdminBadge } from "@/components/admin/admin-primitives";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type Coupon = {
  code: string;
  type: "Percentage" | "Flat Rate";
  amount: string;
  timesUsed: number;
  status: "Active" | "Inactive";
  ends: string;
};

const initialCoupons: Coupon[] = [
  { code: "ORANGE10", type: "Percentage", amount: "10%", timesUsed: 412, status: "Active", ends: "30 Jun 2026" },
  { code: "WELCOMEBD", type: "Flat Rate", amount: "৳500", timesUsed: 728, status: "Active", ends: "31 Jul 2026" },
  { code: "WINTER20", type: "Percentage", amount: "20%", timesUsed: 100, status: "Inactive", ends: "Ended" },
];

export default function AdminDiscountsPage() {
  const [coupons, setCoupons] = useState<Coupon[]>(initialCoupons);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [form, setForm] = useState({
    code: "",
    type: "Percentage",
    amount: "",
    ends: "",
  });

  function resetForm() {
    setForm({
      code: "",
      type: "Percentage",
      amount: "",
      ends: "",
    });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.code.trim() || !form.amount.trim() || !form.ends.trim()) {
      return;
    }

    const valueSymbol = form.type === "Flat Rate" ? "৳" : "";
    const valueUnit = form.type === "Percentage" ? "%" : "";

    const nextCoupon: Coupon = {
      code: form.code.trim().toUpperCase(),
      type: form.type as "Percentage" | "Flat Rate",
      amount: `${valueSymbol}${form.amount.trim()}${valueUnit}`,
      timesUsed: 0,
      status: "Active",
      ends: form.ends,
    };

    setCoupons((current) => [nextCoupon, ...current]);
    resetForm();
    setIsDialogOpen(false);
  }

  function toggleStatus(code: string) {
    setCoupons((current) =>
      current.map((c) =>
        c.code === code ? { ...c, status: c.status === "Active" ? "Inactive" : "Active" } : c
      )
    );
  }

  function deleteCoupon(code: string) {
    setCoupons((current) => current.filter((c) => c.code !== code));
  }

  return (
    <div className="space-y-5 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black tracking-tight">Discounts & Coupons</h2>
          <p className="text-xs text-slate-500">Manage promotional discount codes for your customers</p>
        </div>
        <button
          type="button"
          onClick={() => setIsDialogOpen(true)}
          className="flex items-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-lg shadow-orange-600/15 transition-all hover:bg-orange-700"
        >
          <Plus size={16} />
          Create Coupon
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <AdminStatCard title="Active discount codes" value="8" trend="+2 new" icon={Tag} color="orange" />
        <AdminStatCard title="Coupon usage count" value="1,240 times" trend="+12% today" icon={TrendingUp} color="blue" />
        <AdminStatCard title="Total shopper savings" value="৳82,400" trend="+15%" icon={Users} color="emerald" />
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-xl sm:max-w-lg rounded-2xl border border-slate-200 bg-white p-0 dark:border-slate-800 dark:bg-slate-950">
          <form onSubmit={handleSubmit}>
            <DialogHeader className="gap-2 border-b border-slate-100 px-5 py-4 dark:border-slate-800">
              <DialogTitle className="text-lg font-black tracking-tight text-slate-900 dark:text-white">
                Create Coupon Code
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-500 dark:text-slate-400">
                Setup a new coupon code that customers can use during checkout.
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-4 px-5 py-5 sm:grid-cols-2">
              <label className="space-y-1 sm:col-span-2">
                <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                  Coupon Code Name
                </span>
                <input
                  required
                  value={form.code}
                  onChange={(event) => setForm((current) => ({ ...current, code: event.target.value }))}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-900 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                  placeholder="E.g. EID2026"
                />
              </label>

              <label className="space-y-1">
                <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                  Discount Type
                </span>
                <select
                  value={form.type}
                  onChange={(event) => setForm((current) => ({ ...current, type: event.target.value }))}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-900 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                >
                  <option value="Percentage">Percentage (%)</option>
                  <option value="Flat Rate">Flat Amount (৳)</option>
                </select>
              </label>

              <label className="space-y-1">
                <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                  Discount Value
                </span>
                <input
                  required
                  type="number"
                  value={form.amount}
                  onChange={(event) => setForm((current) => ({ ...current, amount: event.target.value }))}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-900 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                  placeholder="E.g. 15 or 500"
                />
              </label>

              <label className="space-y-1 sm:col-span-2">
                <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                  Expiration Date
                </span>
                <input
                  required
                  value={form.ends}
                  onChange={(event) => setForm((current) => ({ ...current, ends: event.target.value }))}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-900 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                  placeholder="E.g. 31 Dec 2026"
                />
              </label>
            </div>

            <DialogFooter className="m-0 rounded-b-2xl border-slate-100 bg-slate-50/80 px-5 py-3 dark:border-slate-800 dark:bg-slate-900/80">
              <button
                type="button"
                onClick={() => {
                  resetForm();
                  setIsDialogOpen(false);
                }}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-900"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-orange-600 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-orange-600/15 transition hover:bg-orange-700"
              >
                Create Coupon
              </button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AdminCard className="overflow-hidden">
        <table className="w-full text-left">
          <thead className="border-b border-slate-200 bg-slate-50 text-[9px] font-black uppercase tracking-widest text-slate-400 dark:border-slate-800 dark:bg-slate-800/50">
            <tr>
              <th className="px-5 py-3.5">Promo Code</th>
              <th className="px-4 py-3.5">Discount Amount</th>
              <th className="px-4 py-3.5">Times Used</th>
              <th className="px-4 py-3.5">Expiry Date</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-4 py-3.5" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {coupons.map((coupon) => (
              <tr
                key={coupon.code}
                className="group transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
              >
                <td className="px-5 py-3">
                  <span className="font-bold text-slate-900 dark:text-white group-hover:text-orange-600 transition-colors">
                    {coupon.code}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="font-bold text-slate-700 dark:text-slate-300">
                    {coupon.amount} ({coupon.type})
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-500 font-medium">
                  {coupon.timesUsed} checkouts
                </td>
                <td className="px-4 py-3 text-slate-500">
                  {coupon.ends}
                </td>
                <td className="px-4 py-3">
                  <button
                    type="button"
                    onClick={() => toggleStatus(coupon.code)}
                    className="cursor-pointer"
                  >
                    <AdminBadge variant={coupon.status === "Active" ? "success" : "neutral"}>
                      {coupon.status === "Active" ? "Active" : "Disabled"}
                    </AdminBadge>
                  </button>
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => deleteCoupon(coupon.code)}
                    className="rounded-md p-1.5 text-slate-300 transition-all hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/30"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </AdminCard>
    </div>
  );
}
