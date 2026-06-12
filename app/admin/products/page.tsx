"use client";

import { useMemo, useState } from "react";
import { Filter, MoreVertical, Plus, Search } from "lucide-react";

import { AdminBadge, AdminCard } from "@/components/admin/admin-primitives";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type ProductStatus = "Active" | "Low Stock" | "Out of Stock";

type Product = {
  name: string;
  cat: string;
  price: string;
  stock: number;
  status: ProductStatus;
};

const initialProducts: Product[] = [
  { name: "Orange Air Buds Pro", cat: "Electronics", price: "$129.00", stock: 45, status: "Active" },
  { name: "Classic Cotton Hoodie", cat: "Fashion", price: "$59.00", stock: 12, status: "Low Stock" },
  { name: "Minimal Desk Lamp", cat: "Home Decor", price: "$89.50", stock: 0, status: "Out of Stock" },
  { name: "Solar Power Bank", cat: "Accessories", price: "$45.00", stock: 128, status: "Active" },
];

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [query, setQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    cat: "",
    price: "",
    stock: "0",
  });

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return products;
    }

    return products.filter((product) =>
      [product.name, product.cat, product.price].some((value) =>
        value.toLowerCase().includes(normalizedQuery)
      )
    );
  }, [products, query]);

  function getStatus(stock: number): ProductStatus {
    if (stock <= 0) {
      return "Out of Stock";
    }

    if (stock <= 12) {
      return "Low Stock";
    }

    return "Active";
  }

  function resetForm() {
    setForm({
      name: "",
      cat: "",
      price: "",
      stock: "0",
    });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const stock = Number(form.stock);
    const normalizedPrice = form.price.trim().replace(/^\$/, "");

    if (!form.name.trim() || !form.cat.trim() || !normalizedPrice || Number.isNaN(stock)) {
      return;
    }

    const nextProduct: Product = {
      name: form.name.trim(),
      cat: form.cat.trim(),
      price: `$${Number(normalizedPrice).toFixed(2)}`,
      stock,
      status: getStatus(stock),
    };

    setProducts((current) => [nextProduct, ...current]);
    resetForm();
    setIsDialogOpen(false);
  }

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div className="group relative w-full md:w-96">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-orange-600"
            size={18}
          />
          <input
            type="text"
            placeholder="Search items, categories, SKU..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-12 pr-4 text-sm font-medium outline-none transition-all focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 dark:border-slate-800 dark:bg-slate-900"
          />
        </div>
        <div className="flex w-full gap-2 md:w-auto">
          <button
            type="button"
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 md:flex-none"
          >
            <Filter size={18} />
            Filters
          </button>
          <button
            type="button"
            onClick={() => setIsDialogOpen(true)}
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-orange-600 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-xl shadow-orange-600/20 transition-all hover:bg-orange-700 md:flex-none"
          >
            <Plus size={18} />
            New Product
          </button>
        </div>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-xl rounded-[28px] border border-slate-200 bg-white p-0 dark:border-slate-800 dark:bg-slate-950">
          <form onSubmit={handleSubmit}>
            <DialogHeader className="gap-3 border-b border-slate-100 px-6 py-6 dark:border-slate-800">
              <DialogTitle className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                Add Product
              </DialogTitle>
              <DialogDescription className="text-sm text-slate-500 dark:text-slate-400">
                Create a new catalog item and publish it to the inventory list.
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-5 px-6 py-6 sm:grid-cols-2">
              <label className="space-y-2 sm:col-span-2">
                <span className="text-[10px] font-black uppercase tracking-[0.24em] text-slate-400">
                  Product Name
                </span>
                <input
                  required
                  value={form.name}
                  onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 outline-none transition focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                  placeholder="Orange Smart Lamp"
                />
              </label>

              <label className="space-y-2">
                <span className="text-[10px] font-black uppercase tracking-[0.24em] text-slate-400">
                  Category
                </span>
                <input
                  required
                  value={form.cat}
                  onChange={(event) => setForm((current) => ({ ...current, cat: event.target.value }))}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 outline-none transition focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                  placeholder="Electronics"
                />
              </label>

              <label className="space-y-2">
                <span className="text-[10px] font-black uppercase tracking-[0.24em] text-slate-400">
                  Inventory
                </span>
                <input
                  required
                  min="0"
                  type="number"
                  value={form.stock}
                  onChange={(event) => setForm((current) => ({ ...current, stock: event.target.value }))}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 outline-none transition focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                  placeholder="24"
                />
              </label>

              <label className="space-y-2 sm:col-span-2">
                <span className="text-[10px] font-black uppercase tracking-[0.24em] text-slate-400">
                  Price
                </span>
                <input
                  required
                  min="0"
                  step="0.01"
                  type="number"
                  value={form.price}
                  onChange={(event) => setForm((current) => ({ ...current, price: event.target.value }))}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 outline-none transition focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                  placeholder="149.00"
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
                className="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-900"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-2xl bg-orange-600 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-orange-600/20 transition hover:bg-orange-700"
              >
                Save Product
              </button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AdminCard className="overflow-hidden">
        <div className="hidden md:block">
          <table className="w-full text-left">
            <thead className="border-b border-slate-200 bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400 dark:border-slate-800 dark:bg-slate-800/50">
              <tr>
                <th className="px-8 py-5">Product Details</th>
                <th className="px-6 py-5">Category</th>
                <th className="px-6 py-5">Price</th>
                <th className="px-6 py-5">Inventory</th>
                <th className="px-6 py-5">Status</th>
                <th className="px-6 py-5" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredProducts.map((product) => (
                <tr
                  key={product.name}
                  className="group transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
                >
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 flex-shrink-0 rounded-xl bg-slate-100 dark:bg-slate-800" />
                      <span className="font-bold text-slate-900 transition-colors group-hover:text-orange-600 dark:text-white">
                        {product.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <AdminBadge variant="neutral">{product.cat}</AdminBadge>
                  </td>
                  <td className="px-6 py-5 font-black text-slate-900 dark:text-white">{product.price}</td>
                  <td className="px-6 py-5">
                    <span className={`text-sm font-bold ${product.stock === 0 ? "text-rose-500" : "text-slate-500"}`}>
                      {product.stock} units
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <AdminBadge
                      variant={
                        product.status === "Active"
                          ? "success"
                          : product.status === "Low Stock"
                            ? "warning"
                            : "danger"
                      }
                    >
                      {product.status}
                    </AdminBadge>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="rounded-lg p-2 text-slate-300 transition-all hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800 md:hidden">
          {filteredProducts.map((product) => (
            <div key={product.name} className="space-y-4 p-6">
              <div className="flex gap-4">
                <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-slate-100 dark:bg-slate-800" />
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <h4 className="pr-4 text-sm font-bold leading-tight">{product.name}</h4>
                    <AdminBadge variant={product.status === "Active" ? "success" : "warning"}>
                      {product.status}
                    </AdminBadge>
                  </div>
                  <p className="mt-1 text-[10px] font-black uppercase tracking-widest text-slate-400">
                    {product.cat}
                  </p>
                </div>
              </div>
              <div className="flex items-end justify-between pt-2">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Price
                  </p>
                  <span className="text-lg font-black text-slate-900 dark:text-white">
                    {product.price}
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Inventory
                  </p>
                  <span className="text-sm font-bold">{product.stock} in stock</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </AdminCard>
    </div>
  );
}
