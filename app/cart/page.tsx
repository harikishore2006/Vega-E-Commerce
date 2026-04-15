"use client";

import { useCartStore } from "@/store/cartStore";
import Image from "next/image";
import Link from "next/link";
import { Trash2, Plus, Minus, ArrowLeft, ShoppingCart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotal } = useCartStore();
  const subtotal = getTotal();
  const delivery = subtotal > 500 ? 0 : 50; // free delivery over ₹500
  const total = subtotal + delivery;

  if (items.length === 0) {
    return (
      <main className="min-h-screen pt-32 flex flex-col items-center justify-center p-6 text-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mb-8 p-12 rounded-full glass-card"
        >
          <ShoppingCart className="w-24 h-24 text-gray-700" />
        </motion.div>
        <h2 className="text-3xl font-bold uppercase tracking-widest text-white mb-4">Your bag is empty</h2>
        <p className="text-gray-400 mb-8 max-w-md">Discover our fresh collection of organic vegetables and start your healthy journey today.</p>
        <Link href="/products" className="bg-[#22C55E] text-black px-12 py-4 rounded-full font-bold uppercase text-sm tracking-[0.2em] hover:bg-white hover:scale-105 transition-all duration-300">
          Explore Products
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-32 pb-24 px-6 sm:px-12 max-w-7xl mx-auto">
      <div className="flex items-center gap-4 mb-12">
        <Link href="/products" className="p-2 glass-card rounded-full hover:bg-white/10 transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-400" />
        </Link>
        <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter">Shopping <span className="text-gray-500">Bag</span></h1>
      </div>
      
      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          <AnimatePresence>
            {items.map((item) => (
              <motion.div 
                key={item.id} 
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex flex-col sm:flex-row gap-8 glass-card p-8 rounded-[2.5rem] items-center relative overflow-hidden group border-white/5"
              >
                <div className="w-full sm:w-40 h-40 relative rounded-2xl overflow-hidden bg-black flex-shrink-0">
                  <Image src={item.image_url} alt={item.name} fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-2xl font-bold uppercase tracking-tighter mb-2">{item.name}</h3>
                  <p className="text-[#22C55E] font-bold tracking-widest text-sm uppercase mb-6">₹{item.price_per_kg} / kg</p>
                  
                  <div className="flex items-center justify-center sm:justify-start gap-4">
                    <div className="flex items-center glass-card rounded-full p-1 border-white/5">
                      <button 
                        onClick={() => updateQuantity(item.id, Math.max(0.5, item.quantity - 0.5))} 
                        className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-16 text-center font-bold text-lg">{item.quantity} kg</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 0.5)} 
                        className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col items-end justify-between self-stretch">
                   <p className="text-2xl font-light">₹{(item.price_per_kg * item.quantity).toFixed(0)}</p>
                   <button 
                    onClick={() => removeItem(item.id)} 
                    className="p-3 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-full transition-all duration-300"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="lg:col-span-1">
          <div className="glass-card p-8 rounded-[2rem] h-fit sticky top-32 border-white/5">
            <h2 className="text-2xl font-bold uppercase tracking-widest mb-8 border-b border-white/10 pb-6">Summary</h2>
            <div className="space-y-6 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-gray-400 uppercase tracking-widest">Subtotal</span>
                <span className="text-xl font-medium">₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400 uppercase tracking-widest">Estimated Shipping</span>
                <span className="text-xl font-medium">{delivery === 0 ? <span className="text-[#22C55E]">FREE</span> : `₹${delivery.toFixed(2)}`}</span>
              </div>
              <div className="border-t border-white/10 pt-6 flex justify-between items-center">
                <span className="text-white font-bold uppercase tracking-[0.2em]">Total</span>
                <span className="text-3xl font-bold text-[#22C55E]">₹{total.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="mt-10 space-y-4">
              <Link href="/checkout" className="block w-full text-center bg-white text-black py-5 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-[#22C55E] hover:text-white transition-all duration-500 hover:scale-[1.02]">
                Check Out
              </Link>
              <p className="text-[10px] text-gray-500 text-center uppercase tracking-widest">
                Prices include all shipping and delivery charges where applicable.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
