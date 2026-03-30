'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Truck, Search, MapPin, CheckCircle2, Clock, ShieldCheck, ArrowRight } from 'lucide-react';

const COURIERS = [
  { id: 'g4s', name: 'G4S Kenya', color: 'bg-[#FFDE00] text-black' },
  { id: 'wellsfargo', name: 'Wells Fargo', color: 'bg-[#005191] text-white' },
  { id: 'sendy', name: 'Sendy / Pick-up', color: 'bg-[#E55B00] text-white' }
];

export default function CourierTracker() {
  const [trackingId, setTrackingId] = useState('');
  const [selectedCourier, setSelectedCourier] = useState(COURIERS[0]);
  const [status, setStatus] = useState<null | 'searching' | 'found' | 'error'>(null);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingId.trim()) return;

    setStatus('searching');
    setTimeout(() => {
      if (trackingId.length < 5) {
        setStatus('error');
      } else {
        setStatus('found');
      }
    }, 2000);
  };

  return (
    <section className="py-24 px-6 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-xs font-bold uppercase tracking-[0.2em]">
               Remote Support
            </div>
            <h2 className="text-5xl font-black text-secondary leading-tight">Can't come to us? <span className="text-primary italic">We'll come to you.</span></h2>
            <p className="text-gray-500 text-lg leading-relaxed">
              Ship your device from anywhere in Kenya using our authorized courier partners. Use this tool to track your device's journey to our central repair hub.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
               <div className="flex gap-4 p-6 bg-white rounded-3xl border border-gray-100 shadow-sm">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                     <ShieldCheck className="text-primary w-6 h-6" />
                  </div>
                  <div>
                     <p className="font-bold text-secondary">Insured Transit</p>
                     <p className="text-xs text-gray-400 font-medium">Full cover for your device</p>
                  </div>
               </div>
               <div className="flex gap-4 p-6 bg-white rounded-3xl border border-gray-100 shadow-sm">
                  <div className="w-12 h-12 rounded-2xl bg-secondary/5 flex items-center justify-center shrink-0">
                     <MapPin className="text-secondary w-6 h-6" />
                  </div>
                  <div>
                     <p className="font-bold text-secondary">Nairobi HQ Hub</p>
                     <p className="text-xs text-gray-400 font-medium">Centralized expert care</p>
                  </div>
               </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full -z-10 animate-pulse" />
            <div className="bg-white p-8 md:p-12 rounded-[4rem] shadow-2xl border border-gray-100 relative">
              <div className="flex items-center gap-4 mb-10">
                 <div className="w-16 h-16 rounded-[2rem] bg-secondary flex items-center justify-center shadow-xl shadow-secondary/20">
                    <Truck className="text-white w-8 h-8" />
                 </div>
                 <div>
                    <h3 className="text-2xl font-black text-secondary tracking-tight">Track Your Courier</h3>
                    <p className="text-gray-400 text-sm font-bold uppercase tracking-widest leading-none">External Logistics Tracking</p>
                 </div>
              </div>

              <form onSubmit={handleTrack} className="space-y-6">
                <div className="flex gap-2">
                   {COURIERS.map(c => (
                     <button
                        key={c.id}
                        type="button"
                        onClick={() => setSelectedCourier(c)}
                        className={`flex-1 py-3 px-2 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                          selectedCourier.id === c.id ? c.color + ' shadow-lg scale-105' : 'bg-gray-50 text-gray-400'
                        }`}
                     >
                        {c.name}
                     </button>
                   ))}
                </div>

                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Enter Tracking / Waybill Number" 
                    className="w-full h-20 bg-gray-50 border border-gray-100 rounded-[2rem] px-8 text-lg font-bold focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all placeholder:text-gray-300"
                    value={trackingId}
                    onChange={(e) => setTrackingId(e.target.value)}
                  />
                  <button 
                    disabled={status === 'searching'}
                    className="absolute right-4 top-4 bottom-4 px-8 bg-secondary text-white rounded-2xl font-bold hover:bg-black transition-all flex items-center gap-2 group disabled:opacity-50"
                  >
                    {status === 'searching' ? 'Tracking...' : 'Track'}
                    <Search className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  </button>
                </div>
              </form>

              <div className="mt-12">
                <AnimatePresence mode="wait">
                  {status === 'searching' && (
                    <motion.div 
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      className="flex flex-col items-center gap-4 py-8"
                    >
                       <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                       <p className="text-secondary font-bold animate-pulse">Connecting to {selectedCourier.name} systems...</p>
                    </motion.div>
                  )}

                  {status === 'error' && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                      className="bg-red-50 p-8 rounded-[2rem] border border-red-100 text-center"
                    >
                       <p className="text-red-600 font-bold mb-1">Invalid Tracking Number</p>
                       <p className="text-red-400 text-sm">Please check your waybill receipt and try again.</p>
                    </motion.div>
                  )}

                  {status === 'found' && (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                      className="space-y-8"
                    >
                       <div className="flex items-center justify-between p-6 bg-primary/5 rounded-[2rem] border border-primary/10">
                          <div>
                             <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Current Status</p>
                             <p className="text-primary font-black text-xl italic uppercase">In Transit to Hub</p>
                          </div>
                          <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center">
                             <Clock className="text-white w-6 h-6" />
                          </div>
                       </div>

                       <div className="space-y-6 relative ml-4">
                          <div className="absolute left-0 top-0 bottom-0 w-px bg-gray-100" />
                          
                          <div className="relative pl-10">
                            <div className="absolute left-[-5px] top-1 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-primary/20" />
                            <p className="font-bold text-secondary">Dispatch from {selectedCourier.name} Branch</p>
                            <p className="text-xs text-gray-400">Today, 09:12 AM • Mombasa Rd</p>
                          </div>

                          <div className="relative pl-10 opacity-40">
                            <div className="absolute left-[-5px] top-1 w-2.5 h-2.5 rounded-full bg-gray-300" />
                            <p className="font-bold">Arrival at TechPoint HQ</p>
                            <p className="text-xs">Estimated: Today, 04:30 PM</p>
                          </div>
                       </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {!status && (
                <div className="mt-12 flex items-center gap-4 text-xs font-bold text-gray-400 uppercase tracking-widest justify-center">
                   <span>Authorized Partners:</span>
                   <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-green-500" /> G4S</span>
                   <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-green-500" /> Wells Fargo</span>
                   <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-green-500" /> Courier Kenya</span>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
