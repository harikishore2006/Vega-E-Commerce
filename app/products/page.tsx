"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import ProductCard from "@/components/ui/ProductCard";
import { products, Product } from "@/lib/data";
import { motion } from "framer-motion";

export default function ProductsPage() {
  const [productList, setProductList] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const { data, error } = await supabase.from("products").select("*");
        
        if (error) {
          console.warn("Supabase Fetch Error:", error.message);
          setProductList(products);
        } else if (data && data.length > 0) {
          setProductList(data);
        } else {
          setProductList(products);
        }
      } catch (err) {
        console.warn("Supabase Connection failed.");
        setProductList(products);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  return (
    <main className="min-h-screen pt-32 pb-24 px-6 sm:px-12 max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12"
      >
        <span className="text-[#22C55E] uppercase tracking-widest text-sm font-semibold mb-2 block">Premium Selection</span>
        <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-4">
          All <span className="text-gray-500">Produce</span>
        </h1>
        <p className="text-gray-400 max-w-2xl font-light">
          Hand-picked, premium quality vegetables sourced directly from local organic farms. 
          Freshness delivered within 60 minutes.
        </p>
      </motion.div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="h-[400px] glass-card rounded-2xl animate-pulse bg-white/5"></div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {productList.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}
