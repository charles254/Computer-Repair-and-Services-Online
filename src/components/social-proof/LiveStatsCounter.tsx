'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, CheckCircle2, Users, Zap } from 'lucide-react';

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;

    let totalMilisecondsStep = 2000;
    let incrementTime = (totalMilisecondsStep / end);

    let timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value]);

  return <span>{count}{suffix}</span>;
}

export default function LiveStatsCounter() {
  return (
    <section className="py-12 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          
          <div className="flex flex-col items-center p-6 rounded-[2.5rem] bg-gray-50 border border-gray-100 group hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-500">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-500">
              <Clock className="w-7 h-7 text-primary group-hover:text-white" />
            </div>
            <p className="text-4xl font-black text-secondary mb-1">
              <Counter value={144} suffix="m" />
            </p>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Avg Repair Speed</p>
          </div>

          <div className="flex flex-col items-center p-6 rounded-[2.5rem] bg-gray-50 border border-gray-100 group hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-500">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-500">
              <CheckCircle2 className="w-7 h-7 text-primary group-hover:text-white" />
            </div>
            <p className="text-4xl font-black text-secondary mb-1">
              <Counter value={98} suffix="%" />
            </p>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Success Rate</p>
          </div>

          <div className="flex flex-col items-center p-6 rounded-[2.5rem] bg-gray-50 border border-gray-100 group hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-500">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-500">
              <Users className="w-7 h-7 text-primary group-hover:text-white" />
            </div>
            <p className="text-4xl font-black text-secondary mb-1">
              <Counter value={42} />
            </p>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Online Experts</p>
          </div>

          <div className="flex flex-col items-center p-6 rounded-[2.5rem] bg-gray-50 border border-gray-100 group hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-500">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-500">
              <Zap className="w-7 h-7 text-primary group-hover:text-white" />
            </div>
            <p className="text-4xl font-black text-secondary mb-1">
              <Counter value={12} suffix="h" />
            </p>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Express Turnaround</p>
          </div>

        </div>
      </div>
    </section>
  );
}
