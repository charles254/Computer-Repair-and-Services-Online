import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ConvexClientProvider } from "@/components/providers/ConvexClientProvider";
import Link from "next/link";
import dynamic from "next/dynamic";
import MegaMenu from "@/components/navigation/MegaMenu";
import JSONLD from "@/components/seo/JSONLD";

const ChatBubble = dynamic(() => import("@/components/support/ChatBubble"));
const MobileMenu = dynamic(() => import("@/components/navigation/MobileMenu"));
const GoogleAnalytics = dynamic(() => import("@/components/seo/GoogleAnalytics"));

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://techpoint.co.ke"),
  title: {
    default: "TechPoint Kenya | Authorized Computer & MacBook Repair Network",
    template: "%s | TechPoint Kenya"
  },
  description: "Kenya's #1 repair platform with 660+ locations. Certified experts for MacBook Pro, Screen replacement, Logic board repair, and Data recovery. 90-day warranty.",
  keywords: ["Computer repair Kenya", "MacBook repair Nairobi", "Laptop screen replacement Kenya", "Data recovery Nairobi", "TechPoint Kenya", "certified tech repair"],
  authors: [{ name: "TechPoint Engineering" }],
  creator: "TechPoint Kenya",
  publisher: "TechPoint Kenya",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "https://techpoint.co.ke/",
  },
  openGraph: {
    title: "TechPoint Kenya | Authorized Computer & MacBook Repair Network",
    description: "Premium technical support at 660+ neighborhood service points in Kenya. Fast, reliable, and guaranteed.",
    url: "https://techpoint.co.ke",
    siteName: "TechPoint Kenya",
    locale: "en_KE",
    type: "website",
    images: [
      {
        url: "/images/laptop-repair.png",
        width: 1200,
        height: 630,
        alt: "TechPoint Computer Repair Network Kenya"
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TechPoint Kenya | Professional Tech Repairs",
    description: "Over 660+ neighborhood centers across Kenya. Certified repairs with 90-day warranty.",
    creator: "@techpointke",
    images: ["/images/laptop-repair.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased selection:bg-primary selection:text-white`}>
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics GA_MEASUREMENT_ID={process.env.NEXT_PUBLIC_GA_ID} />
        )}
        <ConvexClientProvider>
          <JSONLD data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": "https://techpoint.co.ke/#organization",
            "name": "TechPoint Kenya",
            "description": "Kenya's leading computer repair platform with 660+ certified service points. Professional laptop, MacBook, and desktop repairs with 90-day warranty.",
            "url": "https://techpoint.co.ke",
            "logo": {
              "@type": "ImageObject",
              "url": "https://techpoint.co.ke/logo.png",
              "width": 512,
              "height": 512
            },
            "image": "https://techpoint.co.ke/images/laptop-repair.png",
            "areaServed": {
              "@type": "Country",
              "name": "Kenya"
            },
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+254700000000",
              "contactType": "customer service",
              "availableLanguage": ["English", "Swahili"]
            },
            "sameAs": [
              "https://facebook.com/techpointke",
              "https://twitter.com/techpointke",
              "https://instagram.com/techpointke"
            ]
          }} />
          <header className="sticky top-0 z-50 glass border-b border-gray-100">
            <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
              <Link href="/" className="text-2xl font-black tracking-tighter text-secondary flex items-center gap-1">
                TECH<span className="text-primary">POINT</span>
              </Link>
              
              <div className="hidden md:flex items-center gap-8 font-semibold text-secondary/70 h-full">
                <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                  Home
                </Link>
                <MegaMenu />
                <Link href="/locations" className="hover:text-primary transition-colors flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  Locations
                </Link>
                <Link href="/status" className="hover:text-primary transition-colors flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                  Status Checker
                </Link>
              </div>

              <div className="flex items-center gap-2 md:gap-4">
                <Link href="/admin" className="hidden sm:block font-bold text-secondary text-sm md:text-base cursor-pointer hover:text-primary transition-colors flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" /></svg>
                  Log In
                </Link>
                <Link href="/quote">
                  <button className="bg-primary text-white font-bold py-2 md:py-2.5 px-4 md:px-6 rounded-full hover:bg-primary-hover transition-all shadow-md shadow-primary/25 text-sm md:text-base whitespace-nowrap">
                    Get a Quote
                  </button>
                </Link>
                <MobileMenu />
              </div>
            </nav>
          </header>

          <main>{children}</main>

          <footer className="bg-secondary text-white pt-20 pb-10 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
              <div className="space-y-6">
                <h3 className="text-2xl font-black">TECH<span className="text-primary">POINT</span></h3>
                <p className="text-gray-400">Kenya's leading computer repair platform with over 500+ service points nationwide.</p>
              </div>
              <div>
                <h4 className="font-bold mb-6 text-lg">Services</h4>
                <ul className="space-y-4 text-gray-400">
                  <li><Link href="/repairs/laptop-repair" className="hover:text-white transition-colors flex items-center gap-2"><svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><rect x="2" y="4" width="20" height="12" rx="2" /><path d="M6 20h12" /><path d="M8 20l1-4m7 4l-1-4" /></svg>Laptop & Computer Repair</Link></li>
                  <li><Link href="/repairs/macbook-pro" className="hover:text-white transition-colors flex items-center gap-2"><svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path d="M12 2C6.48 2 2 6 2 11c0 3.31 1.79 6.19 4.44 7.75L5 22l3.78-1.5C9.82 20.82 10.88 21 12 21c5.52 0 10-4 10-9s-4.48-9-10-9z" /><circle cx="9" cy="11" r="1" /><circle cx="15" cy="11" r="1" /></svg>MacBook Repair</Link></li>
                  <li><Link href="/repairs/data-recovery" className="hover:text-white transition-colors flex items-center gap-2"><svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" /><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" /></svg>Data Recovery</Link></li>
                  <li><Link href="/repairs/os-install" className="hover:text-white transition-colors flex items-center gap-2"><svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M9 9h6v6H9z" /><path d="M9 2v2m6-2v2M9 20v2m6-2v2M2 9h2m-2 6h2M20 9h2m-2 6h2" /></svg>OS Installation</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-6 text-lg">Quick Links</h4>
                <ul className="space-y-4 text-gray-400">
                  <li><Link href="/about" className="hover:text-white transition-colors flex items-center gap-2"><svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>About Us</Link></li>
                  <li><Link href="/sustainability" className="hover:text-white transition-colors flex items-center gap-2"><svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path d="M12 3c-1.2 0-5 4-5 8 0 3.5 2.2 6 5 6s5-2.5 5-6c0-4-3.8-8-5-8z" /><path d="M12 17v4m-3-2h6" /></svg>Sustainability</Link></li>
                  <li><Link href="/careers" className="hover:text-white transition-colors flex items-center gap-2"><svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" /></svg>Careers</Link></li>
                  <li><Link href="/locations" className="hover:text-white transition-colors flex items-center gap-2"><svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>Locations</Link></li>
                  <li><Link href="/status" className="hover:text-white transition-colors flex items-center gap-2"><svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path d="M12 8v4l3 3" /><circle cx="12" cy="12" r="10" /></svg>Track Repair</Link></li>
                  <li><Link href="/contact" className="hover:text-white transition-colors flex items-center gap-2"><svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>Contact</Link></li>
                  <li><Link href="/privacy" className="hover:text-white transition-colors flex items-center gap-2"><svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>Privacy Policy</Link></li>
                  <li><Link href="/terms" className="hover:text-white transition-colors flex items-center gap-2"><svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><path d="M14 2v6h6M16 13H8m8 4H8m2-8H8" /></svg>Terms of Service</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-6 text-lg">Newsletter</h4>
                <p className="text-gray-400 mb-4">Get tech tips and discounts.</p>
                <div className="flex gap-2">
                  <input className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 w-full focus:outline-primary" placeholder="Email" />
                  <button className="bg-primary px-4 py-2 rounded-lg font-bold">Join</button>
                </div>
              </div>
            </div>
            <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 text-center text-gray-500 text-sm">
              © {new Date().getFullYear()} TechPoint Kenya. All rights reserved.
            </div>
          </footer>
          <ChatBubble />
        </ConvexClientProvider>
      </body>
    </html>
  );
}
