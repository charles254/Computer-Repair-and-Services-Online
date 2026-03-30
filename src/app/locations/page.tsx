import locations from "@/data/locations.json";
import { MapPin, ChevronRight } from "lucide-react";
import Link from 'next/link';
import JSONLD from "@/components/seo/JSONLD";

function getGroupedLocations() {
  const grouped = (locations || []).reduce((acc: any, loc) => {
    if (!loc || !loc.county) return acc;
    const county = loc.county.trim();
    if (!acc[county]) acc[county] = [];
    acc[county].push(loc);
    return acc;
  }, {});
  return {
    groupedLocations: grouped,
    counties: Object.keys(grouped).sort()
  };
}

export default function LocationsPage() {
  const { groupedLocations, counties } = getGroupedLocations();

  return (
    <>
      <JSONLD data={counties.slice(0, 10).map(county => ({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": `TechPoint ${county} Hub`,
        "image": "https://techpoint.co.ke/images/hub-store.png",
        "telephone": "+254700000000",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": county,
          "addressCountry": "KE"
        },
        "url": `https://techpoint.co.ke/locations`
      }))} />
      <div className="min-h-screen bg-white">
        {/* Hero */}
        <section className="py-24 px-6 bg-secondary text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="max-w-7xl mx-auto relative z-10 text-center">
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6">Repair <span className="text-primary italic">Networks.</span></h1>
            <p className="text-gray-400 text-lg md:text-xl font-medium max-w-2xl mx-auto">
              With 660+ locations across Kenya, expert hardware support is always just around the corner.
            </p>
          </div>
        </section>

        {/* Directory */}
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto space-y-24">
            {counties.map(county => (
              <div key={county} className="space-y-10">
                 <div className="flex items-center gap-4">
                    <h2 className="text-4xl font-black text-secondary tracking-tighter uppercase">{county}</h2>
                    <div className="h-px flex-1 bg-gray-100"></div>
                    <span className="text-xs font-bold text-gray-400 bg-gray-50 px-4 py-2 rounded-full uppercase tracking-widest">
                       {groupedLocations[county].length} Hubs
                    </span>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {groupedLocations[county].map((loc: any) => {
                      const countySlug = county.toLowerCase().replace(/\s+/g, '-');
                      return (
                        <Link
                            key={loc.slug}
                            href={`/services/${countySlug}/${loc.slug}`}
                            className="group p-6 bg-white border border-gray-100 rounded-3xl hover:border-primary hover:shadow-xl transition-all duration-500 flex flex-col justify-between"
                            style={{ contentVisibility: 'auto', containIntrinsicSize: '0 120px' }}
                        >
                           <div>
                              <MapPin className="w-5 h-5 text-gray-300 group-hover:text-primary transition-colors mb-4" />
                              <h3 className="font-bold text-secondary text-lg group-hover:text-primary transition-colors mb-1">{loc.town}</h3>
                              <p className="text-xs text-gray-400 font-medium">Certified Support Point</p>
                           </div>
                           <div className="mt-8 flex items-center justify-between text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                              <span>View Details</span>
                              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                           </div>
                        </Link>
                      );
                    })}
                 </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
