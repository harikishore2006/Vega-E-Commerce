"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Plus } from "lucide-react";
import { Product, useCartStore } from "@/store/cartStore";
import Link from "next/link";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
  };

  return (
    <Link href={`/products/${product.id}`} className="block h-full">
      <motion.div
        whileHover={{ y: -8, scale: 1.02 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="group relative flex flex-col p-4 rounded-2xl glass-card overflow-hidden h-full"
      >
        {/* Glow effect on hover */}
        <div className="absolute inset-0 bg-[#22C55E]/0 group-hover:bg-[#22C55E]/5 transition-colors duration-500 z-0 border border-transparent group-hover:border-[#22C55E]/20 rounded-2xl" />

        {/* Image container */}
        <div className="relative aspect-[4/5] w-full mb-8 z-10 overflow-hidden rounded-2xl bg-white/5">
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-1000 group-hover:scale-105 will-change-transform"
          />
          {product.is_organic && (
            <div className="absolute top-5 left-5 bg-[#22C55E] text-black text-[10px] font-black uppercase tracking-[0.2em] px-4 py-2 rounded-full">
              Pure Organic
            </div>
          )}
        </div>

        {/* Content */}
        <div className="z-10 flex flex-col flex-grow justify-between px-2 pb-2">
          <div>
            <h3 className="text-2xl font-bold tracking-tighter mb-2 uppercase leading-none">{product.name}</h3>
            <p className="text-xs text-gray-500 tracking-[0.2em] uppercase font-medium">{product.category}</p>
          </div>
          
          <div className="flex items-end justify-between mt-6">
            <div>
              <p className="text-sm text-gray-500 mb-1 tracking-wider uppercase">Price</p>
              <p className="text-2xl font-light">
                ₹{product.price_per_kg} <span className="text-sm text-gray-500">/ kg</span>
              </p>
            </div>
            <button
              onClick={handleAdd}
              className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:bg-[#22C55E] hover:text-white transition-colors duration-300 shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_20px_rgba(34,197,94,0.3)]"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
