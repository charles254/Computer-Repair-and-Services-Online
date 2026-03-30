'use client';

import { motion } from 'framer-motion';
import { Briefcase, Users, Wrench, ShieldCheck, Zap, ArrowRight, GraduationCap, MapPin } from 'lucide-react';
import Link from 'next/link';

const CORE_ROLES = [
  {
    title: "Lead Hardware Technician",
    type: "Full-Time",
    location: "Nairobi (Westlands Hub)",
    icon: Wrench,
    desc: "Expert in micro-soldering, logic board repair, and MacBook component-level diagnostics."
  },
  {
    title: "Regional Operations Manager",
    type: "Full-Time",
    location: "Mombasa / Coastal Region",
    icon: Users,
    desc: "Managing quality control and logistics across 45+ service points in the coastal cluster."
  },
  {
    title: "Junior Support Specialist",
    type: "Contract",
    location: "Kisumu CBD",
    icon: ShieldCheck,
    desc: "Initial diagnostics, client consultation, and software patch management."
  },
  {
    title: "Logistics Coordinator",
    type: "Full-Time",
    location: "Remote / Eldoret Hub",
    icon: Zap,
    desc: "Streamlining device movement between neighborhood hubs and specialized repair centers."
  }
];

const PERKS = [
  { title: "Masterclass Training", desc: "Weekly internal workshops on latest M1/M2/M3 architecture.", icon: GraduationCap },
  { title: "Premium Toolkit", desc: "Access to professional-grade IR & thermal diagnostic gear.", icon: Wrench },
  { title: "National Network", desc: "Opportunities to lead clusters in 47 different counties.", icon: MapPin },
];

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 bg-secondary overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/10 blur-[150px] rounded-full -z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-3xl">
             <motion.div 
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-2 rounded-full text-xs font-bold uppercase tracking-[0.2em] mb-8"
             >
                <Users className="w-4 h-4" /> Join The Elite
             </motion.div>
             <h1 className="text-6xl md:text-7xl font-black text-white leading-tight tracking-tighter mb-8">
               Build Your Legacy <br />
               In <span className="text-primary italic text-8xl md:text-9xl">Kenyan Tech.</span>
             </h1>
             <p className="text-gray-400 text-xl font-medium leading-relaxed max-w-xl">
               TechPoint is looking for the top 1% of hardware engineers and operations masters to lead the most ambitious repair network in East Africa.
             </p>
          </div>
        </div>
      </section>

      {/* Perks / Why Join */}
      <section className="py-24 px-6 bg-gray-50">
         <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
            {PERKS.map((perk, i) => (
               <div key={i} className="flex gap-6 items-start">
                  <div className="w-14 h-14 shrink-0 rounded-2xl bg-white border border-gray-100 flex items-center justify-center shadow-sm">
                     <perk.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                     <h4 className="font-bold text-secondary text-lg mb-2">{perk.title}</h4>
                     <p className="text-gray-500 text-sm leading-relaxed">{perk.desc}</p>
                  </div>
               </div>
            ))}
         </div>
      </section>

      {/* Modern Job Board Layout */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
             <div>
                <h2 className="text-4xl font-black text-secondary leading-tight tracking-tighter">Current Open <br />Positions.</h2>
                <p className="text-gray-400 mt-4 font-bold uppercase text-[10px] tracking-widest">Apply Today • 12 Active Roles</p>
             </div>
             <div className="flex gap-4">
                <Link href="/contact" className="px-6 py-3 bg-gray-100 rounded-xl font-bold text-secondary text-sm hover:bg-gray-200 transition-colors">All Locations</Link>
                <Link href="mailto:careers@techpoint.co.ke" className="px-6 py-3 bg-primary/10 text-primary rounded-xl font-bold text-sm hover:bg-primary/20 transition-colors">Send Your CV</Link>
             </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {CORE_ROLES.map((role, i) => (
              <motion.div 
                key={i}
                whileHover={{ x: 10 }}
                className="group p-10 bg-white border border-gray-100 rounded-[3rem] shadow-sm hover:shadow-2xl hover:border-primary/20 transition-all flex flex-col md:flex-row items-center justify-between gap-8"
              >
                <div className="flex items-center gap-8 w-full md:w-auto">
                  <div className="w-20 h-20 rounded-[2rem] bg-gray-50 flex items-center justify-center group-hover:bg-primary/10 transition-colors shrink-0">
                    <role.icon className="w-8 h-8 text-gray-400 group-hover:text-primary transition-colors" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                       <span className="text-[10px] font-black uppercase tracking-widest bg-secondary text-white px-3 py-1 rounded-full">{role.type}</span>
                       <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 flex items-center gap-1"><MapPin className="w-3 h-3" /> {role.location}</span>
                    </div>
                    <h3 className="text-2xl font-black text-secondary group-hover:text-primary transition-colors mb-1">{role.title}</h3>
                    <p className="text-gray-500 text-sm max-w-md font-medium">{role.desc}</p>
                  </div>
                </div>

                <Link href={`mailto:careers@techpoint.co.ke?subject=Application: ${role.title}&body=Hi TechPoint,%0D%0A%0D%0AI am interested in the ${role.title} position at ${role.location}.%0D%0A%0D%0APlease find my CV attached.`} className="bg-gray-50 group-hover:bg-primary text-gray-500 group-hover:text-white px-10 py-5 rounded-2xl font-black transition-all flex items-center gap-2 w-full md:w-auto justify-center">
                  Apply Now <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Scholarship Section */}
      <section className="py-32 px-6 bg-secondary relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
         <div className="max-w-7xl mx-auto relative z-10">
            <div className="bg-primary/10 border border-white/5 p-12 md:p-24 rounded-[4rem] text-center backdrop-blur-xl">
               <GraduationCap className="w-20 h-20 text-primary mx-auto mb-10" />
               <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter">The TechPoint <br /><span className="text-primary italic">Academy.</span></h2>
               <p className="text-gray-400 text-xl font-medium max-w-2xl mx-auto mb-12 leading-relaxed">
                 Don't have the certifications yet? Join our 3-month mentorship program. Learn from Kenya's top masters and graduate with a guaranteed placement in our network.
               </p>
               <Link href="mailto:academy@techpoint.co.ke?subject=TechPoint Academy Application&body=Hi TechPoint,%0D%0A%0D%0AI am interested in joining the next TechPoint Academy cohort.%0D%0A%0D%0APlease send me more details." className="inline-block bg-white text-secondary font-black px-12 py-6 rounded-3xl text-xl hover:scale-105 transition-all shadow-2xl">
                 Join the Next Cohort
               </Link>
            </div>
         </div>
      </section>
    </div>
  );
}
