"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Leaf, ShieldCheck, Clock } from "lucide-react";
import Image from "next/image";
import { products, Product } from "@/lib/data";
import ProductCard from "@/components/ui/ProductCard";
import { supabase } from "@/lib/supabase";
import { useEffect, useState } from "react";

export default function Home() {
  const [productList, setProductList] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Leafy Greens", "Root Vegetables", "Daily Essentials", "Organic Fruits"];

  useEffect(() => {
    async function fetchTrending() {
      try {
        const { data, error } = await supabase.from("products").select("*");
        if (data && data.length > 0) {
          setProductList(data);
        } else {
          setProductList(products);
        }
      } catch (err) {
        setProductList(products);
      }
    }
    fetchTrending();
  }, []);

  const finalDisplay = productList.length > 0 ? productList : products;

  const trendingProducts = finalDisplay.filter(p => ["1", "4", "7", "9", "13", "14", "15"].includes(p.id));

  const filteredProducts = selectedCategory === "All" 
    ? finalDisplay
    : finalDisplay.filter(p => p.category === selectedCategory || p.type === selectedCategory);

  return (
    <main className="min-h-screen bg-[#0D0D0D] text-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-start overflow-hidden">
        {/* Background Image Setup */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2574&auto=format&fit=crop"
            alt="Fresh Vegetables Background"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-black/60 z-10"></div>
          {/* Subtle gradient overlay for extra premium feel */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent z-10"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-12 w-full pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="uppercase tracking-[0.3em] text-[#22C55E] font-semibold text-sm mb-6 block"
            >
              The Harvest Collection
            </motion.span>

            <h1 className="text-6xl md:text-8xl font-bold leading-[1.1] tracking-tighter uppercase mb-6">
              Fresh <br /> Vegetables <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                Delivered Daily
              </span>
            </h1>

            <p className="text-lg text-gray-300 mb-10 max-w-xl font-light tracking-wide">
              Farm fresh produce delivered to your doorstep across India in 30-60 minutes. 
              Experience the luxury of nature's finest quality.
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
              <Link href="/products" className="group relative inline-flex items-center justify-center px-8 py-4 font-medium tracking-wide text-white transition-all duration-300 bg-[#22C55E] hover:bg-[#1ea850] rounded-full overflow-hidden">
                <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-black"></span>
                <span className="relative flex items-center gap-2 uppercase text-sm">
                  Shop Now <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
              <Link href="/deals" className="group inline-flex items-center justify-center px-8 py-4 font-medium tracking-wide text-white transition-all duration-300 bg-transparent border border-white/20 hover:border-white rounded-full glass-card hover:bg-white/5 uppercase text-sm">
                View Deals
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Banner */}
      <section className="bg-[#1A1A1A] border-y border-white/5 py-8">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 flex flex-wrap justify-between items-center gap-8">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-[#22C55E]/10 rounded-full">
              <Leaf className="w-6 h-6 text-[#22C55E]" />
            </div>
            <div>
              <h3 className="text-sm uppercase tracking-wider font-semibold">100% Organic</h3>
              <p className="text-xs text-gray-400 mt-1">Sourced from local farms</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-[#22C55E]/10 rounded-full">
              <Clock className="w-6 h-6 text-[#22C55E]" />
            </div>
            <div>
              <h3 className="text-sm uppercase tracking-wider font-semibold">Fast Delivery</h3>
              <p className="text-xs text-gray-400 mt-1">30-60 minutes delivery</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-[#22C55E]/10 rounded-full">
              <ShieldCheck className="w-6 h-6 text-[#22C55E]" />
            </div>
            <div>
              <h3 className="text-sm uppercase tracking-wider font-semibold">Quality Checked</h3>
              <p className="text-xs text-gray-400 mt-1">Daily fresh guarantee</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Categories & Trending Section */}
      <section className="py-32 max-w-7xl mx-auto px-6 sm:px-12">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-[#22C55E] uppercase tracking-widest text-sm font-semibold mb-2 block">Curated Collection</span>
            <h2 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter">
              Trending <span className="text-gray-500 font-light italic">Picks</span>
            </h2>
          </div>
          <Link href="/products" className="group flex items-center gap-2 text-sm uppercase tracking-[0.3em] font-bold text-[#22C55E] hover:text-white transition-all duration-300">
            View All Collection <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>

        {/* Category Chips */}
        <div className="flex flex-wrap gap-4 mb-20">
          {categories.map((cat, i) => (
            <button 
              key={i} 
              onClick={() => setSelectedCategory(cat)}
              className={`px-8 py-3 rounded-full text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 ${
                selectedCategory === cat 
                  ? "bg-[#22C55E] text-black scale-105 shadow-xl shadow-[#22C55E]/20" 
                  : "glass-card text-gray-500 hover:text-white hover:border-white/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
          {filteredProducts.length === 0 && (
            <div className="col-span-full py-20 text-center">
              <p className="text-gray-600 uppercase tracking-widest font-bold">No results in this premium selection</p>
            </div>
          )}
        </div>
      </section>

      {/* Daily Deals Banner */}
      <section className="px-6 sm:px-12 pb-40 max-w-7xl mx-auto">
        <div className="relative h-[600px] w-full rounded-[4rem] overflow-hidden glass-card group">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1610348725531-843dff563e2c?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" />
          <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center p-12 text-center">
            <span className="text-[#22C55E] uppercase tracking-[0.5em] font-bold mb-8 block text-sm">Exclusive Harvest Event</span>
            <h2 className="text-6xl md:text-8xl font-bold uppercase tracking-tighter mb-10 max-w-4xl leading-tight">Elite Freshness <br/> <span className="text-gray-400 font-light italic">Redefined</span></h2>
            <Link href="/deals" className="bg-white text-black px-16 py-6 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-[#22C55E] hover:text-white transition-all duration-500 shadow-2xl hover:scale-105">
               Unlock Seasonal Access
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
