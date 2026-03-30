'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Laptop, Monitor, Zap } from 'lucide-react';

interface TickerLocation {
  town: string;
  county: string;
}

const REPAIR_TYPES = [
  { label: 'MacBook Pro Screen Repair', icon: Monitor },
  { label: 'HP Laptop Battery Replacement', icon: Zap },
  { label: 'Dell Keyboard Replacement', icon: Laptop },
  { label: 'System Optimization & Cleanup', icon: ShieldCheck },
  { label: 'SSD Upgrade & Data Migration', icon: Zap },
  { label: 'Laptop Liquid Damage Repair', icon: ShieldCheck },
  { label: 'Desktop PC Hardware Upgrade', icon: Monitor },
];

const NAMES = [
  'Kiprotich', 'Njeri', 'Omondi', 'Wanjiku', 'Muthoni', 'Kipchirchir', 'Achieng',
  'Mwangi', 'Otieno', 'Nyakundi', 'Chebet', 'Kamau', 'Kiplagat', 'Nyambura'
];

function generateRepairs(sampleLocations: TickerLocation[]) {
  return Array.from({ length: 15 }).map(() => {
    const location = sampleLocations[Math.floor(Math.random() * sampleLocations.length)];
    const name = NAMES[Math.floor(Math.random() * NAMES.length)];
    const repairType = REPAIR_TYPES[Math.floor(Math.random() * REPAIR_TYPES.length)];
    return {
      name,
      town: location.town,
      county: location.county,
      service: repairType.label,
      Icon: repairType.icon,
      time: Math.floor(Math.random() * 55) + 5
    };
  });
}

export default function RecentRepairsTicker({ sampleLocations }: { sampleLocations: TickerLocation[] }) {
  const [currentRepair, setCurrentRepair] = useState(0);
  const [mockRepairs] = useState(() => generateRepairs(sampleLocations));
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);

    const timer = setInterval(() => {
      setCurrentRepair((curr) => (curr + 1) % 15);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  if (!isMounted || mockRepairs.length === 0) {
    return (
      <div className="bg-secondary/95 backdrop-blur-md border-b border-white/5 py-3 px-6 overflow-hidden h-[57px]">
        {/* Placeholder for stable height during hydration */}
      </div>
    );
  }

  const repair = mockRepairs[currentRepair];

  return (
    <div className="bg-secondary/95 backdrop-blur-md border-b border-white/5 py-3 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="hidden lg:flex items-center gap-2 text-primary font-black tracking-widest text-[10px] uppercase">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          Live Repair Feed
        </div>

        <div className="flex-1 flex justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentRepair}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="flex items-center gap-3 text-white/90 text-sm font-medium"
            >
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20">
                <repair.Icon className="w-4 h-4 text-primary" />
              </div>
              <p>
                <span className="text-white font-bold">{repair.name}</span> from 
                <span className="text-primary font-bold"> {repair.town}, {repair.county} </span> 
                just booked a <span className="text-white underline decoration-primary/50 underline-offset-4">{repair.service}</span>
              </p>
              <span className="text-white/40 text-xs ml-2">{repair.time}m ago</span>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="hidden lg:flex items-center gap-6 text-[10px] uppercase tracking-widest font-bold text-white/30">
          <span>660+ Locations</span>
          <div className="w-1 h-1 rounded-full bg-white/10" />
          <span>7 Certified Experts</span>
          <div className="w-1 h-1 rounded-full bg-white/10" />
          <span>No Fix, No Fee</span>
        </div>
      </div>
    </div>
  );
}
