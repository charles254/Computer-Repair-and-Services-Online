import { ShieldCheck, HeartHandshake, Zap, Clock, ThumbsUp, Database } from "lucide-react";

const PROMISES = [
  {
    icon: ShieldCheck,
    title: "90-Day Parts Warranty",
    desc: "Every spare part we install comes with an iron-clad 90-day technical warranty. If it fails due to a defect, we replace it for free—no questions asked."
  },
  {
    icon: ThumbsUp,
    title: "Original OEM Parts",
    desc: "We exclusively use Original Equipment Manufacturer (OEM) parts. No 'compatible' fakes. Your high-end device deserves high-end hardware."
  },
  {
    icon: Zap,
    title: "No Fix, No Fee Policy",
    desc: "Our diagnosis is transparent. If we can't find a solution to your problem, you don't pay a single cent for the labor. Pure integrity."
  },
  {
    icon: Database,
    title: "Total Data Privacy",
    desc: "Your files are sacred. Our 'Privacy First' protocol ensures our technicians only access the parts of your system needed for the specific repair."
  },
  {
    icon: Clock,
    title: "Same-Day Turnaround",
    desc: "85% of our repairs—including screen and battery replacements—are completed within 4 hours. We know your tech is your life."
  },
  {
    icon: HeartHandshake,
    title: "Transparent Pricing",
    desc: "The price we quote after the diagnostic is the final price. No hidden service charges, no surprise convenience fees. Period."
  }
];

export default function TechPointPromise() {
  return (
    <section className="py-24 px-6 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto">
        <div className="bg-secondary p-12 md:p-20 rounded-[4rem] text-white relative overflow-hidden">
          {/* Decorative background elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-[80px]" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-4 space-y-8">
              <div className="inline-flex items-center gap-2 bg-white/10 text-primary px-4 py-2 rounded-full text-xs font-bold uppercase tracking-[0.2em]">
                 Our Integrity Code
              </div>
              <h2 className="text-5xl font-black leading-tight">The TechPoint <span className="text-primary italic font-serif">Promise.</span></h2>
              <p className="text-gray-400 text-lg leading-relaxed">
                In an industry full of shortcuts, we choose radical transparency. Our promise is built on the same high-end engineering standards as the devices we fix.
              </p>
              <div className="pt-8">
                 <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center">
                        <ShieldCheck className="text-primary w-6 h-6" />
                    </div>
                    <div>
                        <p className="font-bold text-xl uppercase tracking-tighter">Certified Guarantee</p>
                        <p className="text-gray-500 text-sm italic">Valid at all 660+ locations</p>
                    </div>
                 </div>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
              {PROMISES.map((promise, i) => (
                <div key={i} className="group">
                  <div className="flex items-center gap-4 mb-4">
                     <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-primary transition-colors duration-500">
                        <promise.icon className="w-5 h-5 text-primary group-hover:text-white transition-colors duration-500" />
                     </div>
                     <h3 className="text-xl font-bold">{promise.title}</h3>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed font-medium">
                    {promise.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
