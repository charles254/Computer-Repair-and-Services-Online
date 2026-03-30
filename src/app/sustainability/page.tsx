'use client';

import { motion } from 'framer-motion';
import { Leaf, Recycle, ShieldCheck, Zap, Globe, Gauge, Cpu, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const IMPACT_STATS = [
  { label: "Devices Rescued", value: "25,000+", icon: Cpu, color: "text-green-500" },
  { label: "E-Waste Prevented", value: "125 Tons", icon: Recycle, color: "text-primary" },
  { label: "Value Preserved", value: "KSh 450M+", icon: Zap, color: "text-yellow-500" },
  { label: "Years Extended", value: "100k+ Yrs", icon: Gauge, color: "text-blue-500" }
];

const SUSTAINABILITY_PILLARS = [
  {
    title: "Circular Lifecycle",
    desc: "We believe a cracked screen shouldn't mean a dead device. By prioritizing component-level repairs, we keep hardware in use for 3-5 years longer than the industry average.",
    icon: Globe
  },
  {
    title: "Certified Recycling",
    desc: "When a device truly reaches its end, we don't let it hit the landfill. We partner with specialized e-waste recyclers to ensure 98% of materials are recovered safely.",
    icon: Recycle
  },
  {
    title: "Eco-Friendly Logistics",
    desc: "With 660+ local hubs, we reduce the carbon footprint of transport. Most customers are within walking distance of a TechPoint point, eliminating long delivery routes.",
    icon: Leaf
  }
];

export default function SustainabilityPage() {
  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-32 px-6 bg-gradient-to-b from-green-50/50 to-white">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--focus-primary-5))] opacity-10 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-green-100/80 text-green-700 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-[0.2em] mb-8"
          >
             <Leaf className="w-4 h-4" /> Green Tech Initiative
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-7xl font-black text-secondary leading-[1.1] tracking-tighter mb-8"
          >
            Repairing the Future <br />
            <span className="text-primary italic">One Device at a Time.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed font-medium"
          >
            TechPoint is committed to building a circular economy in Kenya. We believe that professional repair is the most powerful tool we have against the growing e-waste crisis.
          </motion.p>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-20 px-6 bg-white -mt-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {IMPACT_STATS.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-[2.5rem] bg-gray-50/50 border border-gray-100 text-center group hover:bg-white hover:shadow-xl transition-all duration-500"
              >
                <div className={`w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}>
                   <stat.icon className={`w-7 h-7 ${stat.color}`} />
                </div>
                <h3 className="text-4xl font-black text-secondary mb-2 tracking-tighter">{stat.value}</h3>
                <p className="text-gray-400 font-bold text-[10px] uppercase tracking-widest">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Crisis Section */}
      <section className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
             <div className="aspect-square rounded-[4rem] overflow-hidden shadow-2xl relative grayscale hover:grayscale-0 transition-all duration-1000 group">
                <Image 
                  src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?q=80&w=2001&auto=format&fit=crop" 
                  alt="Environmental impact of electronic waste and TechPoint's recycling initiatives in Kenya" 
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-1000" 
                />
                <div className="absolute inset-0 bg-secondary/40 mix-blend-multiply" />
                <div className="absolute bottom-10 left-10 p-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl max-w-xs">
                   <p className="text-white font-bold leading-relaxed italic">
                      "Electronics are the fastest-growing waste stream in the world. TechPoint is here to slow the clock."
                   </p>
                </div>
             </div>
          </div>
          
          <div className="space-y-8">
            <h2 className="text-5xl font-black text-secondary leading-tight tracking-tighter">
              Why Your <span className="text-primary italic">Right to Repair</span> Matters.
            </h2>
            <p className="text-lg text-gray-500 leading-relaxed font-medium">
              Every year, millions of perfectly functional laptops and smartphones are discarded in Kenya because of minor faults. Manufacturers often build obstacles to repair, encouraging a "throw-away" culture that destroys our environment.
            </p>
            <div className="space-y-4">
               <div className="flex items-center gap-4 p-5 bg-gray-50 rounded-2xl border border-gray-100">
                  <ShieldCheck className="text-primary w-6 h-6" />
                  <span className="font-bold text-secondary">Promoting component-level engineering over full replacement.</span>
               </div>
               <div className="flex items-center gap-4 p-5 bg-gray-50 rounded-2xl border border-gray-100">
                  <ShieldCheck className="text-primary w-6 h-6" />
                  <span className="font-bold text-secondary">Open access to diagnostic tools for all our 1,200+ technicians.</span>
               </div>
               <div className="flex items-center gap-4 p-5 bg-gray-50 rounded-2xl border border-gray-100">
                  <ShieldCheck className="text-primary w-6 h-6" />
                  <span className="font-bold text-secondary">Fighting for consumer legislative rights across East Africa.</span>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability Pillars */}
      <section className="py-32 bg-secondary px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 blur-[150px] rounded-full" />
        <div className="max-w-7xl mx-auto relative z-10 text-center mb-20">
          <h2 className="text-5xl font-black text-white leading-tight tracking-tighter">Our Circular <span className="text-primary italic">Blueprint.</span></h2>
          <p className="text-gray-400 mt-6 max-w-xl mx-auto font-medium">Three core pillars that drive TechPoint's sustainable business model.</p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {SUSTAINABILITY_PILLARS.map((pillar, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-10 rounded-[3rem] bg-white/5 border border-white/10 backdrop-blur-sm"
            >
               <div className="w-16 h-16 rounded-[2rem] bg-primary/10 flex items-center justify-center mb-8">
                  <pillar.icon className="w-8 h-8 text-primary" />
               </div>
               <h4 className="text-2xl font-bold text-white mb-4">{pillar.title}</h4>
               <p className="text-gray-400 leading-relaxed text-sm font-medium">{pillar.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-32 px-6">
         <div className="max-w-5xl mx-auto bg-primary rounded-[4rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-primary/30">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/green-dust.png')] opacity-20" />
            <div className="relative z-10">
               <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter">Ready to reduce your <br />digital footprint?</h2>
               <p className="text-white/80 text-xl font-medium mb-12 max-w-2xl mx-auto">Join thousands of Kenyans choosing repair over replacement. Get a same-day diagnostic today.</p>
               <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  <Link href="/repairs/logic-board" className="px-10 py-5 bg-secondary text-white font-black rounded-3xl text-lg hover:scale-105 transition-all shadow-xl flex items-center justify-center gap-3">
                     Book Local Repair <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link href="/contact" className="px-10 py-5 bg-white text-primary font-black rounded-3xl text-lg hover:scale-105 transition-all shadow-xl">
                     Partner With Us
                  </Link>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}
