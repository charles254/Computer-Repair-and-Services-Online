'use client';

import { motion } from 'framer-motion';
import { HelpCircle, Clock, ShieldCheck, Tag, Cpu, Laptop, Smartphone, Monitor, HardDrive, Zap, Info } from 'lucide-react';
import BookRepairForm from "@/components/forms/BookRepairForm";

const ESTIMATE_GUIDE = [
  { item: "Screen Replacement", price: "KSh 4,500 - 12,000", icon: Monitor },
  { item: "Battery Replacement", price: "KSh 3,500 - 8,500", icon: Zap },
  { item: "Logic Board Repair", price: "KSh 8,500 - 25,000", icon: Cpu },
  { item: "SSD Upgrade (512GB)", price: "KSh 5,000 - 9,500", icon: HardDrive },
];

export default function QuotePage() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header Section */}
      <section className="bg-secondary pt-32 pb-24 px-6 relative overflow-hidden text-center">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/20 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-2 rounded-full text-xs font-bold uppercase tracking-[0.2em] mb-6"
          >
             <Tag className="w-4 h-4" /> Instant Pricing Estimate
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-6 leading-tight">
            Get Your <br />
            <span className="text-primary italic">Expert Quote.</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl font-medium max-w-2xl mx-auto">
            Tell us about your device issue and get an immediate diagnostic quote. Our master technicians are ready to restore your hardware.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left: Estimate Guide & Info */}
            <div className="lg:col-span-5 space-y-8">
               <div className="bg-white p-10 rounded-[3.5rem] border border-gray-100 shadow-xl">
                  <h3 className="text-2xl font-black text-secondary mb-8 flex items-center gap-3">
                     <Clock className="text-primary w-8 h-8" />
                     Estimated Price Guide
                  </h3>
                  <div className="space-y-6">
                     {ESTIMATE_GUIDE.map((guide, i) => (
                        <div key={i} className="flex items-center justify-between group">
                           <div className="flex items-center gap-4">
                              <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                                 <guide.icon className="w-5 h-5 text-gray-400 group-hover:text-primary transition-colors" />
                              </div>
                              <span className="font-bold text-secondary">{guide.item}</span>
                           </div>
                           <span className="text-primary font-black text-sm">{guide.price}</span>
                        </div>
                     ))}
                  </div>
                  <div className="mt-10 p-6 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                     <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-relaxed">
                        *Prices are estimates for standard models and may vary based on specific device specifications and parts availability.
                     </p>
                  </div>
               </div>

               <div className="bg-secondary p-10 rounded-[3.5rem] shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-[60px]" />
                  <Info className="text-primary w-12 h-12 mb-6" />
                  <h4 className="text-2xl font-bold text-white mb-4 italic">The TechPoint Match</h4>
                  <p className="text-white/60 text-sm leading-relaxed font-medium">
                    Found a lower quote from another certified technician? We'll match any local price for Grade-A official part replacements.
                  </p>
                  <div className="mt-8 flex items-center gap-4">
                     <ShieldCheck className="text-primary w-6 h-6" />
                     <span className="text-white font-black text-[10px] uppercase tracking-[0.2em]">Authorized Hardware Hub</span>
                  </div>
               </div>
            </div>

            {/* Right: The Booking Form */}
            <div className="lg:col-span-7">
               <div className="bg-white p-2 rounded-[4.5rem] shadow-2xl overflow-hidden">
                  <div className="bg-gray-50 p-12 lg:p-16 rounded-[4rem]">
                     <div className="mb-10">
                        <h2 className="text-3xl font-black text-secondary mb-2">Request Quote</h2>
                        <p className="text-gray-400 font-bold text-[10px] uppercase tracking-[0.2em]">Restoring Your Tech is only 60 seconds away</p>
                     </div>
                     <BookRepairForm />
                  </div>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* Support FAQ for Quotes */}
      <section className="py-24 px-6">
         <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-black text-secondary tracking-tighter mb-12">Frequent Questions.</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
               <div className="space-y-2">
                  <h4 className="font-bold text-secondary text-lg flex items-center gap-2">
                    <HelpCircle className="text-primary w-5 h-5" /> 
                    Is the diagnostic free?
                  </h4>
                  <p className="text-gray-500 text-sm font-medium">Yes! If you proceed with the repair, the full diagnostic fee is waived. Otherwise, it's a small KSh 500 tech commitment.</p>
               </div>
               <div className="space-y-2">
                  <h4 className="font-bold text-secondary text-lg flex items-center gap-2">
                    <Clock className="text-primary w-5 h-5" /> 
                    How fast is the reply?
                  </h4>
                  <p className="text-gray-500 text-sm font-medium">Quotes submitted during business hours (8AM - 6PM) usually receive a technician callback within 15-30 minutes.</p>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}
