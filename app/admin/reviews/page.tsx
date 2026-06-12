"use client";

import { useState } from "react";
import { Star, ThumbsUp, Trash2, Check, MessageSquare } from "lucide-react";

import { AdminCard, AdminStatCard, AdminBadge } from "@/components/admin/admin-primitives";

type ProductReview = {
  id: string;
  reviewer: string;
  rating: number;
  product: string;
  comment: string;
  status: "Approved" | "Pending";
  date: string;
};

const initialReviews: ProductReview[] = [
  {
    id: "rev-1",
    reviewer: "Tasnim Rahman",
    rating: 5,
    product: "Orange Air Buds Pro",
    comment: "The sound is really clear and battery lasts super long! Best purchase in this budget.",
    status: "Approved",
    date: "10 mins ago",
  },
  {
    id: "rev-2",
    reviewer: "Morsalin Islam Alvy",
    rating: 4,
    product: "Orange Premium Jacket",
    comment: "Fits nicely and fabrics are premium quality. Deliver took 2 days in Dhaka.",
    status: "Approved",
    date: "2 hours ago",
  },
  {
    id: "rev-3",
    reviewer: "Imran Khan",
    rating: 2,
    product: "Minimalist Desk Lamp",
    comment: "The packaging box was squished. The lamp works but the USB cable is very short.",
    status: "Pending",
    date: "1 day ago",
  },
];

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<ProductReview[]>(initialReviews);

  function approveReview(id: string) {
    setReviews((current) =>
      current.map((r) => (r.id === id ? { ...r, status: "Approved" } : r))
    );
  }

  function deleteReview(id: string) {
    setReviews((current) => current.filter((r) => r.id !== id));
  }

  return (
    <div className="space-y-5 animate-in fade-in duration-500">
      <div>
        <h2 className="text-2xl font-black tracking-tight">Customer Reviews</h2>
        <p className="text-xs text-slate-500">See and moderate feedback left by product buyers</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <AdminStatCard title="Average store rating" value="4.8 / 5.0" trend="★★★★★" icon={Star} color="orange" />
        <AdminStatCard title="Total reviews received" value="412 reviews" trend="+15 this week" icon={ThumbsUp} color="blue" />
        <AdminStatCard title="Unapproved reviews" value={reviews.filter((r) => r.status === "Pending").length.toString()} trend="Pending check" icon={MessageSquare} color="purple" />
      </div>

      <AdminCard className="divide-y divide-slate-100 dark:divide-slate-800">
        {reviews.length === 0 ? (
          <div className="p-8 text-center text-slate-500 font-bold">
            No reviews remaining.
          </div>
        ) : (
          reviews.map((review) => (
            <div key={review.id} className="p-4 flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-black text-sm text-slate-900 dark:text-white">{review.reviewer}</h4>
                  <span className="text-[10px] text-slate-400 font-medium">• {review.date}</span>
                  <AdminBadge variant={review.status === "Approved" ? "success" : "warning"}>
                    {review.status === "Approved" ? "Showing on store" : "Awaiting approval"}
                  </AdminBadge>
                </div>
                <div className="flex items-center gap-0.5 text-amber-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      fill={i < review.rating ? "currentColor" : "none"}
                      className={i < review.rating ? "text-amber-500" : "text-slate-300"}
                    />
                  ))}
                  <span className="ml-2 text-[10px] font-black uppercase text-slate-400 tracking-wider">
                    on {review.product}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                  "{review.comment}"
                </p>
              </div>

              <div className="flex items-center gap-2 self-end md:self-start">
                {review.status === "Pending" && (
                  <button
                    type="button"
                    onClick={() => approveReview(review.id)}
                    className="flex items-center gap-1 rounded-xl bg-emerald-50 text-emerald-700 px-3.5 py-2 text-xs font-bold transition hover:bg-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-400"
                  >
                    <Check size={14} />
                    Approve
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => deleteReview(review.id)}
                  className="rounded-xl border border-slate-200 p-2 text-slate-400 hover:border-rose-200 hover:text-rose-600 transition dark:border-slate-800 dark:hover:border-rose-900/30"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))
        )}
      </AdminCard>
    </div>
  );
}
