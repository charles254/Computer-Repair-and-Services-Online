import { CheckCircle2, Zap, Shield } from "lucide-react";
import BookRepairForm from "@/components/forms/BookRepairForm";
import Link from 'next/link';
import { notFound } from "next/navigation";
import ServiceSupportSection from "@/components/repairs/ServiceSupportSection";
import RepairComparison from "@/components/repairs/RepairComparison";
import JSONLD from "@/components/seo/JSONLD";
import { Metadata } from 'next';

import { REPAIR_SERVICES_DATA, getServiceBySlug } from "@/data/services";

export async function generateMetadata({ params }: { params: { serviceSlug: string } }): Promise<Metadata> {
  const service = getServiceBySlug(params.serviceSlug);
  if (!service) return { title: 'Service Not Found' };

  return {
    title: `${service.name} in Kenya | Fast Repair Service`,
    description: `${service.desc} Certified technicians at 660+ locations. ${service.priceRange}. 90-day warranty.`,
    alternates: {
      canonical: `/repairs/${params.serviceSlug}`,
    },
    openGraph: {
      title: `${service.name} — Professional Repair Service`,
      description: `${service.desc} Available at 660+ locations across Kenya.`,
      url: `https://techpoint.co.ke/repairs/${params.serviceSlug}`,
      siteName: "TechPoint Kenya",
      locale: "en_KE",
      type: "website",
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
        "serviceType": service.name,
        "category": "Computer Repair",
        "provider": {
          "@type": "Organization",
          "@id": "https://techpoint.co.ke/#organization",
          "name": "TechPoint Kenya"
        },
        "areaServed": {
          "@type": "Country",
          "name": "Kenya"
        },
        "offers": {
          "@type": "Offer",
          "priceRange": service.priceRange,
          "priceCurrency": "KES"
        }
      }} />
      <JSONLD data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": service.faqs.map(faq => ({
          "@type": "Question",
          "name": faq.q,
          "acceptedAnswer": { "@type": "Answer", "text": faq.a }
        }))
      }} />
      <JSONLD data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://techpoint.co.ke" },
          { "@type": "ListItem", "position": 2, "name": service.name, "item": `https://techpoint.co.ke/repairs/${serviceSlug}` }
        ]
      }} />

      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* Hero Section */}
        <section className="relative py-24 px-6 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-[radial-gradient(circle_at_top_right,_var(--focus-primary-5))] from-primary/10 via-transparent to-transparent -z-10"></div>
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

                <div className="flex flex-wrap gap-4">
                  <div className="bg-primary/5 border border-primary/20 rounded-2xl px-5 py-3">
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Pricing</p>
                    <p className="text-lg font-black text-secondary">{service.priceRange}</p>
                  </div>
                  <div className="bg-primary/5 border border-primary/20 rounded-2xl px-5 py-3">
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Turnaround</p>
                    <p className="text-lg font-black text-secondary">{service.turnaround}</p>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  {service.benefits.map((b, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="text-green-500 w-5 h-5 shrink-0" />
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
                 <BookRepairForm />
              </div>
            </div>
          </div>
        </section>

        {/* Details & Process Section */}
        <section className="py-24 bg-gray-50 px-6">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="bg-white p-12 rounded-[4rem] border border-gray-100 shadow-xl">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-[2rem] bg-secondary flex items-center justify-center">
                  <Shield className="text-white w-8 h-8" />
                </div>
                <h3 className="text-3xl font-black text-secondary tracking-tighter">The TechPoint Standard</h3>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">{service.details}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-gray-50 rounded-3xl">
                  <p className="font-bold text-secondary mb-1 uppercase text-[10px] tracking-widest">Turnaround Time</p>
                  <p className="text-xl font-black text-primary flex items-center gap-2"><Zap className="w-5 h-5" /> {service.turnaround}</p>
                </div>
                <div className="p-6 bg-gray-50 rounded-3xl">
                  <p className="font-bold text-secondary mb-1 uppercase text-[10px] tracking-widest">Parts Quality</p>
                  <p className="text-xl font-black text-secondary flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-primary" /> Grade-A OEM</p>
                </div>
              </div>
            </div>

            {/* Repair Process */}
            <div className="bg-white p-12 rounded-[4rem] border border-gray-100 shadow-xl">
              <h3 className="text-2xl font-black text-secondary mb-8 tracking-tighter">Our {service.name} Process</h3>
              <div className="space-y-4">
                {service.processSteps.map((step, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <span className="text-primary font-black text-sm">{i + 1}</span>
                    </div>
                    <p className="text-gray-700 font-medium pt-2">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Supported Devices */}
            <div className="bg-white p-12 rounded-[4rem] border border-gray-100 shadow-xl">
              <h3 className="text-2xl font-black text-secondary mb-6 tracking-tighter">Supported Devices</h3>
              <div className="flex flex-wrap gap-3">
                {service.devices.map((device, i) => (
                  <span key={i} className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm font-bold text-secondary">{device}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 px-6 bg-white">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-black text-secondary mb-12 tracking-tighter text-center">{service.name} — Frequently Asked Questions</h2>
            <div className="space-y-6">
              {service.faqs.map((faq, i) => (
                <details key={i} className="group bg-gray-50 rounded-3xl border border-gray-100 overflow-hidden">
                  <summary className="flex items-center justify-between p-6 cursor-pointer font-bold text-secondary hover:text-primary transition-colors">
                    {faq.q}
                    <span className="text-primary text-xl group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <div className="px-6 pb-6 text-gray-600 leading-relaxed">{faq.a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Find Nearby */}
        <section className="py-16 px-6 bg-gray-50 border-y border-gray-100">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-black text-secondary mb-4">Find {service.name} Near You</h2>
            <p className="text-gray-500 mb-8">Available at 660+ certified hubs across all 47 counties.</p>
            <Link href="/locations" className="inline-flex bg-secondary text-white font-black px-8 py-4 rounded-2xl hover:bg-primary transition-colors">
              Browse Locations
            </Link>
          </div>
        </section>

        <RepairComparison />
        <ServiceSupportSection />
      </div>
    </>
  );
}
