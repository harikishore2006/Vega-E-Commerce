"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Tag, ArrowRight } from "lucide-react";

export default function DealsPage() {
  const deals = [
    { id: 1, title: "Weekend Organic Bash", discount: "20% OFF", description: "Get discounts on all leafy vegetables this weekend.", color: "bg-emerald-500" },
    { id: 2, title: "Fruit Combo Pack", discount: "₹100 OFF", description: "Save more when you buy fruit baskets above 5kg.", color: "bg-orange-500" },
    { id: 3, title: "First Order Special", discount: "FREE DELIVERY", description: "Enjoy free shipping on your very first order with AURA.", color: "bg-blue-500" },
  ];

  return (
    <main className="min-h-screen pt-32 pb-24 px-6 sm:px-12 max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mb-16 text-center"
      >
        <span className="text-[#22C55E] uppercase tracking-[0.3em] text-sm font-semibold mb-4 block">Limited Time Offers</span>
        <h1 className="text-6xl md:text-8xl font-bold uppercase tracking-tighter mb-6">Daily <span className="text-gray-500 font-light italic">Deals</span></h1>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {deals.map((deal, i) => (
          <motion.div 
            key={deal.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group relative h-[520px] rounded-[3rem] glass-card flex flex-col p-12 justify-between items-start border-white/5"
          >
            <div className={`absolute top-0 right-0 w-32 h-32 ${deal.color} blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity`} />
            
            <div className="z-10">
              <div className="bg-white/5 p-4 rounded-2xl w-fit mb-8">
                <Tag className="w-8 h-8 text-[#22C55E]" />
              </div>
              <h2 className="text-4xl font-bold uppercase tracking-tighter mb-2">{deal.title}</h2>
              <p className="text-gray-400 font-light leading-relaxed">{deal.description}</p>
            </div>

            <div className="z-10 w-full">
              <div className="text-5xl font-black tracking-tighter text-white mb-8">{deal.discount}</div>
              <Link href="/products" className="group flex items-center justify-center w-full bg-white text-black py-5 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-[#22C55E] hover:text-white transition-all duration-500">
                Claim Now <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </main>
  );
}
