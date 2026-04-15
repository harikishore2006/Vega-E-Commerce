"use client";

import { motion } from "framer-motion";
import { Leaf, ShieldCheck, Globe, Star } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-32 pb-24 px-6 sm:px-12 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <span className="text-[#22C55E] uppercase tracking-[0.4em] font-bold text-sm">The VEGA Standard</span>
          <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter leading-none">
            Elite <br /> Harvest <br /> <span className="text-gray-500 italic font-light">Purveyors</span>
          </h1>
          <p className="text-gray-400 font-light leading-relaxed max-w-xl text-lg">
            VEGA was founded on a simple principle: fresh produce should be a luxury experience. We bypass traditional supply chains to source extraordinary, hand-picked ingredients directly from independent, organic farms across India. 
          </p>
          <div className="grid grid-cols-2 gap-6 pt-8">
            <div className="glass-card p-6 rounded-3xl border-white/5 shadow-xl">
               <ShieldCheck className="w-8 h-8 text-[#22C55E] mb-4" />
               <h3 className="font-bold uppercase tracking-widest text-xs mb-2">Quality Guarantee</h3>
               <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">100% Inspected</p>
            </div>
            <div className="glass-card p-6 rounded-3xl border-white/5 shadow-xl">
               <Globe className="w-8 h-8 text-[#22C55E] mb-4" />
               <h3 className="font-bold uppercase tracking-widest text-xs mb-2">Local Sourcing</h3>
               <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Zero Import Lag</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative h-[600px] rounded-[4rem] overflow-hidden glass-card shadow-2xl"
        >
          <Image 
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2574&auto=format&fit=crop" 
            alt="Farm to table" 
            fill 
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
          <div className="absolute bottom-12 left-12 right-12 glass-card p-8 rounded-3xl border-white/10 backdrop-blur-xl">
             <Star className="w-6 h-6 text-[#22C55E] mb-4" />
             <p className="text-sm font-light italic leading-relaxed text-gray-300">
               "VEGA completely changed how I experience fresh cooking. The quality is unmatched and the delivery is flawlessly fast."
             </p>
             <p className="text-[10px] uppercase tracking-widest font-bold text-gray-500 mt-4">— Executive Chef, Mumbai</p>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
