import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import locations from "@/data/locations.json";
import { MapPin, ChevronRight, Globe, ShieldCheck } from "lucide-react";
import JSONLD from "@/components/seo/JSONLD";
import { REPAIR_SERVICES_DATA } from "@/data/services";

interface PageProps {
  params: Promise<{
    county: string;
  }>;
}

export async function generateStaticParams() {
  const counties = Array.from(new Set(locations.map(loc => loc.county.toLowerCase().replace(/ /g, "-"))));
  return counties.map(county => ({ county }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { county } = await params;
  const countyName = county.replace(/-/g, " ");
  const capitalizedCounty = countyName.split(' ').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ');

  return {
    title: `Certified Computer Repair in ${capitalizedCounty}`,
    description: `Professional laptop, MacBook, and data recovery services across ${capitalizedCounty}. Find your nearest TechPoint certified repair hub in ${capitalizedCounty}.`,
    alternates: {
      canonical: `/services/${county}`,
    },
    openGraph: {
      title: `Computer Repair Hubs in ${capitalizedCounty}`,
      description: `Find certified TechPoint repair hubs across ${capitalizedCounty}. Laptop, MacBook, and desktop services with 90-day warranty.`,
      url: `https://techpoint.co.ke/services/${county}`,
      siteName: "TechPoint Kenya",
      locale: "en_KE",
      type: "website",
    },
  };
}

export default async function CountyPage({ params }: PageProps) {
  const { county } = await params;
  const countyName = county.replace(/-/g, " ");
  
  const countyLocations = locations.filter(
    l => l.county.toLowerCase().replace(/ /g, "-") === county
  );

  if (countyLocations.length === 0) notFound();

  const capitalizedCounty = countyLocations[0].county;

  return (
    <div className="min-h-screen bg-white">
      <JSONLD data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://techpoint.co.ke" },
          { "@type": "ListItem", "position": 2, "name": capitalizedCounty, "item": `https://techpoint.co.ke/services/${county}` }
        ]
      }} />
      {/* Hero */}
      <section className="relative py-24 px-6 bg-secondary text-white overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-3xl -z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-3 text-primary text-xs font-black uppercase tracking-[0.3em] mb-6">
            <Globe className="w-4 h-4" />
            Regional Support Network
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-tight">
            Repair Hubs in <br />
            <span className="text-primary italic">{capitalizedCounty}.</span>
          </h1>
          <p className="text-xl text-gray-400 font-medium max-w-2xl leading-relaxed">
            Choose your nearest town to access specialized hardware support, original parts, and certified technician services within {capitalizedCounty}.
          </p>
        </div>
      </section>

      {/* Town Grid */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-16">
            <div>
               <h2 className="text-4xl font-black text-secondary tracking-tighter uppercase leading-none">Select your Location</h2>
               <p className="text-gray-400 mt-4 font-bold tracking-widest text-xs uppercase">{countyLocations.length} Certified Hubs Found</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {countyLocations.map((loc) => (
              <Link
                key={loc.slug}
                href={`/services/${county}/${loc.slug}`}
                className="group bg-white p-8 rounded-[2.5rem] border border-gray-100 hover:border-primary hover:shadow-2xl transition-all duration-500 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-500 mb-6">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-black text-secondary group-hover:text-primary transition-colors mb-2">
                    {loc.town}
                  </h3>
                  <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-green-500">
                    <ShieldCheck className="w-3 h-3" />
                    Verified Service Hub
                  </div>
                </div>
                
                <div className="mt-12 flex items-center justify-between text-[10px] font-black uppercase tracking-[0.2em] text-gray-300 group-hover:text-primary transition-colors">
                  <span>Visit TechPoint</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Services Available */}
      <section className="py-24 px-6 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-black text-secondary tracking-tighter mb-4">Services Available in {capitalizedCounty}</h2>
          <p className="text-gray-500 mb-12">All {countyLocations.length} hubs in {capitalizedCounty} offer the following certified repair services.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {REPAIR_SERVICES_DATA.map((service) => (
              <Link key={service.slug} href={`/repairs/${service.slug}`} className="p-5 bg-gray-50 border border-gray-100 rounded-2xl hover:border-primary hover:shadow-md transition-all group flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-secondary group-hover:text-primary transition-colors">{service.name}</h3>
                  <p className="text-xs text-gray-400 mt-1">{service.priceRange}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Network Stats */}
      <section className="py-24 px-6 bg-gray-50 border-t border-gray-100">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 items-center justify-between">
              <div className="max-w-md">
                 <h4 className="text-3xl font-black text-secondary mb-4 italic leading-tight">Can't find your town?</h4>
                 <p className="text-gray-500 font-medium">We are rapidly expanding our certified network across {capitalizedCounty}. Contact our regional support team for enterprise bulk repairs.</p>
              </div>
              <Link href="/contact" className="px-12 py-6 bg-secondary text-white rounded-full font-black uppercase tracking-widest hover:bg-primary transition-colors">
                  Contact Support
              </Link>
          </div>
      </section>
    </div>
  );
}
