import { ShieldCheck, Award, Zap, Star } from "lucide-react";
import JSONLD from "@/components/seo/JSONLD";
import Image from "next/image";
import Link from "next/link";

const TECHNICIANS = [
  {
    name: "Kiprotich Sang",
    role: "Lead Hardware Engineer",
    image: "/images/laptop-repair.png",
    certs: ["CompTIA A+", "HP Certified", "12+ Years Exp"],
    specialty: "Advanced Motherboard Repair",
    bio: "The 'motherboard whisperer'. Kiprotich has successfully revived over 2,500 'dead' laptops in his career."
  },
  {
    name: "Mercy Nyambura",
    role: "MacBook Senior Specialist",
    image: "/images/macbook-repair.png",
    certs: ["ACMT (Apple)", "Logic Board Pro", "9+ Years Exp"],
    specialty: "MacOS & Logic Board recovery",
    bio: "Certified Apple Technician specializing in M1/M2/M3 chip-level repairs and liquid damage recovery."
  },
  {
    name: "David Omondi",
    role: "Systems & Performance Architect",
    image: "/images/hardware-upgrade.png",
    certs: ["Microsoft Solutions", "SSD Expert", "7+ Years Exp"],
    specialty: "Gaming PCs & Enterprise Upgrades",
    bio: "David ensures every system leaving TechPoint is optimized for 100% maximum performance."
  }
];

export default function TechnicianGallery() {
  return (
    <section className="py-24 px-6 bg-gray-50 overflow-hidden relative">
      <JSONLD data={TECHNICIANS.map(tech => ({
        "@context": "https://schema.org",
        "@type": "Person",
        "name": tech.name,
        "jobTitle": tech.role,
        "description": tech.bio,
        "image": `https://techpoint.co.ke${tech.image}`,
        "worksFor": {
          "@type": "Organization",
          "name": "TechPoint Kenya"
        }
      }))} />
      <div className="absolute top-0 left-0 w-full h-1/2 bg-white -z-10"></div>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-xs font-bold mb-4 uppercase tracking-[0.2em]">
               The A-Team
            </div>
            <h2 className="text-5xl font-black text-secondary leading-tight">Master <span className="text-primary italic">Technicians.</span></h2>
            <p className="text-gray-500 text-lg mt-4">Kenya's highest-certified tech repair collective, dedicated to bringing your hardware back to life.</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
                <p className="text-3xl font-black text-secondary">660+</p>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Hubs Supported</p>
            </div>
            <div className="h-12 w-px bg-gray-200"></div>
            <div className="text-right font-bold text-primary flex items-center gap-1">
                 <Star className="w-5 h-5 fill-primary" />
                 <span className="text-xl">4.9/5</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TECHNICIANS.map((tech, i) => (
            <div key={i} className="group relative bg-white rounded-[3rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-700 hover:-translate-y-2">
              <div className="relative h-80 w-full overflow-hidden">
                <Image 
                  src={tech.image} 
                  alt={`Certified ${tech.role} ${tech.name} at TechPoint Kenya`} 
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105" 
                />
                <div className="absolute top-6 right-6 flex flex-col gap-2">
                   {tech.certs.map(c => (
                     <span key={c} className="bg-white/95 backdrop-blur-md text-secondary text-[10px] font-bold px-3 py-1.5 rounded-full shadow-sm border border-gray-100 uppercase tracking-tighter">
                       {c}
                     </span>
                   ))}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-transparent opacity-60"></div>
                <div className="absolute bottom-6 left-8">
                   <h3 className="text-2xl font-black text-white mb-1">{tech.name}</h3>
                   <p className="text-primary font-bold text-sm tracking-widest uppercase">{tech.role}</p>
                </div>
              </div>

              <div className="p-8 pb-10">
                <div className="flex items-center gap-3 mb-6">
                   <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center">
                      <Zap className="w-5 h-5 text-primary" />
                   </div>
                   <div>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none mb-1">Expertise</p>
                      <p className="text-secondary font-bold text-sm">{tech.specialty}</p>
                   </div>
                </div>
                
                <p className="text-gray-500 text-sm leading-relaxed italic mb-8">
                  "{tech.bio}"
                </p>

                <Link href="/quote">
                  <button className="w-full py-4 bg-gray-50 text-secondary border border-gray-100 rounded-2xl font-bold flex items-center justify-center gap-2 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-500">
                    Book with {tech.name.split(' ')[0]} <Award className="w-4 h-4" />
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 p-12 bg-secondary rounded-[4rem] text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-[100px]" />
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-8">
                <div className="flex -space-x-4">
                    {TECHNICIANS.map((t, idx) => (
                        <div key={idx} className="relative w-16 h-16 rounded-full border-4 border-secondary overflow-hidden bg-gray-800">
                           <Image 
                             src={t.image} 
                             alt={`TechPoint Expert ${t.name}`}
                             fill
                             sizes="64px"
                             className="object-cover" 
                           />
                        </div>
                    ))}
                    <div className="w-16 h-16 rounded-full border-4 border-secondary bg-primary flex items-center justify-center text-white font-black text-xl">
                        +7
                    </div>
                </div>
                <div className="max-w-md text-left">
                    <h4 className="text-2xl font-bold text-white mb-1">Our Certification Policy</h4>
                    <p className="text-white/50 text-sm">Every TechPoint technician undergoes a rigorous 14-day hardware testing protocol before joining our master network.</p>
                </div>
                <Link href="/contact">
                    <button className="py-4 px-10 bg-white text-secondary font-black rounded-2xl hover:scale-105 transition-all shadow-xl shadow-white/5">
                        View Entire Team
                    </button>
                </Link>
            </div>
        </div>
      </div>
    </section>
  );
}
