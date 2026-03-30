'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, Zap, ShieldCheck, Clock } from 'lucide-react';

const FAQS = [
  {
    q: "How long does a typical repair take?",
    a: "Most common repairs like screen and battery replacements are completed within 2-4 hours. Complex logic board repairs or liquid damage recovery can take 24-48 hours depending on the part availability."
  },
  {
    q: "Do you use original parts?",
    a: "Yes, we exclusively use Grade-A OEM (Original Equipment Manufacturer) parts. All our installations come with a 90-day TechPoint warranty for total peace of mind."
  },
  {
    q: "Is my data safe during the repair?",
    a: "Total privacy is our priority. We recommend backups for major OS reinstalls, but for 99% of hardware repairs, your data remains untouched and secure."
  },
  {
    q: "Do you provide a warranty?",
    a: "Absolutely. Every repair carried out at a TechPoint hub comes with an official 90-day warranty covering both the part and the labor quality."
  },
  {
    q: "Can I track my repair progress?",
    a: "Yes! Use your unique Repair ID on our 'Status Checker' page to see exactly what stage your device is at in real-time."
  }
];

export default function ServiceSupportSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          
          {/* FAQ Accordion */}
          <div className="space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-xs font-bold uppercase tracking-[0.2em] mb-4">
                 Support Center
              </div>
              <h2 className="text-4xl font-black text-secondary leading-tight">Frequently Asked <span className="text-primary italic">Questions.</span></h2>
              <p className="text-gray-500 mt-4 font-medium">Clear answers to help you make an informed decision about your hardware.</p>
            </div>

            <div className="space-y-4">
              {FAQS.map((faq, idx) => (
                <div key={idx} className="border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
                  <button 
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className={`w-full flex items-center justify-between p-6 text-left transition-all ${openFaq === idx ? 'bg-secondary text-white' : 'bg-white text-secondary hover:bg-gray-50'}`}
                  >
                    <span className="font-bold text-lg">{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 transition-transform ${openFaq === idx ? 'rotate-180 text-primary' : 'text-gray-300'}`} />
                  </button>
                  <AnimatePresence>
                    {openFaq === idx && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        className="overflow-hidden bg-gray-50/50"
                      >
                        <div className="p-8 text-gray-500 leading-relaxed font-medium">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

          {/* Savings / Value Calculator */}
          <div className="lg:sticky lg:top-32 bg-secondary p-10 md:p-14 rounded-[4rem] text-white relative overflow-hidden shadow-2xl">
             <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
             
             <div className="relative z-10 flex flex-col gap-8">
                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center">
                   <Zap className="text-primary w-8 h-8" />
                </div>
                
                <h3 className="text-3xl font-black leading-tight">Why repair with <br /><span className="text-primary">TechPoint?</span></h3>
                
                <div className="space-y-8 mt-4">
                   <div className="flex gap-5">
                      <div className="shrink-0 w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">1</div>
                      <div>
                         <p className="font-bold text-xl mb-1">Save up to 70%</p>
                         <p className="text-white/50 text-sm">Component-level repair costs significantly less than full motherboard or screen-unit replacements from official manufacturers.</p>
                      </div>
                   </div>

                   <div className="flex gap-5">
                      <div className="shrink-0 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-white/50 border border-white/10">2</div>
                      <div>
                         <p className="font-bold text-xl mb-1">Sustainable Choice</p>
                         <p className="text-white/50 text-sm">Repairing your device reduces e-waste and extends the lifespan of your high-end hardware by an average of 3-5 years.</p>
                      </div>
                   </div>

                   <div className="flex gap-5">
                      <div className="shrink-0 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-white/50 border border-white/10">3</div>
                      <div>
                         <p className="font-bold text-xl mb-1">Instant Turnaround</p>
                         <p className="text-white/50 text-sm">No waiting 2 weeks for overseas parts. Our local inventory at 660+ hubs ensures your device is back in your hands today.</p>
                      </div>
                   </div>
                </div>

                <div className="mt-10 p-8 bg-white/5 rounded-3xl border border-white/10">
                   <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Average Value Preserved</span>
                      <span className="text-primary font-black text-2xl">KES 45k+</span>
                   </div>
                   <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: '85%' }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="h-full bg-primary" 
                      />
                   </div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}
