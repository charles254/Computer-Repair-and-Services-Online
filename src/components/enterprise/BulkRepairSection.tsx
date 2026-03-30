'use client';

import { useState, useTransition } from "react";
import { Building2, School, Landmark, CheckCircle2, ArrowRight, Zap, ShieldCheck, Users, Loader2 } from "lucide-react";
import { useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import Link from "next/link";

const BENEFITS = [
  {
    title: "Dedicated Account Manager",
    desc: "A single point of contact for all your institution's repair logistics and invoicing.",
    icon: Users
  },
  {
    title: "On-Site Maintenance",
    desc: "For orders over 10 units, our master technicians can perform repairs at your location.",
    icon: Building2
  },
  {
    title: "Priority SLA",
    desc: "Guaranteed 24-hour turnaround for critical educational and corporate hardware.",
    icon: Zap
  },
  {
    title: "Bulk Discount Pricing",
    desc: "Custom tiered pricing models to fit your school or office budget.",
    icon: Landmark
  }
];

export default function BulkRepairSection() {
  const [formData, setFormData] = useState({
    organizationName: "",
    fleetSize: "5 - 20 Devices",
    contactPerson: "",
    email: ""
  });
  const [isPending, startTransition] = useTransition();
  const [isSuccess, setIsSuccess] = useState(false);

  const submitInquiry = useMutation(api.bulk_inquiries.submitInquiry);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      try {
        await submitInquiry(formData);
        setIsSuccess(true);
        setFormData({
          organizationName: "",
          fleetSize: "5 - 20 Devices",
          contactPerson: "",
          email: ""
        });
      } catch (error) {
        console.error("Submission failed:", error);
      }
    });
  };

  return (
    <section className="py-24 px-6 bg-secondary overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          <div className="space-y-10">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-2 rounded-full text-xs font-bold uppercase tracking-[0.2em] mb-6">
                 Enterprise & Education
              </div>
              <h2 className="text-5xl md:text-6xl font-black text-white leading-tight tracking-tighter">
                Solutions for <br />
                <span className="text-primary italic">Schools & Offices.</span>
              </h2>
              <p className="text-gray-400 text-xl mt-6 leading-relaxed max-w-xl">
                Managing a fleet of 5 or 500 devices? TechPoint provides specialized bulk repair contracts for professional institutions across Kenya.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
               {BENEFITS.map((benefit, i) => (
                 <div key={i} className="group">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-all duration-500">
                       <benefit.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                    </div>
                    <h4 className="text-lg font-bold text-white mb-2">{benefit.title}</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">{benefit.desc}</p>
                 </div>
               ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-[120px] rounded-full -z-10 animate-pulse" />
            
            <div className="bg-white p-10 md:p-14 rounded-[4rem] shadow-2xl relative">
               <div className="mb-10 block">
                  <h3 className="text-3xl font-black text-secondary mb-2">Enterprise Inquiry</h3>
                  <p className="text-gray-400 font-bold text-[10px] uppercase tracking-widest">Custom Bulk Repair Quote</p>
               </div>

               {isSuccess ? (
                 <div className="bg-green-50 p-10 rounded-3xl border border-green-100 text-center space-y-4 animate-in fade-in zoom-in duration-500">
                    <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                       <CheckCircle2 className="text-white w-8 h-8" />
                    </div>
                    <h4 className="text-2xl font-black text-secondary">Inquiry Received</h4>
                    <p className="text-gray-500">Our Enterprise Account Manager will contact you within the next hour.</p>
                    <button 
                      onClick={() => setIsSuccess(false)}
                      className="text-primary font-bold hover:underline"
                    >
                      Send another inquiry
                    </button>
                 </div>
               ) : (
                 <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                         <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Organization Name</label>
                         <input 
                           required
                           type="text" 
                           placeholder="e.g. Alliance High School" 
                           className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-4 text-sm focus:outline-primary font-bold"
                           value={formData.organizationName}
                           onChange={(e) => setFormData({...formData, organizationName: e.target.value})}
                         />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Estimated Fleet Size</label>
                         <select 
                           className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-4 text-sm focus:outline-primary font-bold"
                           value={formData.fleetSize}
                           onChange={(e) => setFormData({...formData, fleetSize: e.target.value})}
                         >
                            <option>5 - 20 Devices</option>
                            <option>21 - 50 Devices</option>
                            <option>51 - 100 Devices</option>
                            <option>100+ Enterprise</option>
                         </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Contact Person</label>
                       <input 
                         required
                         type="text" 
                         placeholder="Your Name" 
                         className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-4 text-sm focus:outline-primary font-bold"
                         value={formData.contactPerson}
                         onChange={(e) => setFormData({...formData, contactPerson: e.target.value})}
                       />
                    </div>

                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Work Email</label>
                       <input 
                         required
                         type="email" 
                         placeholder="email@organization.co.ke" 
                         className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-4 text-sm focus:outline-primary font-bold"
                         value={formData.email}
                         onChange={(e) => setFormData({...formData, email: e.target.value})}
                       />
                    </div>

                    <button 
                      type="submit"
                      disabled={isPending}
                      className="w-full py-5 bg-primary text-white font-black text-lg rounded-3xl shadow-2xl shadow-primary/30 hover:scale-[1.02] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                    >
                       {isPending ? (
                         <>Processing... <span className="inline-flex animate-spin"><Loader2 className="w-5 h-5" /></span></>
                       ) : (
                         <>Request Contract Pricing <ArrowRight className="w-5 h-5" /></>
                       )}
                    </button>

                    <div className="flex items-center justify-center gap-6 pt-4 grayscale opacity-40">
                        <School className="w-6 h-6" />
                        <Building2 className="w-6 h-6" />
                        <Landmark className="w-6 h-6" />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Join 40+ Certified Partners</span>
                    </div>
                 </form>
               )}
            </div>
          </div>

        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 border border-white/10 rounded-[3rem] bg-white/5 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-4">
                    <ShieldCheck className="text-primary w-6 h-6" />
                    <h5 className="font-bold text-white uppercase text-xs tracking-widest">Data Protection</h5>
                </div>
                <p className="text-gray-500 text-sm italic">"TechPoint's NDA-backed bulk repair contracts ensured our school's student records remained 100% confidential during our 40-MacBook refresh."</p>
                <p className="text-white font-bold text-xs mt-4">— IT Director, International School</p>
            </div>
            
            <div className="p-8 border border-white/10 rounded-[3rem] bg-white/5 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-4">
                    <Zap className="text-primary w-6 h-6" />
                    <h5 className="font-bold text-white uppercase text-xs tracking-widest">Turnaround</h5>
                </div>
                <p className="text-gray-500 text-sm italic">"They collected 12 laptops on Friday and had them optimized and back in our office by Monday morning. The priority SLA is no joke."</p>
                <p className="text-white font-bold text-xs mt-4">— HR Manager, Fintech Startup</p>
            </div>

            <div className="p-8 border border-white/10 rounded-[3rem] bg-white/5 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-4">
                    <CheckCircle2 className="text-primary w-6 h-6" />
                    <h5 className="font-bold text-white uppercase text-xs tracking-widest">Parts Integrity</h5>
                </div>
                <p className="text-gray-500 text-sm italic">"Bulk repairs usually mean cut corners with other shops. TechPoint provided detailed OEM part receipts for every single device."</p>
                <p className="text-white font-bold text-xs mt-4">— Operations Lead, NGO</p>
            </div>
        </div>
      </div>
    </section>
  );
}
