import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import locations from "@/data/locations.json";
import BookRepairForm from "@/components/forms/BookRepairForm";
import StatusChecker from "@/components/repair/StatusChecker";
import { REPAIR_SERVICES_DATA } from "@/data/services";
import { Zap, ChevronRight, MapPin } from "lucide-react";

interface PageProps {
  params: Promise<{
    county: string;
    town: string;
  }>;
}

export async function generateStaticParams() {
  return locations.map((loc) => ({
    county: loc.county.toLowerCase().replace(/ /g, "-"),
    town: loc.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { county, town } = await params;
  
  const location = locations.find(l => l.slug === town);
  const townName = location?.town || town.replace(/-/g, " ");
  const countyName = location?.county || county.replace(/-/g, " ");
  const baseUrl = "https://techpoint.co.ke";
  const path = `/services/${county}/${town}`;

  return {
    title: `Best Computer Repair in ${townName}, ${countyName}`,
    description: `Looking for certified computer repair in ${townName}? TechPoint offers professional laptop, MacBook, and desktop services in ${townName}, ${countyName}. Same-day diagnostics and 90-day warranty. Book now!`,
    alternates: {
      canonical: `/services/${county}/${town}`,
    },
    keywords: [`computer repair ${townName}`, `laptop repair ${townName}`, `macbook repair ${townName}`, `tech support ${countyName}`, `PC repair near me`, `screen replacement ${townName}`],
    openGraph: {
      title: `Expert Computer Repair in ${townName} | TechPoint`,
      description: `Premium technical support and hardware repairs for the ${townName} community. Certified experts, original parts, and transparent pricing.`,
      url: `${baseUrl}${path}`,
      siteName: 'TechPoint Kenya',
      locale: 'en_KE',
      type: 'website',
      images: [
        {
          url: `${baseUrl}/images/laptop-repair.png`,
          width: 1200,
          height: 630,
          alt: `TechPoint Computer Repair in ${townName}`
        }
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `Laptop & MacBook Repair in ${townName}`,
      description: `Fast and reliable tech repairs for ${townName} residents. Same-day service available!`,
      images: [`${baseUrl}/images/laptop-repair.png`],
    }
  };
}

export default async function LocationServicePage({ params }: PageProps) {
  const { county, town } = await params;
  
  const location = locations.find(l => l.slug === town);
  if (!location) notFound();

  // JSON-LD Structured Data for LocalBusiness
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": `TechPoint Computer Repair ${location.town}`,
    "image": "https://techpoint.co.ke/images/laptop-repair.png",
    "@id": `https://techpoint.co.ke/services/${county}/${town}`,
    "url": `https://techpoint.co.ke/services/${county}/${town}`,
    "telephone": "+254700000000",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "TechPoint Hub",
      "addressLocality": location.town,
      "addressRegion": location.county,
      "addressCountry": "KE"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -1.2921,
      "longitude": 36.8219
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "08:00",
      "closes": "18:00"
    },
    "priceRange": "KES",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "128"
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero Section */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent -z-10"></div>
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-extrabold tracking-tight text-secondary sm:text-7xl mb-6">
            Computer Repair in <span className="text-primary">{location.town}</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12">
            Professional, affordable repairs for all your tech. Certified technicians in {location.county} ready to help you today.
          </p>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start text-left mt-16 text-balance">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-secondary">Book Your Repair</h2>
              <p className="text-gray-500 mb-8">Fill out the form below and we'll provide a free diagnostic and quote within minutes.</p>
              <BookRepairForm defaultCounty={location.county} defaultTown={location.town} />
            </div>
            
            <div className="lg:pl-12">
              <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 mb-12">
                <h3 className="text-2xl font-bold mb-4 text-secondary">Already have a repair?</h3>
                <p className="text-gray-500 mb-6">Check the real-time status of your device using your Repair ID.</p>
                <StatusChecker />
              </div>

              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-secondary">Why {location.town} trusts TechPoint:</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    "Same-day diagnostics",
                    "90-day parts warranty",
                    "No fix, no fee policy",
                    "Original OEM parts",
                    "Certified tech experts",
                    "Affordable transparent pricing"
                  ].map((benefit) => (
                    <div key={benefit} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-primary"></div>
                      </div>
                      <span className="text-gray-700 font-medium">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-gray-50 py-24 px-6 border-y border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-secondary uppercase tracking-tighter">Localized Expertise in {location.town}</h2>
            <div className="w-24 h-1.5 bg-primary mx-auto mt-4 rounded-full"></div>
            <p className="mt-6 text-gray-500 font-medium">Select a specialized service for deep technical details and localized pricing.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REPAIR_SERVICES_DATA.slice(0, 6).map((service) => (
              <Link 
                key={service.slug} 
                href={`/services/${county}/${town}/${service.slug}`}
                className="group bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-gray-100 hover:shadow-2xl transition-all duration-500 flex flex-col"
              >
                <div className="p-10 flex-1">
                  <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-500 mb-8">
                      <Zap className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-black mb-4 text-secondary group-hover:text-primary transition-colors">{service.name}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">{service.desc}</p>
                </div>
                <div className="px-10 py-6 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:text-primary transition-colors">
                    <span>View Hub Standards</span>
                    <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center border border-gray-100 group-hover:border-primary transition-colors">
                       <ChevronRight className="w-3 h-3" />
                    </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Stats */}
      <section className="bg-secondary text-white py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {[
            { label: "5,000+", sub: "Happy Clients" },
            { label: "15 min", sub: "Response Time" },
            { label: "100%", sub: "Data Safety" },
            { label: "24/7", sub: "Online Support" }
          ].map((stat, i) => (
            <div key={i}>
              <p className="text-4xl font-extrabold text-primary mb-2">{stat.label}</p>
              <p className="text-gray-400 font-medium">{stat.sub}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
