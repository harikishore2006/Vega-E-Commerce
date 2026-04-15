"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, LogIn, Mail, Lock, ArrowRight, LogOut, Loader2, CheckCircle2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function AccountPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [fullname, setFullname] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [initialLoading, setInitialLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  useEffect(() => {
    let mounted = true;

    async function initializeSession() {
        try {
            const { data: { session } } = await supabase.auth.getSession();
            if (mounted) {
                setUser(session?.user ?? null);
                setInitialLoading(false);
            }
        } catch (err) {
            console.error(err);
            if (mounted) setInitialLoading(false);
        }
    }

    initializeSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) {
          setUser(session?.user ?? null);
          setInitialLoading(false);
      }
    });

    return () => {
        mounted = false;
        subscription.unsubscribe();
    };
  }, []);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({ 
          email, 
          password,
          options: {
            data: {
              full_name: fullname,
              mobile_number: mobile
            }
          }
        });
        if (error) throw error;
        setSuccess(true);
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        // Do not redirect to home, let the user see their account profile.
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.refresh();
  };

  if (initialLoading) {
    return (
      <main className="min-h-screen pt-40 pb-24 px-6 flex items-center justify-center">
        <div className="flex flex-col items-center gap-6">
          <Loader2 className="w-12 h-12 text-[#22C55E] animate-spin" />
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-500">Authenticating Session...</p>
        </div>
      </main>
    );
  }

  if (user) {
    return (
      <main className="min-h-screen pt-40 pb-24 px-6 sm:px-12 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div 
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass-card p-12 rounded-[4rem] border-white/5 relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#22C55E] blur-[120px] opacity-10" />
                
                <div className="flex items-center gap-8 mb-12">
                    <div className="w-24 h-24 bg-[#1A1A1A] border border-[#22C55E]/20 rounded-[2rem] flex items-center justify-center">
                        <User className="w-12 h-12 text-[#22C55E]" />
                    </div>
                    <div>
                        <h1 className="text-4xl font-bold uppercase tracking-tighter mb-1">{user.user_metadata?.full_name || "Elite Member"}</h1>
                        <p className="text-gray-500 font-bold tracking-widest uppercase text-[10px]">{user.email}</p>
                    </div>
                </div>

                <div className="space-y-8">
                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <p className="text-[10px] uppercase tracking-widest text-gray-600 font-bold mb-2">Member Since</p>
                            <p className="text-sm font-bold uppercase tracking-tighter">{new Date(user.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                        </div>
                        <div>
                            <p className="text-[10px] uppercase tracking-widest text-gray-600 font-bold mb-2">Contact</p>
                            <p className="text-sm font-bold uppercase tracking-tighter">{user.user_metadata?.mobile_number || "Verified"}</p>
                        </div>
                    </div>

                    <div className="pt-8 border-t border-white/5">
                        <p className="text-[10px] uppercase tracking-widest text-gray-600 font-bold mb-4">Security Credentials</p>
                        <div className="flex items-center justify-between p-6 bg-[#0D0D0D] rounded-3xl border border-white/5">
                            <span className="text-[10px] font-mono text-gray-500">ID: {user.id.slice(0, 18)}...</span>
                            <span className="text-[8px] bg-white/5 px-2 py-1 rounded text-gray-400">ENCRYPTED</span>
                        </div>
                    </div>

                    <button 
                        onClick={handleLogout}
                        type="button"
                        className="w-full mt-10 bg-red-500/10 hover:bg-red-500 transition-all text-red-500 hover:text-white py-5 rounded-full font-bold uppercase tracking-widest text-[10px]"
                    >
                        Sign Out / Termination
                    </button>
                </div>
            </motion.div>

            <motion.div 
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="space-y-8"
            >
                <div className="glass-card p-12 rounded-[3.5rem] bg-gradient-to-br from-[#1A1A1A] to-black border-white/5 shadow-2xl">
                    <h2 className="text-2xl font-bold uppercase tracking-tighter mb-8 italic">Harvest Points</h2>
                    <div className="text-7xl font-black tracking-tighter text-white mb-4">1,240 <span className="text-lg font-light text-[#22C55E] italic">vP</span></div>
                    <p className="text-gray-500 text-xs uppercase tracking-widest font-bold">VEGA Premium Credits Available</p>
                </div>

                <div className="grid grid-cols-2 gap-8">
                    <button type="button" onClick={() => router.push('/orders')} className="glass-card p-10 rounded-[3rem] hover:bg-white/5 transition-colors text-center border-white/5 group">
                        <CheckCircle2 className="w-8 h-8 mx-auto mb-4 text-[#22C55E] group-hover:scale-110 transition-transform" />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Orders</span>
                    </button>
                    <button type="button" className="glass-card p-10 rounded-[3rem] hover:bg-white/5 transition-colors text-center border-white/5 group opacity-50 cursor-not-allowed">
                        <User className="w-8 h-8 mx-auto mb-4 text-gray-500" />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Addresses</span>
                    </button>
                </div>
            </motion.div>
        </div>
      </main>
    );
  }

  return (
    <main 
      className="min-h-screen pt-40 pb-24 px-6 flex items-center justify-center bg-cover bg-fixed relative"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2574&auto=format&fit=crop')" }}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm z-0" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 glass-card p-10 md:p-16 rounded-[4rem] w-full max-w-xl border-white/5 shadow-2xl"
      >
        <div className="mb-12 text-center">
            <div className="bg-[#22C55E]/10 w-16 h-16 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <LogIn className="w-8 h-8 text-[#22C55E]" />
            </div>
            <h1 className="text-5xl font-bold uppercase tracking-tighter mb-4">
                {mode === "login" ? "Access VEGA" : "Join VEGA"}
            </h1>
            <p className="text-gray-400 font-light tracking-wide">Enter the realm of premium harvest</p>
        </div>

        {success ? (
          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             className="text-center py-10"
          >
             <CheckCircle2 className="w-20 h-20 text-[#22C55E] mx-auto mb-6" />
             <h2 className="text-2xl font-bold uppercase tracking-widest mb-4">Check Your Inbox</h2>
             <p className="text-gray-400 mb-8">We've sent a verification link to your email to activate your account.</p>
             <button 
                type="button"
                onClick={() => setSuccess(false)}
                className="text-xs uppercase tracking-[0.3em] font-bold text-[#22C55E] hover:underline"
             >
                Return to Login
             </button>
          </motion.div>
        ) : (
          <form onSubmit={handleAuth} className="space-y-6">
            {mode === "signup" && (
                <>
                <div className="relative group">
                    <User className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600 group-focus-within:text-[#22C55E] transition-colors" />
                    <input 
                        type="text" 
                        required
                        placeholder="FULL LEGAL NAME" 
                        value={fullname}
                        onChange={(e) => setFullname(e.target.value)}
                        className="w-full bg-[#1A1A1A] border border-white/5 rounded-3xl px-16 py-6 focus:border-[#22C55E] focus:outline-none transition-all placeholder:text-gray-700 font-bold tracking-widest text-[10px]"
                    />
                </div>
                <div className="relative group">
                    <div className="absolute left-6 top-1/2 -translate-y-1/2 text-[10px] font-bold text-gray-600 group-focus-within:text-[#22C55E] transition-colors">+91</div>
                    <input 
                        type="tel" 
                        required
                        placeholder="MOBILE CONTACT" 
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        className="w-full bg-[#1A1A1A] border border-white/5 rounded-3xl px-16 py-6 focus:border-[#22C55E] focus:outline-none transition-all placeholder:text-gray-700 font-bold tracking-widest text-[10px]"
                    />
                </div>
                </>
            )}

            <div className="relative group">
              <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600 group-focus-within:text-[#22C55E] transition-colors" />
              <input 
                type="email" 
                required
                placeholder="EMAIL ADDRESS" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#1A1A1A] border border-white/5 rounded-3xl px-16 py-6 focus:border-[#22C55E] focus:outline-none transition-all placeholder:text-gray-700 font-bold tracking-widest text-[10px]"
              />
            </div>

            <div className="relative group">
              <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600 group-focus-within:text-[#22C55E] transition-colors" />
              <input 
                type="password" 
                required
                placeholder="SECRET KEYWORD" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#1A1A1A] border border-white/5 rounded-3xl px-16 py-6 focus:border-[#22C55E] focus:outline-none transition-all placeholder:text-gray-700 font-bold tracking-widest text-[10px]"
              />
            </div>

            <AnimatePresence>
                {error && (
                    <motion.p 
                        key="error-msg"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="text-red-500 text-[10px] font-bold uppercase tracking-widest text-center"
                    >
                        {error}
                    </motion.p>
                )}
            </AnimatePresence>

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-white text-black py-7 rounded-full font-bold uppercase tracking-[0.3em] text-[10px] hover:bg-[#22C55E] hover:text-white transition-all duration-500 shadow-xl flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                    {mode === "login" ? "Unlock Access" : "Establish Identity"}
                    <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="pt-8 text-center">
              <button 
                type="button"
                onClick={() => setMode(mode === "login" ? "signup" : "login")}
                className="text-gray-500 hover:text-white text-[10px] font-bold uppercase tracking-[0.3em] transition-colors"
              >
                {mode === "login" ? "Protocol: New Identity" : "Protocol: Existing Agent"}
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </main>
  );
}
