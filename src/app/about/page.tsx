import { Metadata } from "next";
import Link from "next/link";
import JSONLD from "@/components/seo/JSONLD";

export const metadata: Metadata = {
  title: "About TechPoint Kenya",
  description: "Learn about TechPoint Kenya — our mission, team, and commitment to providing professional computer repair services across 660+ locations in Kenya.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <JSONLD data={{
        "@context": "https://schema.org",
        "@type": "AboutPage",
        "name": "About TechPoint Kenya",
        "url": "https://techpoint.co.ke/about",
        "mainEntity": {
          "@type": "Organization",
          "@id": "https://techpoint.co.ke/#organization"
        }
      }} />

      {/* Hero */}
      <section className="bg-secondary pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/10 blur-[150px] rounded-full" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-6xl font-black text-white tracking-tighter mb-6">
              About <span className="text-primary italic">TechPoint.</span>
            </h1>
            <p className="text-gray-400 text-xl font-medium leading-relaxed">
              We are building Kenya's most trusted computer repair network — one neighborhood hub at a time.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-black text-secondary tracking-tighter mb-8">Our Story</h2>
          <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
            <p>
              TechPoint Kenya was founded with a clear mission: to make professional, trustworthy computer repair accessible to every community in Kenya. Too many Kenyans were losing data, getting overcharged, or receiving substandard repairs from unqualified technicians.
            </p>
            <p>
              We set out to change that by building a decentralized network of certified service points, each staffed by trained technicians using original parts and standardized repair processes. Our model brings expert-level service to neighborhood level — so you never have to travel far or worry about the quality of your repair.
            </p>
            <p>
              Today, TechPoint operates across 660+ service points spanning all 47 counties in Kenya. Every repair comes with our 90-day warranty, transparent pricing, and our signature "no fix, no fee" promise.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-black text-secondary tracking-tighter mb-16 text-center">What We Stand For</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "Transparency",
                desc: "Every repair starts with a free diagnostic and a clear quote. No hidden fees, no surprises. You approve the price before we touch your device.",
                icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              },
              {
                title: "Quality",
                desc: "We use only Grade-A OEM parts and follow manufacturer-standard repair procedures. Every technician in our network is certified and regularly assessed.",
                icon: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
              },
              {
                title: "Accessibility",
                desc: "With 660+ service points across all 47 counties, professional tech support is never more than 15 minutes away. We serve every neighborhood in Kenya.",
                icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z"
              }
            ].map((value, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={value.icon} />
                  </svg>
                </div>
                <h3 className="text-2xl font-black text-secondary mb-4">{value.title}</h3>
                <p className="text-gray-500 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-black text-secondary tracking-tighter mb-8">Our Commitment to You</h2>
          <div className="space-y-8">
            {[
              { title: "90-Day Warranty", desc: "Every repair is backed by our comprehensive 90-day warranty covering parts and labor. If the same issue recurs, we fix it free of charge." },
              { title: "No Fix, No Fee", desc: "If we cannot repair your device, you do not pay for the repair attempt. We believe you should only pay for results." },
              { title: "Data Privacy", desc: "Your data is sacred. Our technicians follow strict protocols to ensure your files and personal information remain untouched and confidential during every repair." },
              { title: "Original Parts", desc: "We use only Grade-A OEM parts sourced from authorized distributors. No counterfeit components, no compromises on quality." },
            ].map((item, i) => (
              <div key={i} className="flex gap-6 items-start">
                <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center shrink-0 mt-1">
                  <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-black text-secondary mb-2">{item.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-secondary">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-black text-white tracking-tighter mb-6">Ready to Experience the Difference?</h2>
          <p className="text-gray-400 text-lg mb-12">Join thousands of Kenyans who trust TechPoint for their tech repair needs.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/quote" className="bg-primary text-white font-black px-10 py-5 rounded-2xl text-lg hover:scale-105 transition-all shadow-xl">
              Get a Free Quote
            </Link>
            <Link href="/locations" className="bg-white/10 text-white font-black px-10 py-5 rounded-2xl text-lg hover:bg-white/20 transition-all border border-white/10">
              Find a Hub Near You
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
