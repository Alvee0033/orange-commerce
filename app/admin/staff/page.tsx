"use client";

import { useState } from "react";
import { Plus, ShieldAlert, UserCheck, Users, Trash2 } from "lucide-react";

import { AdminCard, AdminStatCard, AdminBadge } from "@/components/admin/admin-primitives";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type StaffMember = {
  name: string;
  email: string;
  role: "Administrator" | "Store Manager" | "Order Packer";
  status: "Online" | "Offline";
};

const initialStaff: StaffMember[] = [
  { name: "Morsalin Islam Alvy", email: "alvy@orange.com", role: "Administrator", status: "Online" },
  { name: "Tasnim Rahman", email: "tasnim@orange.com", role: "Store Manager", status: "Online" },
  { name: "Sadia Chowdhury", email: "sadia@orange.com", role: "Order Packer", status: "Offline" },
];

export default function AdminStaffPage() {
  const [staffList, setStaffList] = useState<StaffMember[]>(initialStaff);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "Order Packer",
  });

  function resetForm() {
    setForm({
      name: "",
      email: "",
      role: "Order Packer",
    });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim()) {
      return;
    }

    const nextStaff: StaffMember = {
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      role: form.role as "Administrator" | "Store Manager" | "Order Packer",
      status: "Offline",
    };

    setStaffList((current) => [...current, nextStaff]);
    resetForm();
    setIsDialogOpen(false);
  }

  function removeStaff(email: string) {
    setStaffList((current) => current.filter((s) => s.email !== email));
  }

  return (
    <div className="space-y-5 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black tracking-tight">Staff Members</h2>
          <p className="text-xs text-slate-500">Manage permissions and team members who access this panel</p>
        </div>
        <button
          type="button"
          onClick={() => setIsDialogOpen(true)}
          className="flex items-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-lg shadow-orange-600/15 transition-all hover:bg-orange-700"
        >
          <Plus size={16} />
          Add Member
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <AdminStatCard title="Total staff accounts" value={staffList.length.toString()} trend="Active members" icon={Users} color="blue" />
        <AdminStatCard title="Staff members online" value={staffList.filter((s) => s.status === "Online").length.toString()} trend="Currently working" icon={UserCheck} color="emerald" />
        <AdminStatCard title="Account Security Level" value="High" trend="2-Factor Active" icon={ShieldAlert} color="orange" />
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-xl sm:max-w-lg rounded-2xl border border-slate-200 bg-white p-0 dark:border-slate-800 dark:bg-slate-950">
          <form onSubmit={handleSubmit}>
            <DialogHeader className="gap-2 border-b border-slate-100 px-5 py-4 dark:border-slate-800">
              <DialogTitle className="text-lg font-black tracking-tight text-slate-900 dark:text-white">
                Add Team Member
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-500 dark:text-slate-400">
                Create an admin panel account for a new staff member.
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-4 px-5 py-5 sm:grid-cols-2">
              <label className="space-y-1 sm:col-span-2">
                <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                  Full Name
                </span>
                <input
                  required
                  value={form.name}
                  onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-900 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                  placeholder="E.g. Tanvir Rahman"
                />
              </label>

              <label className="space-y-1 sm:col-span-2">
                <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                  Email Address
                </span>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-900 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                  placeholder="tanvir@orange.com"
                />
              </label>

              <label className="space-y-1 sm:col-span-2">
                <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                  Role / Permissions
                </span>
                <select
                  value={form.role}
                  onChange={(event) => setForm((current) => ({ ...current, role: event.target.value }))}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-900 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                >
                  <option value="Order Packer">Order Packer (Pack and deliver)</option>
                  <option value="Store Manager">Store Manager (Products & discounts)</option>
                  <option value="Administrator">Administrator (Full Access)</option>
                </select>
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
                Add Member
              </button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AdminCard className="overflow-hidden">
        <table className="w-full text-left">
          <thead className="border-b border-slate-200 bg-slate-50 text-[9px] font-black uppercase tracking-widest text-slate-400 dark:border-slate-800 dark:bg-slate-800/50">
            <tr>
              <th className="px-5 py-3.5">Name</th>
              <th className="px-4 py-3.5">Email</th>
              <th className="px-4 py-3.5">Role</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-4 py-3.5" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {staffList.map((member) => (
              <tr
                key={member.email}
                className="group transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
              >
                <td className="px-5 py-3">
                  <span className="font-bold text-slate-900 dark:text-white">
                    {member.name}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-500 font-medium">
                  {member.email}
                </td>
                <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">
                  {member.role}
                </td>
                <td className="px-4 py-3">
                  <span className="flex items-center gap-1.5 font-bold">
                    <span className={`h-2.5 w-2.5 rounded-full ${member.status === "Online" ? "bg-emerald-500 animate-pulse" : "bg-slate-300"}`} />
                    {member.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => removeStaff(member.email)}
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
