import { Laptop, Smartphone, Cpu, ShieldCheck, CheckCircle2, Zap, ArrowRight, Shield } from "lucide-react";
import BookRepairForm from "@/components/forms/BookRepairForm";
import Link from 'next/link';
import { notFound } from "next/navigation";
import ServiceSupportSection from "@/components/repairs/ServiceSupportSection";
import RepairComparison from "@/components/repairs/RepairComparison";
import JSONLD from "@/components/seo/JSONLD";
import { Metadata } from 'next';

import { REPAIR_SERVICES_DATA, getServiceBySlug } from "@/data/services";

const FAQS = [
  {
    q: "How long does a typical repair take?",
    a: "Most common repairs like screen and battery replacements are completed within 2-4 hours."
  },
  {
    q: "Do you use original parts?",
    a: "Yes, we exclusively use Grade-A OEM (Original Equipment Manufacturer) parts."
  },
  {
    q: "Is my data safe?",
    a: "Total privacy is our priority. Your data remains untouched and secure during 99% of repairs."
  }
];

export async function generateMetadata({ params }: { params: { serviceSlug: string } }): Promise<Metadata> {
  const service = getServiceBySlug(params.serviceSlug);
  if (!service) return { title: 'Service Not Found' };

  return {
    title: `${service.name} in Kenya | Fast Repair Service`,
    description: `${service.desc} Certified technicians at 660+ locations. 90-day warranty.`,
    alternates: {
      canonical: `/repairs/${params.serviceSlug}`,
    },
  };
}

export async function generateStaticParams() {
  return REPAIR_SERVICES_DATA.map((s) => ({
    serviceSlug: s.slug,
  }));
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ serviceSlug: string }> }) {
  const { serviceSlug } = await params;
  const service = getServiceBySlug(serviceSlug);

  if (!service) notFound();

  return (
    <>
      <JSONLD data={{
        "@context": "https://schema.org",
        "@type": "Service",
        "name": service.name,
        "description": service.desc,
        "provider": { "@type": "Organization", "name": "TechPoint Kenya" },
        "areaServed": "Kenya"
      }} />
      <JSONLD data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": FAQS.map(faq => ({
          "@type": "Question",
          "name": faq.q,
          "acceptedAnswer": { "@type": "Answer", "text": faq.a }
        }))
      }} />
      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* Hero Section */}
        <section className="relative py-24 px-6 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-[radial-gradient(circle_at_top_right,_var(--focus-primary-5))] from-primary/10 via-transparent to-transparent -z-10 animate-pulse"></div>
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-xs font-bold uppercase tracking-[0.2em]">
                   Expert Repair Service
                </div>
                <h1 className="text-6xl font-black text-secondary leading-tight">
                  {service.name} <span className="text-primary italic">Specialists.</span>
                </h1>
                <p className="text-xl text-gray-500 leading-relaxed font-medium">
                  {service.desc}
                </p>
                <div className="flex flex-col gap-4">
                  {service.benefits.map((b, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="text-green-500 w-6 h-6" />
                      <span className="text-secondary font-bold">{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl border border-gray-100 flex flex-col gap-8">
                 <div>
                    <h2 className="text-3xl font-black text-secondary leading-tight mb-2">Book This Repair</h2>
                    <p className="text-gray-400 text-sm font-bold uppercase tracking-widest">Get a quote in 5 minutes</p>
                 </div>
                 <BookRepairForm defaultCounty="Nairobi" />
              </div>
            </div>
          </div>
        </section>

        {/* Details Section */}
        <section className="py-24 bg-gray-50 px-6">
          <div className="max-w-4xl mx-auto bg-white p-12 rounded-[4rem] border border-gray-100 shadow-xl">
             <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-[2rem] bg-secondary flex items-center justify-center">
                   <Shield className="text-white w-8 h-8" />
                </div>
                <h3 className="text-3xl font-black text-secondary uppercase tracking-tighter">The TechPoint Standard</h3>
             </div>
             <p className="text-gray-500 text-lg leading-relaxed mb-12 italic border-l-4 border-primary pl-8">
               "{service.details}"
             </p>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-8 bg-gray-50 rounded-3xl">
                   <p className="font-bold text-secondary mb-2 uppercase text-xs tracking-widest">Turnaround Time</p>
                   <p className="text-2xl font-black text-primary flex items-center gap-2">
                      <Zap className="w-6 h-6" /> 2 - 4 Hours
                   </p>
                </div>
                <div className="p-8 bg-gray-50 rounded-3xl">
                   <p className="font-bold text-secondary mb-2 uppercase text-xs tracking-widest">Parts Quality</p>
                   <p className="text-2xl font-black text-secondary flex items-center gap-2">
                      <CheckCircle2 className="w-6 h-6 text-primary" /> Grade-A OEM
                   </p>
                </div>
             </div>
          </div>
        </section>

        <RepairComparison />
        <ServiceSupportSection />
      </div>
    </>
  );
}
