'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Laptop, Smartphone, Cpu, ShieldCheck, ArrowRight, MapPin, Search, Clock } from 'lucide-react';
import Link from 'next/link';

const SERVICE_CATEGORIES = [
  {
    title: "Laptop & Desktop",
    icon: Laptop,
    services: [
      { name: "Laptop & Computer Repair", slug: "laptop-repair" },
      { name: "Screen Replacement", slug: "screen-replacement" },
      { name: "Battery Replacement", slug: "battery-replacement" },
      { name: "Keyboard Repair", slug: "keyboard-repair" }
    ]
  },
  {
    title: "MacBook Specialized",
    icon: Smartphone,
    services: [
      { name: "MacBook Pro Repair", slug: "macbook-pro" },
      { name: "MacBook Air Repair", slug: "macbook-air" },
      { name: "Logic Board Repair", slug: "logic-board" },
      { name: "Liquid Damage Recovery", slug: "liquid-damage" }
    ]
  },
  {
    title: "Hardware Upgrades",
    icon: Cpu,
    services: [
      { name: "SSD Installation", slug: "ssd-upgrade" },
      { name: "RAM Upgrade", slug: "ram-upgrade" },
      { name: "GPU/Cooling Fix", slug: "gpu-repair" },
      { name: "Custom Desktop Build", slug: "custom-pc" }
    ]
  },
  {
    title: "Software & Data",
    icon: ShieldCheck,
    services: [
      { name: "Data Recovery", slug: "data-recovery" },
      { name: "OS Installation", slug: "os-install" },
      { name: "Virus Removal", slug: "virus-removal" },
      { name: "System Optimization", slug: "system-optimization" }
    ]
  }
];

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedCat, setExpandedCat] = useState<string | null>(null);

  const toggleCat = (title: string) => {
    setExpandedCat(expandedCat === title ? null : title);
  };

  return (
    <div className="md:hidden">
      <button 
        onClick={() => setIsOpen(true)}
        className="p-2 text-secondary hover:text-primary transition-colors"
      >
        <Menu className="w-8 h-8" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-secondary/80 backdrop-blur-sm z-[100]"
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-[85%] max-w-[400px] bg-white z-[101] shadow-2xl flex flex-col"
            >
              <div className="p-6 flex items-center justify-between border-b border-gray-100">
                <span className="text-xl font-black text-secondary tracking-tighter">
                  TECH<span className="text-primary">POINT</span>
                </span>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-secondary hover:bg-gray-100"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-8">
                {/* Search Quick Link */}
                <div className="space-y-4">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Navigation</p>
                  <nav className="space-y-2">
                    <Link href="/" className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl font-bold text-secondary">
                        Home <ArrowRight className="w-4 h-4 text-primary" />
                    </Link>
                    <Link href="/locations" className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl font-bold text-secondary">
                        Locations <MapPin className="w-4 h-4 text-primary" />
                    </Link>
                    <Link href="/status" className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl font-bold text-secondary">
                        Status Checker <Clock className="w-4 h-4 text-primary" />
                    </Link>
                  </nav>
                </div>

                {/* Services Accordion */}
                <div className="space-y-4">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Our Services</p>
                  <div className="space-y-2">
                    {SERVICE_CATEGORIES.map((cat) => (
                      <div key={cat.title} className="border border-gray-100 rounded-2xl overflow-hidden">
                        <button 
                          onClick={() => toggleCat(cat.title)}
                          className={`w-full flex items-center justify-between p-4 transition-colors ${expandedCat === cat.title ? 'bg-primary/5 text-primary' : 'bg-white text-secondary'}`}
                        >
                          <div className="flex items-center gap-3">
                            <cat.icon className={`w-5 h-5 ${expandedCat === cat.title ? 'text-primary' : 'text-gray-400'}`} />
                            <span className="font-bold">{cat.title}</span>
                          </div>
                          <ChevronDown className={`w-4 h-4 transition-transform ${expandedCat === cat.title ? 'rotate-180' : ''}`} />
                        </button>
                        <AnimatePresence>
                          {expandedCat === cat.title && (
                            <motion.div
                              initial={{ height: 0 }}
                              animate={{ height: 'auto' }}
                              exit={{ height: 0 }}
                              className="overflow-hidden bg-gray-50/50"
                            >
                              <div className="p-4 pt-0 space-y-3">
                                {cat.services.map((s) => (
                                  <Link 
                                    key={s.slug} 
                                    href={`/repairs/${s.slug}`} 
                                    className="block py-2 text-sm text-gray-600 hover:text-primary transition-colors pl-8 border-l border-primary/20"
                                    onClick={() => setIsOpen(false)}
                                  >
                                    {s.name}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom CTA */}
              <div className="p-6 border-t border-gray-100 bg-gray-50/50">
                <Link href="/quote" onClick={() => setIsOpen(false)} className="w-full bg-primary text-white font-bold py-4 rounded-2xl shadow-xl shadow-primary/20 flex items-center justify-center gap-2">
                  Get Free Quote <Search className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
