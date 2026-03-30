import Image from "next/image";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import locations from "@/data/locations.json";
import BookRepairForm from "@/components/forms/BookRepairForm";
import StatusChecker from "@/components/repair/StatusChecker";
import RepairComparison from "@/components/repairs/RepairComparison";
import ServiceSupportSection from "@/components/repairs/ServiceSupportSection";
import { getServiceBySlug, REPAIR_SERVICES_DATA } from "@/data/services";
import { CheckCircle2, Zap, Shield, Globe, MapPin } from "lucide-react";
import JSONLD from "@/components/seo/JSONLD";

interface PageProps {
  params: Promise<{
    county: string;
    town: string;
    serviceSlug: string;
  }>;
}

export async function generateStaticParams() {
  const paths: any[] = [];
  const serviceSlugs = REPAIR_SERVICES_DATA.map(s => s.slug);

  locations.forEach((loc) => {
    serviceSlugs.forEach((service) => {
      paths.push({
        county: loc.county.toLowerCase().replace(/ /g, "-"),
        town: loc.slug,
        serviceSlug: service,
      });
    });
  });

  return paths;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { county, town, serviceSlug } = await params;
  const service = getServiceBySlug(serviceSlug);
  if (!service) return { title: "Service Not Found" };

  const location = locations.find(l => l.slug === town);
  const townName = location?.town || town.replace(/-/g, " ");
  const countyName = location?.county || county.replace(/-/g, " ");

  return {
    title: `${service.name} in ${townName}, ${countyName}`,
    description: `Expert ${service.name.toLowerCase()} for all models in ${townName}. ${service.desc} Certified technicians, original parts, and 90-day warranty.`,
    alternates: {
      canonical: `/services/${county}/${town}/${serviceSlug}`,
    }
  };
}

export default async function MergedServiceLocationPage({ params }: PageProps) {
  const { county, town, serviceSlug } = await params;
  const service = getServiceBySlug(serviceSlug);
  if (!service) notFound();

  const location = locations.find(l => l.slug === town);
  if (!location) notFound();

  const townName = location.town;
  const countyName = location.county;

  const faqSchema = service.faqs ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": service.faqs.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": { "@type": "Answer", "text": faq.a }
    }))
  } : null;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://techpoint.co.ke" },
      { "@type": "ListItem", "position": 2, "name": countyName, "item": `https://techpoint.co.ke/services/${county}` },
      { "@type": "ListItem", "position": 3, "name": townName, "item": `https://techpoint.co.ke/services/${county}/${town}` },
      { "@type": "ListItem", "position": 4, "name": service.name, "item": `https://techpoint.co.ke/services/${county}/${town}/${serviceSlug}` }
    ]
  };

  return (
    <div className="min-h-screen bg-white">
      <JSONLD data={{
        "@context": "https://schema.org",
        "@type": "Service",
        "name": `${service.name} in ${townName}`,
        "description": service.desc,
        "serviceType": service.name,
        "category": "Computer Repair",
        "areaServed": { "@type": "City", "name": townName },
        "offers": {
          "@type": "Offer",
          "priceRange": service.priceRange,
          "priceCurrency": "KES"
        },
        "provider": {
          "@type": "ComputerStore",
          "name": `TechPoint ${townName}`,
          "address": {
            "@type": "PostalAddress",
            "addressLocality": townName,
            "addressRegion": countyName,
            "addressCountry": "KE"
          }
        }
      }} />
      <JSONLD data={breadcrumbSchema} />
      {faqSchema && <JSONLD data={faqSchema} />}

      {/* Hero Section */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-[radial-gradient(circle_at_top_right,_var(--focus-primary-5))] from-primary/10 via-transparent to-transparent -z-10"></div>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 text-balance">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest">
                 <MapPin className="w-4 h-4" /> Certified in {townName}
              </div>
              <h1 className="text-6xl md:text-8xl font-black text-secondary leading-[1.05] tracking-tighter">
                {service.name} <br />
                <span className="text-primary italic">in {townName}.</span>
              </h1>
              <p className="text-xl text-gray-500 leading-relaxed font-medium max-w-xl">
                {service.desc} Serving the {townName}, {countyName} community with certified technicians and original parts.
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

            <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-gray-100 flex flex-col gap-6">
               <h2 className="text-2xl font-black text-secondary text-center">Book {service.name} in {townName}</h2>
               <BookRepairForm defaultCounty={countyName} defaultTown={townName} />
            </div>
          </div>
        </div>
      </section>

      {/* Service Details & Process */}
      <section className="py-24 bg-gray-50 px-6 border-y border-gray-100">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white p-12 rounded-[4rem] border border-gray-100 shadow-xl mb-12">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 rounded-[2rem] bg-secondary flex items-center justify-center">
                <Shield className="text-white w-8 h-8" />
              </div>
              <h3 className="text-3xl font-black text-secondary tracking-tighter">{townName} {service.name} Standards</h3>
            </div>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">{service.details}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-gray-50 rounded-3xl">
                <p className="font-bold text-secondary mb-1 uppercase text-[10px] tracking-widest">Estimated Turnaround</p>
                <p className="text-xl font-black text-primary flex items-center gap-2"><Zap className="w-5 h-5" /> {service.turnaround}</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-3xl">
                <p className="font-bold text-secondary mb-1 uppercase text-[10px] tracking-widest">Warranty</p>
                <p className="text-xl font-black text-secondary flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-primary" /> 90-Day Parts & Labor</p>
              </div>
            </div>
          </div>

          {/* Repair Process Steps */}
          <div className="bg-white p-12 rounded-[4rem] border border-gray-100 shadow-xl mb-12">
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

          {/* Compatible Devices */}
          <div className="bg-white p-12 rounded-[4rem] border border-gray-100 shadow-xl">
            <h3 className="text-2xl font-black text-secondary mb-6 tracking-tighter">Supported Devices in {townName}</h3>
            <div className="flex flex-wrap gap-3">
              {service.devices.map((device, i) => (
                <span key={i} className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm font-bold text-secondary">{device}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      {service.faqs && service.faqs.length > 0 && (
        <section className="py-24 px-6 bg-white">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-black text-secondary mb-12 tracking-tighter text-center">{service.name} FAQ — {townName}</h2>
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
      )}

      {/* Shared Comparison */}
      <RepairComparison />

      {/* Local Tracker Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-2xl mx-auto text-center">
           <h2 className="text-3xl font-black text-secondary mb-4 tracking-tighter">Track Your Repair — {townName} Hub</h2>
           <p className="text-gray-500 mb-8 font-medium">Enter your Repair ID to see real-time progress from our local experts.</p>
           <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <StatusChecker />
           </div>
        </div>
      </section>

      <ServiceSupportSection />
    </div>
  );
}
