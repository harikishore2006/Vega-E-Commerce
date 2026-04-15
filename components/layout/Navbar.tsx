"use client";

import { useCartStore } from "@/store/cartStore";
import { ShoppingBag, Search, User, X, Menu } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { supabase } from "@/lib/supabase";

export default function Navbar() {
  const items = useCartStore((state) => state.items);
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const [scrolled, setScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    let mounted = true;

    async function initializeSession() {
        const { data: { session } } = await supabase.auth.getSession();
        if (mounted) {
            setUser(session?.user ?? null);
        }
    }

    initializeSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        if (mounted) {
            setUser(session?.user ?? null);
        }
    });

    return () => {
        mounted = false;
        subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 border-b ${
        scrolled
          ? "bg-[#0D0D0D]/80 backdrop-blur-md border-white/10 py-4"
          : "bg-transparent border-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group">
          <h1 className="text-2xl font-bold tracking-[0.2em] uppercase flex items-center gap-2">
            V<span className="text-[#22C55E]">E</span>GA
          </h1>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          {["Home", "Products", "Deals", "Orders", "About"].map((item) => (
            <Link
              key={item}
              href={item === "Home" ? "/" : `/${item.toLowerCase().replace(" ", "")}`}
              className="text-sm uppercase tracking-widest text-gray-400 hover:text-white transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-[#22C55E] transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setIsSearchOpen(true)}
            className="text-white hover:text-[#22C55E] transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>
          <Link href="/account" className={`transition-colors ${user ? "text-[#22C55E]" : "text-white hover:text-[#22C55E]"}`}>
            <User className="w-5 h-5" />
          </Link>
          <Link href="/cart" className="relative text-white hover:text-[#22C55E] transition-colors">
            <ShoppingBag className="w-5 h-5" />
            <AnimatePresence>
              {totalItems > 0 && (
                <motion.div
                  key="cart-badge"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-2 -right-2 w-4 h-4 bg-[#22C55E] text-black text-[10px] font-bold flex items-center justify-center rounded-full"
                >
                  {totalItems > 9 ? "9+" : totalItems}
                </motion.div>
              )}
            </AnimatePresence>
          </Link>
          
          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white hover:text-[#22C55E] transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex flex-col p-12"
          >
            <div className="max-w-7xl mx-auto w-full flex justify-end">
              <button 
                onClick={() => setIsSearchOpen(false)}
                className="p-4 glass-card rounded-full hover:bg-white/10 transition-colors"
              >
                <X className="w-8 h-8" />
              </button>
            </div>
            <div className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full">
              <span className="text-[#22C55E] uppercase tracking-[0.5em] font-bold mb-8 text-sm">Fine Grained Search</span>
              <input 
                autoFocus
                type="text" 
                placeholder="SEARCH PREMIUM HARVEST..." 
                className="w-full bg-transparent border-b-2 border-white/10 py-8 text-4xl md:text-6xl font-bold uppercase tracking-tighter focus:outline-none focus:border-[#22C55E] transition-colors placeholder:text-gray-800"
              />
              <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 font-bold uppercase tracking-widest text-[10px] text-gray-500">
                  <div className="hover:text-white cursor-pointer transition-colors">Truffle Oils</div>
                  <div className="hover:text-white cursor-pointer transition-colors">Organic Heritage</div>
                  <div className="hover:text-white cursor-pointer transition-colors">Micro-greens</div>
                  <div className="hover:text-white cursor-pointer transition-colors">Cold Pressed</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 z-[90] w-full max-w-md bg-[#0D0D0D] border-l border-white/5 p-12 flex flex-col pt-32"
          >
            <nav className="flex flex-col gap-8">
              {["Home", "Products", "Deals", "Orders", "About"].map((item) => (
                <Link
                  key={item}
                  href={item === "Home" ? "/" : `/${item.toLowerCase().replace(" ", "")}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-4xl font-bold uppercase tracking-tighter text-white hover:text-[#22C55E] transition-colors"
                >
                  {item}
                </Link>
              ))}
            </nav>
            <div className="mt-auto pt-12 border-t border-white/5 space-y-6">
                <Link href="/account" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-4 text-gray-400 font-bold uppercase tracking-widest text-xs">
                    <User className="w-4 h-4" /> My Premium Account
                </Link>
                <div className="text-[10px] text-gray-600 uppercase tracking-widest leading-relaxed">
                    VEGA Premium Harvest <br/> Delivered Across India
                </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
