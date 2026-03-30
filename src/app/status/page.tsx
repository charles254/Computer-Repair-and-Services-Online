import StatusChecker from "@/components/repair/StatusChecker";
import { Laptop, Clock, ShieldCheck, CheckCircle2 } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Track Your Repair Status",
  description: "Check the real-time status of your computer, laptop, or MacBook repair using your unique Repair ID.",
  alternates: {
    canonical: "/status",
  },
};

export default function StatusPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <section className="py-24 px-6 bg-white border-b border-gray-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[100px] -z-10" />
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-[2.5rem] bg-secondary flex items-center justify-center shadow-2xl shadow-secondary/20 mb-8">
                <Clock className="text-primary w-10 h-10" />
            </div>
            <h1 className="text-5xl font-black text-secondary tracking-tighter mb-4">Live Repair <span className="text-primary italic">Status.</span></h1>
            <p className="text-gray-500 text-lg max-w-xl font-medium tracking-tight">Enter your Unique Repair ID below to see the real-time progress of your device at our service center.</p>
        </div>
      </section>

      <section className="flex-1 py-16 px-6">
        <div className="max-w-2xl mx-auto">
           <div className="bg-white p-10 md:p-16 rounded-[4rem] shadow-2xl border border-gray-100">
              <StatusChecker />
              <div className="mt-12 pt-12 border-t border-gray-100 grid grid-cols-3 gap-4 text-center">
                  <div>
                      <div className="flex justify-center mb-2"><CheckCircle2 className="text-green-500 w-5 h-5"/></div>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Received</p>
                  </div>
                  <div>
                      <div className="flex justify-center mb-2"><div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>
                      <p className="text-[10px] font-bold text-secondary uppercase tracking-widest">In Repair</p>
                  </div>
                  <div>
                      <div className="flex justify-center mb-2"><CheckCircle2 className="text-gray-200 w-5 h-5"/></div>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Ready</p>
                  </div>
              </div>
           </div>

           <div className="mt-12 bg-secondary p-8 rounded-[3rem] text-white flex items-center justify-between">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                    <ShieldCheck className="text-primary w-6 h-6" />
                 </div>
                 <div>
                    <p className="font-bold">Need Help?</p>
                    <p className="text-white/50 text-xs">Cant find your Repair ID? Use the live chat.</p>
                 </div>
              </div>
              <button className="bg-primary px-6 py-3 rounded-xl font-bold hover:scale-105 transition-all">
                  Chat Support
              </button>
           </div>
        </div>
      </section>
    </div>
  );
}
