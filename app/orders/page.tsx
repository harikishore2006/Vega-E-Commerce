"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Package, ChevronRight, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

type Order = {
  id: string;
  created_at: string;
  total_amount: number;
  status: string;
  items: { name: string; quantity: number; price: number }[];
};

const statusStyle: Record<string, string> = {
  pending: "text-yellow-400",
  processing: "text-blue-400",
  delivered: "text-[#22C55E]",
  cancelled: "text-red-400",
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);

      if (currentUser) {
        const { data, error } = await supabase
          .from("orders")
          .select("*")
          .eq("user_id", currentUser.id)
          .order("created_at", { ascending: false });

        if (data) setOrders(data);
      }
      setLoading(false);
    });
  }, []);

  const formatDate = (isoDate: string) =>
    new Date(isoDate).toLocaleDateString("en-IN", {
      day: "numeric", month: "long", year: "numeric",
    });

  if (loading) {
    return (
      <main className="min-h-screen pt-32 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#22C55E]/20 border-t-[#22C55E] rounded-full animate-spin" />
      </main>
    );
  }

  if (!user) {
    return (
      <main className="min-h-screen pt-40 flex flex-col items-center justify-center text-center px-6">
        <ShoppingBag className="w-20 h-20 text-gray-700 mb-8" />
        <h1 className="text-4xl font-bold uppercase tracking-tighter mb-4">Login Required</h1>
        <p className="text-gray-500 font-light mb-10 max-w-sm">Please login to your account to view your premium order history.</p>
        <Link href="/account" className="bg-[#22C55E] text-black px-12 py-4 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-white transition-all">
          Access Account
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-32 pb-24 px-6 sm:px-12 max-w-7xl mx-auto">
      <div className="mb-16">
        <span className="text-[#22C55E] uppercase tracking-[0.4em] font-bold text-sm mb-4 block">Archive</span>
        <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter">
          Your <span className="text-gray-500 font-light italic">Orders</span>
        </h1>
      </div>

      {orders.length === 0 ? (
        <div className="py-32 text-center">
          <Package className="w-20 h-20 text-gray-700 mx-auto mb-8" />
          <p className="text-gray-500 uppercase tracking-[0.3em] font-bold text-sm mb-10">No orders yet — start your first harvest</p>
          <Link href="/products" className="inline-block border border-white/10 hover:border-white px-12 py-5 rounded-full uppercase tracking-widest text-xs transition-colors">
            Browse Collection
          </Link>
        </div>
      ) : (
        <div className="space-y-8">
          {orders.map((order, i) => {
            const itemList = Array.isArray(order.items)
              ? order.items.map((it: any) => it.name)
              : [];

            return (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="glass-card p-10 rounded-[3rem] border-white/5 flex flex-col md:flex-row items-center gap-10"
              >
                <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center flex-shrink-0">
                  <Package className="w-10 h-10 text-gray-400" />
                </div>

                <div className="flex-1 flex flex-col md:flex-row md:items-center justify-between gap-8">
                  <div>
                    <h2 className="text-lg font-bold uppercase tracking-tight mb-2 font-mono text-gray-300">
                      #{order.id.slice(0, 8).toUpperCase()}
                    </h2>
                    <div className="flex items-center gap-4 text-xs uppercase tracking-widest text-gray-500 font-bold flex-wrap">
                      <span>{formatDate(order.created_at)}</span>
                      {itemList.length > 0 && (
                        <>
                          <span className="w-1 h-1 bg-gray-800 rounded-full" />
                          <span>{itemList.slice(0, 2).join(", ")}{itemList.length > 2 ? ` +${itemList.length - 2} more` : ""}</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-12">
                    <div className="text-right">
                      <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">Status</p>
                      <p className={`font-bold uppercase text-sm tracking-widest ${statusStyle[order.status] || "text-gray-400"}`}>
                        {order.status}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">Total Paid</p>
                      <p className="text-2xl font-black italic">₹{order.total_amount}</p>
                    </div>
                  </div>
                </div>

                <button className="p-4 glass-card rounded-full hover:bg-white/10 transition-colors">
                  <ChevronRight className="w-6 h-6" />
                </button>
              </motion.div>
            );
          })}
        </div>
      )}

      <div className="mt-20 text-center">
        <p className="text-gray-600 text-[10px] uppercase tracking-[0.5em] font-bold mb-8">Ready for more?</p>
        <Link href="/products" className="inline-block border border-white/10 hover:border-white px-12 py-5 rounded-full uppercase tracking-widest text-xs transition-colors">
          Start a New Selection
        </Link>
      </div>
    </main>
  );
}
