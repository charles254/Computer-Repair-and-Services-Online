'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Laptop, Monitor, Smartphone, Cpu, ShieldCheck, ChevronRight, Zap, ArrowRight, Settings, Database, HardDrive, Shield } from 'lucide-react';
import Link from 'next/link';

const SERVICE_CATEGORIES = [
  {
    title: "Laptop & Desktop",
    icon: Laptop,
    services: [
      { name: "Laptop & Computer Repair", slug: "laptop-repair", desc: "General hardware & software fix" },
      { name: "Screen Replacement", slug: "screen-replacement", desc: "For all major brands" },
      { name: "Battery Replacement", slug: "battery-replacement", desc: "Original OEM batteries" },
      { name: "Keyboard Repair", slug: "keyboard-repair", desc: "Sticky or broken keys" }
    ]
  },
  {
    title: "MacBook Specialized",
    icon: Smartphone,
    services: [
      { name: "MacBook Pro Repair", slug: "macbook-pro", desc: "All models (Intel/M1/M2/M3)" },
      { name: "MacBook Air Repair", slug: "macbook-air", desc: "Thin & light specialists" },
      { name: "Logic Board Repair", slug: "logic-board", desc: "Component level fixing" },
      { name: "Liquid Damage Recovery", slug: "liquid-damage", desc: "Emergency cleaning" }
    ]
  },
  {
    title: "Hardware Upgrades",
    icon: Cpu,
    services: [
      { name: "SSD Installation", slug: "ssd-upgrade", desc: "5x faster performance" },
      { name: "RAM Upgrade", slug: "ram-upgrade", desc: "Better multitasking" },
      { name: "GPU/Cooling Fix", slug: "gpu-repair", desc: "For gaming & design PCs" },
      { name: "Custom Desktop Build", slug: "custom-pc", desc: "High-end workstations" }
    ]
  },
  {
    title: "Software & Data",
    icon: ShieldCheck,
    services: [
      { name: "Data Recovery", slug: "data-recovery", desc: "From crashed drives" },
      { name: "OS Installation", slug: "os-install", desc: "Windows & macOS installs" },
      { name: "Virus & Malware removal", slug: "virus-removal", desc: "Secure cleanup" },
      { name: "System Optimization", slug: "system-optimization", desc: "Speed up slow PCs" }
    ]
  }
];

export default function MegaMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className="relative h-full flex items-center"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button className={`flex items-center gap-1 hover:text-primary transition-colors py-8 ${isOpen ? 'text-primary' : 'text-secondary/70'}`}>
        Services
        <motion.span animate={{ rotate: isOpen ? 180 : 0 }}>
            <ChevronRight className="w-4 h-4 rotate-90" />
        </motion.span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="absolute top-full -left-64 w-[900px] bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden z-50 p-8"
          >
            <div className="grid grid-cols-4 gap-8">
              {SERVICE_CATEGORIES.map((cat, idx) => (
                <div key={idx} className="space-y-6">
                  <div className="flex items-center gap-3 text-secondary">
                    <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center">
                        <cat.icon className="w-5 h-5 text-primary" />
                    </div>
                    <h4 className="font-bold text-lg leading-none">{cat.title}</h4>
                  </div>
                  
                  <div className="space-y-4">
                    {cat.services.map((service, sIdx) => (
                      <Link 
                        key={sIdx} 
                        href={`/repairs/${service.slug}`}
                        className="group flex flex-col hover:bg-gray-50 p-3 -m-3 rounded-2xl transition-all"
                      >
                        <span className="font-bold text-secondary group-hover:text-primary text-sm flex items-center gap-2">
                            {service.name}
                            <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                        </span>
                        <span className="text-[10px] text-gray-400 font-medium">{service.desc}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 p-6 bg-secondary rounded-[2rem] flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                        <Zap className="text-primary w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-white font-bold">Need a custom quote?</p>
                        <p className="text-white/50 text-xs">Our experts are available 24/7 for consultation.</p>
                    </div>
                </div>
                <Link href="/quote">
                  <button className="bg-primary text-white font-bold px-8 py-3 rounded-xl hover:bg-primary-hover transition-all">
                      Get Free Diagnostic
                  </button>
                </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
