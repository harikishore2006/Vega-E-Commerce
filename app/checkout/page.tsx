"use client";

import { useCartStore } from "@/store/cartStore";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, CreditCard, Truck, MapPin, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const { items, getTotal, clearCart } = useCartStore();
  const [ordered, setOrdered] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<any>(null);
  const [address, setAddress] = useState({ name: "", street: "", city: "", pincode: "" });
  const router = useRouter();

  const subtotal = getTotal();
  const delivery = subtotal > 500 ? 0 : 50;
  const total = subtotal + delivery;

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });
  }, []);

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setLoading(true);
    setError(null);

    try {
      const orderItems = items.map((item) => ({
        product_id: item.id,
        name: item.name,
        quantity: item.quantity,
        price: item.price_per_kg,
      }));

      const orderPayload = {
        total_amount: total,
        status: "pending",
        items: orderItems,
        ...(user ? { user_id: user.id } : {}),
      };

      const { error: orderError } = await supabase.from("orders").insert([orderPayload]);

      if (orderError) throw orderError;

      setOrdered(true);
      clearCart();
    } catch (err: any) {
      setError(err.message || "Failed to place order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (ordered) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#0D0D0D]">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <div className="flex justify-center mb-8">
            <CheckCircle2 className="w-32 h-32 text-[#22C55E]" />
          </div>
          <h1 className="text-5xl font-bold uppercase tracking-tighter mb-4 text-white">ORDER PLACED</h1>
          <p className="text-gray-400 text-lg font-light max-w-md mx-auto mb-10">
            Thank you for shopping with VEGA. Your fresh harvest is being packed and will arrive shortly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => router.push("/orders")} className="inline-block bg-[#22C55E] text-black px-12 py-4 rounded-full font-bold uppercase text-sm tracking-widest hover:bg-white transition-all">
              View My Orders
            </button>
            <button onClick={() => router.push("/")} className="inline-block glass-card border-white/10 text-white px-12 py-4 rounded-full font-bold uppercase text-sm tracking-widest hover:bg-white/10 transition-all">
              Return Home
            </button>
          </div>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-32 pb-24 px-6 sm:px-12 max-w-5xl mx-auto">
      <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-12">Checkout</h1>

      <form onSubmit={handlePlaceOrder}>
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-12">
            {/* Section 1: Address */}
            <div className="relative">
              <div className="flex items-center gap-6 mb-10">
                <div className="w-12 h-12 bg-[#22C55E]/10 rounded-full flex items-center justify-center text-[#22C55E]">
                  <MapPin className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold uppercase tracking-tighter">Delivery Address</h2>
              </div>
              <div className="space-y-6">
                <input
                  type="text" required placeholder="Full Name"
                  value={address.name} onChange={(e) => setAddress({ ...address, name: e.target.value })}
                  className="w-full bg-[#1A1A1A] border border-white/5 rounded-2xl px-8 py-5 focus:border-[#22C55E] focus:outline-none transition-all placeholder:text-gray-600 font-medium"
                />
                <input
                  type="text" required placeholder="Street Address"
                  value={address.street} onChange={(e) => setAddress({ ...address, street: e.target.value })}
                  className="w-full bg-[#1A1A1A] border border-white/5 rounded-2xl px-8 py-5 focus:border-[#22C55E] focus:outline-none transition-all placeholder:text-gray-600 font-medium"
                />
                <div className="grid grid-cols-2 gap-6">
                  <input
                    type="text" required placeholder="City"
                    value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })}
                    className="w-full bg-[#1A1A1A] border border-white/5 rounded-2xl px-8 py-5 focus:border-[#22C55E] focus:outline-none transition-all placeholder:text-gray-600 font-medium"
                  />
                  <input
                    type="text" required placeholder="Pincode"
                    value={address.pincode} onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                    className="w-full bg-[#1A1A1A] border border-white/5 rounded-2xl px-8 py-5 focus:border-[#22C55E] focus:outline-none transition-all placeholder:text-gray-600 font-medium"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Payment */}
            <div>
              <div className="flex items-center gap-6 mb-10">
                <div className="w-12 h-12 bg-[#22C55E]/10 rounded-full flex items-center justify-center text-[#22C55E]">
                  <CreditCard className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold uppercase tracking-tighter">Payment Selection</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-center justify-between p-8 glass-card rounded-[2rem] border border-[#22C55E]/30 bg-[#22C55E]/5">
                  <span className="font-bold uppercase tracking-widest text-xs">UPI / Card</span>
                  <CheckCircle2 className="w-6 h-6 text-[#22C55E]" />
                </div>
                <div className="flex items-center justify-between p-8 glass-card rounded-[2rem] border-white/5 opacity-40">
                  <span className="font-bold uppercase tracking-widest text-xs">Cash on Delivery</span>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="glass-card p-12 rounded-[3.5rem] sticky top-32 border-white/5">
              <h2 className="text-3xl font-bold uppercase tracking-tighter mb-12">Your Harvest</h2>

              {items.length === 0 ? (
                <p className="text-gray-500 text-center py-8 uppercase tracking-widest text-xs">Your cart is empty</p>
              ) : (
                <div className="max-h-[350px] overflow-y-auto mb-12 space-y-8 pr-4">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between items-center group">
                      <div>
                        <p className="font-bold uppercase text-sm tracking-widest mb-1 group-hover:text-[#22C55E] transition-colors">{item.name}</p>
                        <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">{item.quantity} kg</p>
                      </div>
                      <p className="font-bold text-xl tracking-tighter">₹{(item.price_per_kg * item.quantity).toFixed(0)}</p>
                    </div>
                  ))}
                </div>
              )}

              <div className="pt-12 border-t border-white/10 space-y-4">
                <div className="flex justify-between items-center text-sm text-gray-500 uppercase tracking-widest">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toFixed(0)}</span>
                </div>
                <div className="flex justify-between items-center text-sm text-gray-500 uppercase tracking-widest">
                  <span className="flex items-center gap-2"><Truck className="w-4 h-4" /> Delivery</span>
                  <span className={delivery === 0 ? "text-[#22C55E]" : ""}>{delivery === 0 ? "FREE" : `₹${delivery}`}</span>
                </div>
                <div className="flex justify-between items-center text-4xl font-bold uppercase tracking-[0.1em] pt-4 border-t border-white/10">
                  <span className="text-sm tracking-widest opacity-50">Total</span>
                  <span className="text-[#22C55E] tracking-tighter font-black">₹{total.toFixed(0)}</span>
                </div>

                {error && (
                  <p className="text-red-500 text-xs uppercase tracking-widest font-bold text-center">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={loading || items.length === 0}
                  className="w-full bg-white text-black py-6 rounded-full font-bold uppercase tracking-[0.2em] text-sm mt-8 hover:bg-[#22C55E] hover:text-white transition-all duration-500 shadow-2xl hover:shadow-[#22C55E]/40 disabled:opacity-40 flex items-center justify-center gap-3"
                >
                  {loading ? (
                    <><Loader2 className="w-5 h-5 animate-spin" /> Processing...</>
                  ) : (
                    "Complete Payment"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </main>
  );
}
