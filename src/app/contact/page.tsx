'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send, Globe, MessageSquare, ShieldCheck } from 'lucide-react';
import locations from "@/data/locations.json";

const groupedByCounty = (locations || []).reduce((acc: any, loc) => {
  if (!acc[loc.county]) acc[loc.county] = [];
  acc[loc.county].push(loc);
  return acc;
}, {});
const allCounties = Object.keys(groupedByCounty).sort();

export default function ContactPage() {
  const [selectedCounty, setSelectedCounty] = useState("Nairobi");

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Header */}
      <section className="bg-secondary pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/20 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-6xl font-black text-white leading-tight tracking-tighter mb-6">
              Connect with <br />
              <span className="text-primary italic">Local Expertise.</span>
            </h1>
            <p className="text-gray-400 text-xl font-medium leading-relaxed">
              With 660+ locations across every county in Kenya, professional tech support is never more than 15 minutes away.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 px-6 -mt-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Contact Form & Info */}
            <div className="lg:col-span-4 space-y-12">
               <div className="space-y-8">
                  <div className="flex gap-6 items-start">
                     <div className="w-14 h-14 shrink-0 rounded-[1.5rem] bg-primary/10 border border-primary/20 flex items-center justify-center">
                        <Phone className="text-primary w-6 h-6" />
                     </div>
                     <div>
                        <h4 className="font-bold text-secondary text-lg mb-1">Call Our Hotline</h4>
                        <p className="text-gray-500 font-medium">+254 700 000 000</p>
                        <p className="text-[10px] font-bold text-primary uppercase tracking-widest mt-1">24/7 Priority Support</p>
                     </div>
                  </div>

                  <div className="flex gap-6 items-start">
                     <div className="w-14 h-14 shrink-0 rounded-[1.5rem] bg-primary/10 border border-primary/20 flex items-center justify-center">
                        <Mail className="text-primary w-6 h-6" />
                     </div>
                     <div>
                        <h4 className="font-bold text-secondary text-lg mb-1">Email Support</h4>
                        <p className="text-gray-500 font-medium">help@techpoint.co.ke</p>
                        <p className="text-gray-500 font-medium">biz@techpoint.co.ke</p>
                     </div>
                  </div>

                  <div className="flex gap-6 items-start">
                     <div className="w-14 h-14 shrink-0 rounded-[1.5rem] bg-primary/10 border border-primary/20 flex items-center justify-center">
                        <MessageSquare className="text-primary w-6 h-6" />
                     </div>
                     <div>
                        <h4 className="font-bold text-secondary text-lg mb-1">Live WhatsApp</h4>
                        <p className="text-gray-500 font-medium">Start a chat for instant diagnostics.</p>
                     </div>
                  </div>
               </div>

               <div className="p-10 bg-gray-50 rounded-[3rem] border border-gray-100 shadow-xl">
                  <h3 className="text-2xl font-black text-secondary mb-6">Send a Message</h3>
                  <form action="mailto:help@techpoint.co.ke" method="POST" encType="text/plain" className="space-y-6">
                     <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Full Name</label>
                        <input name="name" type="text" required className="w-full bg-white border border-gray-100 rounded-2xl p-4 text-sm focus:outline-primary font-bold shadow-sm" placeholder="Your name" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Email Address</label>
                        <input name="email" type="email" required className="w-full bg-white border border-gray-100 rounded-2xl p-4 text-sm focus:outline-primary font-bold shadow-sm" placeholder="you@example.com" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Phone Number</label>
                        <input name="phone" type="tel" className="w-full bg-white border border-gray-100 rounded-2xl p-4 text-sm focus:outline-primary font-bold shadow-sm" placeholder="0712 345 678" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Message</label>
                        <textarea name="message" rows={4} required className="w-full bg-white border border-gray-100 rounded-2xl p-4 text-sm focus:outline-primary font-bold shadow-sm" placeholder="How can we help?" />
                     </div>
                     <button type="submit" className="w-full py-5 bg-primary text-white font-black text-lg rounded-3xl shadow-xl shadow-primary/20 flex items-center justify-center gap-3 hover:scale-[1.02] transition-all">
                        Send Message <Send className="w-5 h-5" />
                     </button>
                  </form>
               </div>
            </div>

            {/* Interactive Location Hub (The "Live Map") */}
            <div className="lg:col-span-8">
               <div className="bg-white border border-gray-100 rounded-[4rem] shadow-2xl overflow-hidden flex flex-col h-[800px]">
                  
                  {/* Map Header / Selectors */}
                  <div className="p-8 bg-gray-50 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
                     <div>
                        <h3 className="text-2xl font-black text-secondary flex items-center gap-3">
                           <Globe className="text-primary w-8 h-8" />
                           Network Explorer
                        </h3>
                        <p className="text-gray-400 text-sm font-bold uppercase tracking-widest">Find your nearest certified hub</p>
                     </div>
                     
                     <div className="flex gap-2 bg-white p-2 rounded-2xl border border-gray-100 shadow-inner">
                        <select 
                          value={selectedCounty}
                          onChange={(e) => setSelectedCounty(e.target.value)}
                          className="px-6 py-3 font-black text-secondary text-sm focus:outline-none bg-transparent"
                        >
                           {allCounties.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                        <div className="px-5 py-3 bg-primary text-white text-xs font-black rounded-xl flex items-center gap-2">
                           <MapPin className="w-4 h-4" /> {groupedByCounty[selectedCounty]?.length} TOWNS
                        </div>
                     </div>
                  </div>

                  {/* Simulated Map Visualizer */}
                  <div className="flex-1 bg-secondary relative overflow-hidden group">
                     {/* Abstract Map Background */}
                     <div className="absolute inset-0 opacity-20 pointer-events-none p-10 flex flex-wrap gap-10 justify-around content-around">
                        {Array.from({length: 40}).map((_, i) => (
                           <div key={i} className="w-1 h-1 bg-white rounded-full animate-pulse" style={{ animationDelay: `${i * 100}ms` }} />
                        ))}
                     </div>
                     
                     <div className="absolute inset-0 flex items-center justify-center p-12">
                        <div className="relative w-full h-full border border-white/5 rounded-[3rem] flex items-center justify-center bg-white/5 backdrop-blur-md">
                           <div className="text-center space-y-4">
                              <MapPin className="w-20 h-20 text-primary mx-auto animate-bounce" />
                              <h4 className="text-4xl font-black text-white">{selectedCounty} Area</h4>
                              <p className="text-gray-400 font-medium">Service points active across all sub-counties</p>
                           </div>

                           {/* Dynamic Location Pins (Simulated) */}
                           {groupedByCounty[selectedCounty]?.slice(0, 8).map((loc: any, i: number) => (
                              <motion.div 
                                 key={loc.slug}
                                 initial={{ scale: 0, opacity: 0 }}
                                 animate={{ scale: 1, opacity: 1 }}
                                 transition={{ delay: i * 0.1 }}
                                 className="absolute hidden md:flex items-center gap-2 bg-white/10 backdrop-blur-xl border border-white/20 px-4 py-2 rounded-full text-[10px] font-black text-white shadow-2xl"
                                 style={{ 
                                    top: `${20 + (i * 10)}%`, 
                                    left: i % 2 === 0 ? `${10 + (i * 5)}%` : `${60 + (i * 2)}%` 
                                 }}
                              >
                                 <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                 {loc.town} HUB
                              </motion.div>
                           ))}
                        </div>
                     </div>

                     {/* Overlay Disclaimer */}
                     <div className="absolute bottom-8 left-8 right-8 p-6 bg-secondary/80 backdrop-blur-md border border-white/10 rounded-3xl flex items-center justify-between">
                        <div className="flex items-center gap-4">
                           <ShieldCheck className="text-primary w-6 h-6" />
                           <p className="text-white text-xs font-bold leading-relaxed">
                              TechPoint uses a neural network of local hubs. <br />
                              Select your county to view the active maintenance grid.
                           </p>
                        </div>
                        <button className="bg-primary hover:bg-primary-hover text-white text-[10px] font-black uppercase tracking-widest px-8 py-3 rounded-xl transition-all">
                           Go To Local Page
                        </button>
                     </div>
                  </div>

                  {/* Location Scroll List */}
                  <div className="p-8 h-64 overflow-y-auto bg-gray-50 border-t border-gray-100">
                     <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        {groupedByCounty[selectedCounty]?.map((loc: any) => (
                           <div key={loc.slug} className="p-4 bg-white border border-gray-200 rounded-2xl flex items-center gap-3 group hover:border-primary transition-all shadow-sm" style={{ contentVisibility: 'auto', containIntrinsicSize: '0 56px' }}>
                              <MapPin className="w-4 h-4 text-gray-300 group-hover:text-primary transition-colors" />
                              <span className="font-bold text-secondary text-xs truncate">{loc.town}</span>
                           </div>
                        ))}
                     </div>
                  </div>
               </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
