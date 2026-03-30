import Link from "next/link";
import dynamic from "next/dynamic";
import locations from "@/data/locations.json";
import StatusChecker from "@/components/repair/StatusChecker";
import { MapPin, ShieldCheck, Zap } from "lucide-react";
import LocationSearch from "@/components/locations/LocationSearch";
import RecentRepairsTicker from "@/components/social-proof/RecentRepairsTicker";
import TechPointPromise from "@/components/trust/TechPointPromise";
import JSONLD from "@/components/seo/JSONLD";
import LiveStatsCounter from "@/components/social-proof/LiveStatsCounter";
import FeaturedLocations from "@/components/locations/FeaturedLocations";

const TestimonialsSection = dynamic(() => import("@/components/social-proof/TestimonialsSection"));
const PriceEstimator = dynamic(() => import("@/components/tools/PriceEstimator"));
const TechnicianGallery = dynamic(() => import("@/components/team/TechnicianGallery"));
const CourierTracker = dynamic(() => import("@/components/repair/CourierTracker"));
const BulkRepairSection = dynamic(() => import("@/components/enterprise/BulkRepairSection"));

export default function Home() {
  const popularLocations = locations.slice(0, 6);
  const sampleLocations = locations.slice(0, 30).map(({ town, county }) => ({ town, county }));

  return (
    <div className="flex flex-col min-h-screen">
      <JSONLD data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": "TechPoint Kenya",
        "url": "https://techpoint.co.ke",
        "potentialAction": {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": "https://techpoint.co.ke/locations?q={search_term_string}"
          },
          "query-input": "required name=search_term_string"
        }
      }} />
      <RecentRepairsTicker sampleLocations={sampleLocations} />
      {/* Hero Section */}
      <section className="bg-white py-24 px-6 overflow-hidden relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-primary/5 text-primary px-4 py-2 rounded-full text-sm font-bold mb-8">
              <Zap className="w-4 h-4" />
              Over 500+ Locations Across Kenya
            </div>
            <h1 className="text-6xl font-black text-secondary leading-[1.1] mb-8">
              Expert Computer <br />
              Repairs, <span className="text-primary">Nationwide.</span>
            </h1>
            <p className="text-xl text-gray-500 mb-12 max-w-lg leading-relaxed">
              Fast, reliable service for laptops, desktops, and MacBooks. Join 5,000+ satisfied clients across <span className="font-bold text-secondary">660+ neighborhood service points</span> in Kenya.
            </p>
            
            <div className="max-w-xl mb-12">
              <LocationSearch locations={locations} />
              <div className="mt-4 flex flex-wrap gap-4 text-xs font-bold tracking-widest text-gray-400 uppercase">
                <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div> Local Experts</span>
                <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-primary"></div> Same Day Dispatch</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 items-center">
              <Link href="/quote">
                <button className="bg-secondary text-white font-bold py-4 px-8 rounded-xl hover:bg-secondary/90 transition-all text-lg shadow-xl shadow-secondary/10">
                  Book Diagnostic
                </button>
              </Link>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-gray-50 p-8 md:p-12 rounded-[2.5rem] border border-gray-100 shadow-2xl animate-fade-in delay-200">
              <h3 className="text-2xl font-bold mb-6 text-center text-secondary">Track Your Repair</h3>
              <StatusChecker />
              <div className="mt-8 pt-8 border-t border-gray-200 grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-3">
                    <ShieldCheck className="text-primary w-6 h-6" />
                  </div>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Warranty</p>
                </div>
                <div>
                  <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-3">
                    <Zap className="text-primary w-6 h-6" />
                  </div>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Speed</p>
                </div>
                <div>
                  <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-3">
                    <MapPin className="text-primary w-6 h-6" />
                  </div>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Local</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LiveStatsCounter />

      {/* Featured Locations */}
      <section className="bg-gray-50 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-12">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-extrabold text-secondary mb-4">Find Us Near You</h2>
              <p className="text-gray-500 text-lg">Delivering expert tech services to every neighborhood in Kenya.</p>
            </div>
            <div className="w-full max-w-md">
              <LocationSearch locations={locations} />
            </div>
          </div>

          <FeaturedLocations locations={popularLocations} />
        </div>
      </section>

      {/* Price Estimator Tool */}
      <section className="py-24 px-6 bg-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/3 opacity-[0.02] -z-10 skew-y-12"></div>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-secondary leading-tight mb-4">Transparent <span className="text-primary tracking-tighter italic">Pricing.</span> <br />Zero Surprises.</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">Get an instant quote for your laptop, macbook, or desktop repair in seconds. No hidden fees, just professional tech service.</p>
          </div>
          <PriceEstimator />
          <div className="mt-12 text-center text-sm font-bold text-gray-400">
            Looking for enterprise rates? <Link href="/contact" className="text-primary hover:underline">Chat with us &rarr;</Link>
          </div>
        </div>
      </section>

      <TechnicianGallery />
      <BulkRepairSection />
      <TechPointPromise />

      <CourierTracker />

      {/* Trust Section replaced with Testimonials */}
      <TestimonialsSection />
    </div>
  );
}
