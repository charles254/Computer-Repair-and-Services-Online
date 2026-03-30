'use client';

import { useState, useEffect } from 'react';
import { ShieldCheck, Lock, ArrowRight, AlertCircle, Laptop } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { authenticateStaff, checkStaffAuth } from '@/app/actions/auth';

export default function StaffGuard({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passphrase, setPassphrase] = useState("");
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Check server-side session
  useEffect(() => {
    async function verify() {
      const isAuth = await checkStaffAuth();
      setIsAuthenticated(isAuth);
      setIsLoading(false);
    }
    verify();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await authenticateStaff(passphrase);
    
    if (result.success) {
      setIsAuthenticated(true);
      setError(false);
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  if (isLoading) return null;

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-secondary flex items-center justify-center p-6 relative overflow-hidden">
        {/* Aesthetic Background Elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/10 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full bg-white/5 backdrop-blur-2xl border border-white/10 p-10 md:p-14 rounded-[4rem] shadow-2xl relative z-10"
        >
          <div className="w-20 h-20 rounded-[2rem] bg-primary flex items-center justify-center mx-auto mb-10 shadow-xl shadow-primary/20">
             <Lock className="text-white w-8 h-8" />
          </div>

          <div className="text-center mb-10">
             <h2 className="text-3xl font-black text-white tracking-tighter mb-2">Staff Only Hub</h2>
             <p className="text-gray-400 font-bold text-[10px] uppercase tracking-[0.3em]">Access Restricted to Certified Techs</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
             <div className="space-y-3">
                <label className="text-[10px] font-black uppercase text-primary tracking-widest pl-2">System Passphrase</label>
                <input 
                  type="password" 
                  value={passphrase}
                  onChange={(e) => setPassphrase(e.target.value)}
                  placeholder="••••••••••••"
                  className={`w-full bg-white/5 border ${error ? 'border-rose-500' : 'border-white/10'} rounded-3xl p-5 text-white text-center text-xl font-black tracking-[0.5em] focus:outline-primary transition-all placeholder:text-white/10`}
                />
                <AnimatePresence>
                  {error && (
                    <motion.p 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-rose-400 text-xs font-bold text-center flex items-center justify-center gap-2"
                    >
                       <AlertCircle className="w-4 h-4" /> Credentials Rejected
                    </motion.p>
                  )}
                </AnimatePresence>
             </div>

             <button className="w-full py-5 bg-primary text-white font-black text-lg rounded-3xl shadow-2xl shadow-primary/30 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3">
                Authenticate Session <ArrowRight className="w-5 h-5" />
             </button>
          </form>

          <div className="mt-12 text-center text-gray-500 flex items-center justify-center gap-4 border-t border-white/5 pt-8">
             <ShieldCheck className="w-5 h-5 text-primary" />
             <span className="text-[10px] font-bold uppercase tracking-widest leading-relaxed">
               Neural Encryption Active <br /> TechPoint Cloud Services 2026
             </span>
          </div>
        </motion.div>
      </div>
    );
  }

  return <>{children}</>;
}
