"use client";

import { useCartStore } from "@/store/cartStore";
import { Product } from "@/lib/data";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, ShoppingBag, Leaf, Shield, Globe } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const { data, error } = await supabase
          .from("products")
          .select("*")
          .eq("id", id)
          .single();
        
        if (data) setProduct(data);
      } catch (err) {
        console.error("Error fetching product detail");
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
       <main className="min-h-screen pt-32 flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-[#22C55E]/20 border-t-[#22C55E] rounded-full animate-spin" />
       </main>
    );
  }

  if (!product) {
    return (
      <main className="min-h-screen pt-32 flex items-center justify-center p-6 text-center">
        <div className="glass-card p-12 rounded-[3rem]">
          <h1 className="text-4xl font-bold uppercase mb-6">Product Not Found</h1>
          <Link href="/products" className="bg-[#22C55E] text-black px-8 py-3 rounded-full font-bold uppercase text-sm">
            Back to Collection
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-32 pb-24 px-6 sm:px-12 max-w-7xl mx-auto">
      <button 
        onClick={() => router.back()}
        className="group flex items-center gap-2 text-sm uppercase tracking-widest text-gray-400 hover:text-white mb-12 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Selection
      </button>

      <div className="grid lg:grid-cols-2 gap-16">
        {/* Product Image Section */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative aspect-square rounded-[3rem] overflow-hidden glass-card group"
        >
          <Image 
            src={product.image_url} 
            alt={product.name} 
            fill 
            className="object-cover group-hover:scale-105 transition-transform duration-1000"
          />
          {product.is_organic && (
            <div className="absolute top-8 left-8 bg-[#22C55E] text-black px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest shadow-2xl">
              100% Pure Organic
            </div>
          )}
        </motion.div>

        {/* Product Details Section */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col justify-center"
        >
          <span className="text-[#22C55E] uppercase tracking-[0.4em] font-bold text-sm mb-4 block">Premium Import</span>
          <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-4 leading-none">{product.name}</h1>
          <p className="text-gray-500 uppercase tracking-widest text-sm font-medium mb-10">{product.category} • {product.origin || 'Farm Selection'}</p>
          
          <div className="flex items-end gap-2 mb-10">
            <span className="text-4xl md:text-5xl font-light">₹{product.price_per_kg}</span>
            <span className="text-gray-500 mb-2 uppercase tracking-widest text-xs">Per Kilogram</span>
          </div>

          <p className="text-gray-400 text-lg font-light leading-relaxed mb-12 max-w-xl">
            {product.description} Sourced directly from our sustainable gardens, where quality meets integrity.
          </p>

          {/* Key Attributes */}
          <div className="grid grid-cols-3 gap-6 mb-12">
            <div className="flex flex-col items-center gap-3 p-6 glass-card rounded-3xl text-center">
              <Leaf className="w-6 h-6 text-[#22C55E]" />
              <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Natural</span>
            </div>
            <div className="flex flex-col items-center gap-3 p-6 glass-card rounded-3xl text-center">
              <Shield className="w-6 h-6 text-[#22C55E]" />
              <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Guaranteed</span>
            </div>
            <div className="flex flex-col items-center gap-3 p-6 glass-card rounded-3xl text-center">
              <Globe className="w-6 h-6 text-[#22C55E]" />
              <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Origin</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6">
            <button 
              onClick={() => addItem(product, 1)}
              className="flex-1 bg-white text-black py-6 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-[#22C55E] hover:text-white transition-all duration-500 shadow-2xl flex items-center justify-center gap-3 active:scale-95"
            >
              <ShoppingBag className="w-5 h-5" /> Reserve Harvest
            </button>
          </div>

          {product.nutrients && product.nutrients.length > 0 && (
            <div className="mt-12 flex flex-wrap gap-3">
              {product.nutrients.map((n, i) => (
                <span key={i} className="px-4 py-2 border border-white/5 rounded-full text-[10px] uppercase tracking-widest text-gray-500">
                  {n}
                </span>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </main>
  );
}
