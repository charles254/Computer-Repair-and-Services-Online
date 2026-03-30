import { Check, X, Shield, Clock, Award, Hammer, Zap } from "lucide-react";

export default function RepairComparison() {
  const features = [
    {
      label: "Parts Quality",
      techpoint: "Grade-A OEM (Original)",
      others: "Generic / Refurbished",
      icon: Shield
    },
    {
      label: "Technician Status",
      techpoint: "Certified Professionals",
      others: "Self-taught / Trainees",
      icon: Award
    },
    {
      label: "Standard Warranty",
      techpoint: "90-Day Tech Guarantee",
      others: "None / 7-Day Window",
      icon: Zap
    },
    {
      label: "Turnaround Time",
      techpoint: "2-4 Hour Express",
      others: "3-5 Business Days",
      icon: Clock
    },
    {
      label: "Data Privacy",
      techpoint: "Strict Privacy Protocol",
      others: "Unregulated Access",
      icon: Shield
    },
    {
      label: "Service Locations",
      techpoint: "660+ Nationwide Hubs",
      others: "Single Storefront",
      icon: Hammer
    }
  ];

  return (
    <section className="py-24 bg-white px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-xs font-bold uppercase tracking-[0.2em] mb-4">
             Competitive Analysis
          </div>
          <h2 className="text-4xl font-black text-secondary leading-tight">The TechPoint <span className="text-primary italic">Advantage.</span></h2>
          <p className="text-gray-500 mt-4 text-lg font-medium">Why we are Kenya's #1 choice for high-end device repairs.</p>
        </div>

        <div className="bg-gray-50 rounded-[3rem] overflow-hidden border border-gray-100 shadow-xl">
          <div className="grid grid-cols-12 bg-secondary text-white p-8 font-black text-sm uppercase tracking-widest hidden md:grid">
            <div className="col-span-4">Service Feature</div>
            <div className="col-span-4 text-center text-primary italic">TechPoint Hubs</div>
            <div className="col-span-4 text-center text-gray-400">Generic Local Shops</div>
          </div>

          <div className="divide-y divide-gray-200/50">
            {features.map((feature, i) => (
              <div key={i} className="grid grid-cols-1 md:grid-cols-12 p-8 items-center hover:bg-white transition-colors group">
                {/* Feature Label */}
                <div className="col-span-12 md:col-span-4 flex items-center gap-4 mb-4 md:mb-0">
                   <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                      <feature.icon className="w-5 h-5 text-gray-400 group-hover:text-primary transition-colors" />
                   </div>
                   <span className="font-bold text-secondary text-lg">{feature.label}</span>
                </div>

                {/* TechPoint Column */}
                <div className="col-span-12 md:col-span-4 flex flex-col items-center justify-center p-4 md:p-0 bg-primary/5 md:bg-transparent rounded-2xl md:rounded-none mb-4 md:mb-0">
                   <div className="flex items-center gap-2 text-primary font-black mb-1">
                      <Check className="w-5 h-5" />
                      {feature.techpoint}
                   </div>
                   <span className="text-[10px] md:hidden font-bold text-primary uppercase tracking-widest">TechPoint Standard</span>
                </div>

                {/* Others Column */}
                <div className="col-span-12 md:col-span-4 flex flex-col items-center justify-center text-gray-400 p-4 md:p-0">
                   <div className="flex items-center gap-2 font-bold mb-1">
                      <X className="w-5 h-5 text-gray-300" />
                      {feature.others}
                   </div>
                   <span className="text-[10px] md:hidden font-bold text-gray-300 uppercase tracking-widest">Typical Local Shop</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
            <p className="text-gray-400 text-sm font-medium italic">
                *Comparison based on average market audits of independent repair stalls in Nairobi Central and major counties as of early 2026.
            </p>
        </div>
      </div>
    </section>
  );
}
