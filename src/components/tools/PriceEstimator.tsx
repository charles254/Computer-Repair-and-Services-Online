'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Laptop, Monitor, Smartphone, Cpu, ShieldCheck, ChevronRight, Zap, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

const DEVICE_TYPES = [
  { id: 'laptop', label: 'Laptop', icon: Laptop, brands: ['HP', 'Dell', 'Lenovo', 'Asus', 'Acer', 'Others'] },
  { id: 'macbook', label: 'MacBook', icon: Smartphone, brands: ['MacBook Pro', 'MacBook Air', 'iMac', 'Mac Mini'] },
  { id: 'desktop', label: 'Desktop PC', icon: Monitor, brands: ['Custom Build', 'Dell Optiplex', 'HP EliteDesk', 'Others'] },
];

const REPAIR_SERVICES = [
  { id: 'screen', label: 'Screen Replacement', icon: Monitor, basePrice: 4500, estTime: '1-3 Hours' },
  { id: 'battery', label: 'Battery Replacement', icon: Zap, basePrice: 2500, estTime: '30-60 Mins' },
  { id: 'keyboard', label: 'Keyboard Repair', icon: Cpu, basePrice: 1800, estTime: '1-2 Hours' },
  { id: 'ssd', label: 'SSD Upgrade (256GB+)', icon: Zap, basePrice: 3500, estTime: '1 Hour' },
  { id: 'ram', label: 'RAM Upgrade (8GB+)', icon: Cpu, basePrice: 2000, estTime: '30 Mins' },
  { id: 'software', label: 'OS & Software Fix', icon: ShieldCheck, basePrice: 1500, estTime: '2-4 Hours' },
  { id: 'liquid', label: 'Liquid Damage', icon: ShieldCheck, basePrice: 5000, estTime: '24-48 Hours' },
];

export default function PriceEstimator() {
  const [step, setStep] = useState(1);
  const [selectedDevice, setSelectedDevice] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const currentDevice = useMemo(() => DEVICE_TYPES.find(d => d.id === selectedDevice), [selectedDevice]);
  const currentService = useMemo(() => REPAIR_SERVICES.find(s => s.id === selectedService), [selectedService]);

  const estimatedPrice = useMemo(() => {
    if (!currentService) return 0;
    let price = currentService.basePrice;
    if (selectedDevice === 'macbook') price *= 1.5; // MacBook premium
    return Math.round(price / 100) * 100; // Round to nearest 100
  }, [currentService, selectedDevice]);

  const reset = () => {
    setStep(1);
    setSelectedDevice(null);
    setSelectedBrand(null);
    setSelectedService(null);
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-[3rem] shadow-2xl border border-gray-100 overflow-hidden min-h-[600px] flex flex-col">
      {/* Header */}
      <div className="bg-secondary p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="relative z-10 flex justify-between items-end">
          <div>
            <h3 className="text-3xl font-black mb-2">Instant Quote <span className="text-primary text-sm font-bold tracking-widest uppercase ml-4">Estimator</span></h3>
            <p className="text-gray-400">Get a professional repair estimate in 3 simple steps.</p>
          </div>
          <div className="text-right hidden sm:block">
            <p className="text-4xl font-black text-primary">KES {estimatedPrice || '---'}</p>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Estimated Cost</p>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="mt-8 flex gap-2">
            {[1, 2, 3].map((s) => (
                <div key={s} className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${step >= s ? 'bg-primary' : 'bg-white/10'}`} />
            ))}
        </div>
      </div>

      <div className="p-8 md:p-12 flex-1 relative">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className="space-y-8"
            >
              <div className="text-center md:text-left">
                <h4 className="text-2xl font-bold text-secondary mb-2">1. Select Your Device</h4>
                <p className="text-gray-500">What kind of hardware are we looking at?</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {DEVICE_TYPES.map((device) => (
                  <button
                    key={device.id}
                    onClick={() => { setSelectedDevice(device.id); setStep(2); }}
                    className={`p-8 rounded-3xl border-2 transition-all group flex flex-col items-center gap-4 ${
                      selectedDevice === device.id ? 'border-primary bg-primary/5 shadow-lg shadow-primary/5' : 'border-gray-100 hover:border-gray-200'
                    }`}
                  >
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-colors ${
                        selectedDevice === device.id ? 'bg-primary text-white' : 'bg-gray-50 text-gray-400 group-hover:bg-gray-100 group-hover:text-secondary'
                    }`}>
                        <device.icon className="w-8 h-8" />
                    </div>
                    <span className="font-bold text-lg text-secondary">{device.label}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && currentDevice && (
            <motion.div
              key="step2"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className="space-y-8"
            >
              <div className="flex items-center gap-4 mb-2">
                 <button onClick={() => setStep(1)} className="text-primary font-bold text-sm hover:underline flex items-center gap-1">
                    &larr; Back
                 </button>
                 <div className="h-4 w-px bg-gray-200" />
                 <h4 className="text-2xl font-bold text-secondary">2. Choose the Brand</h4>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {currentDevice.brands.map((brand) => (
                  <button
                    key={brand}
                    onClick={() => { setSelectedBrand(brand); setStep(3); }}
                    className={`p-6 rounded-2xl border-2 font-bold transition-all ${
                      selectedBrand === brand ? 'border-primary bg-primary text-white' : 'border-gray-100 text-secondary hover:border-gray-200 bg-gray-50'
                    }`}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className="space-y-8"
            >
              <div className="flex items-center gap-4 mb-2">
                 <button onClick={() => setStep(2)} className="text-primary font-bold text-sm hover:underline flex items-center gap-1">
                    &larr; Back
                 </button>
                 <div className="h-4 w-px bg-gray-200" />
                 <h4 className="text-2xl font-bold text-secondary">3. Select Repair Service</h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
                {REPAIR_SERVICES.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => setSelectedService(service.id)}
                    className={`p-6 rounded-2xl border-2 transition-all flex items-center justify-between text-left group ${
                      selectedService === service.id ? 'border-primary bg-primary/5' : 'border-gray-100 hover:border-gray-200 bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                            selectedService === service.id ? 'bg-primary text-white' : 'bg-gray-50 text-gray-400 group-hover:text-primary'
                        }`}>
                            <service.icon className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="font-bold text-secondary">{service.label}</p>
                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{service.estTime}</p>
                        </div>
                    </div>
                    {selectedService === service.id && <CheckCircle2 className="w-5 h-5 text-primary" />}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action Bar */}
        {selectedService && step === 3 && (
            <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="mt-12 p-8 bg-gray-50 rounded-[2rem] border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6"
            >
                <div>
                    <p className="text-secondary/40 font-bold text-[10px] uppercase tracking-[0.2em] mb-1">Total Estimated Investment</p>
                    <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-black text-secondary">KES {estimatedPrice.toLocaleString()}</span>
                        <span className="text-gray-400 text-sm font-medium">Incl. Parts & Labor</span>
                    </div>
                </div>
                <div className="flex gap-4 w-full md:w-auto">
                    <button onClick={reset} className="flex-1 md:flex-none py-4 px-8 font-bold text-secondary hover:underline transition-all">
                        Reset
                    </button>
                    <Link href="/quote" className="flex-1 md:flex-none">
                      <button className="w-full py-4 px-10 bg-primary text-white rounded-xl font-bold shadow-xl shadow-primary/20 hover:scale-105 transition-all flex items-center justify-center gap-2">
                          Book Now <ChevronRight className="w-5 h-5" />
                      </button>
                    </Link>
                </div>
            </motion.div>
        )}
      </div>

      {/* Trust Footer */}
      <div className="bg-gray-50/50 p-6 border-t border-gray-100 flex flex-wrap justify-center gap-x-12 gap-y-4 text-xs font-bold text-gray-400 uppercase tracking-widest">
         <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> 90-Day Warranty</div>
         <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Genuine Parts Only</div>
         <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> No Fix, No Fee</div>
      </div>
    </div>
  );
}
