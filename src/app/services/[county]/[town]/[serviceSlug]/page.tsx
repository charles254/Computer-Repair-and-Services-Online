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
    title: `${service.name} in ${townName}, ${countyName} | TechPoint Kenya`,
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

  return (
    <div className="min-h-screen bg-white">
      <JSONLD data={{
        "@context": "https://schema.org",
        "@type": "Service",
        "name": `${service.name} in ${townName}`,
        "description": service.desc,
        "provider": { 
          "@type": "LocalBusiness", 
          "name": `TechPoint ${townName}`,
          "address": {
            "@type": "PostalAddress",
            "addressLocality": townName,
            "addressRegion": countyName,
            "addressCountry": "KE"
          }
        }
      }} />

      {/* Premium Hero Section */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-[radial-gradient(circle_at_top_right,_var(--focus-primary-5))] from-primary/10 via-transparent to-transparent -z-10 animate-pulse"></div>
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
                {service.desc} Professional hardware support experts serving the {townName} community with original parts and guaranteed results.
              </p>
              
              <div className="flex flex-col gap-4">
                {service.benefits.map((b, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="text-green-500 w-6 h-6" />
                    <span className="text-secondary font-bold text-lg">{b}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-gray-100 flex flex-col gap-8 relative">
               <div className="absolute -top-6 -right-6 bg-secondary text-white p-6 rounded-3xl shadow-xl hidden md:block rotate-3">
                  <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">Local Response</p>
                  <p className="text-2xl font-black italic">Under 15m</p>
               </div>
               <div>
                  <h2 className="text-3xl font-black text-secondary leading-tight mb-2 text-center underline decoration-primary decoration-4 underline-offset-8">Book Hub Service</h2>
               </div>
               <BookRepairForm defaultCounty={countyName} defaultTown={townName} />
            </div>
          </div>
        </div>
      </section>

      {/* Tech Standard Details */}
      <section className="py-24 bg-gray-50 px-6 border-y border-gray-100">
        <div className="max-w-4xl mx-auto bg-white p-12 rounded-[4rem] border border-gray-100 shadow-xl">
           <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 rounded-[2rem] bg-secondary flex items-center justify-center">
                 <Shield className="text-white w-8 h-8" />
              </div>
              <h3 className="text-3xl font-black text-secondary uppercase tracking-tighter">Kabarnet Service Quality</h3>
           </div>
           <p className="text-gray-500 text-lg leading-relaxed mb-12 italic border-l-4 border-primary pl-8">
             "{service.details}"
           </p>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 bg-gray-50 rounded-3xl">
                 <p className="font-bold text-secondary mb-2 uppercase text-[10px] tracking-widest">Local Completion</p>
                 <p className="text-2xl font-black text-primary flex items-center gap-2">
                    <Zap className="w-6 h-6" /> Same-Day Repair
                 </p>
              </div>
              <div className="p-8 bg-gray-50 rounded-3xl">
                 <p className="font-bold text-secondary mb-2 uppercase text-[10px] tracking-widest">Warranty Status</p>
                 <p className="text-2xl font-black text-secondary flex items-center gap-2">
                    <CheckCircle2 className="w-6 h-6 text-primary" /> 90-Day Parts & Labor
                 </p>
              </div>
           </div>
        </div>
      </section>

      {/* Shared Comparison */}
      <RepairComparison />

      {/* Local Tracker Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-2xl mx-auto text-center">
           <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-8">
              <span className="inline-flex animate-spin-slow"><Globe className="text-primary w-10 h-10" /></span>
           </div>
           <h2 className="text-4xl font-black text-secondary mb-4 tracking-tighter">Live Tracker: {townName} Hub</h2>
           <p className="text-gray-500 mb-12 font-medium italic">Enter your Repair ID to see real-time progress from our local experts.</p>
           <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
              <StatusChecker />
           </div>
        </div>
      </section>

      <ServiceSupportSection />
    </div>
  );
}
