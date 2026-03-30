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
            "name": "TechPoint Kenya",
            "url": "https://techpoint.co.ke",
            "logo": "https://techpoint.co.ke/logo.png",
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+254700000000",
              "contactType": "customer service"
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
                <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                <MegaMenu />
                <Link href="/locations" className="hover:text-primary transition-colors">Locations</Link>
                <Link href="/status" className="hover:text-primary transition-colors">Status Checker</Link>
              </div>

              <div className="flex items-center gap-2 md:gap-4">
                <Link href="/admin" className="hidden sm:block font-bold text-secondary text-sm md:text-base cursor-pointer hover:text-primary transition-colors">Log In</Link>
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
                  <li><Link href="/repairs/laptop-repair" className="hover:text-white transition-colors">Laptop & Computer Repair</Link></li>
                  <li><Link href="/repairs/macbook-pro" className="hover:text-white transition-colors">MacBook Repair</Link></li>
                  <li><Link href="/repairs/data-recovery" className="hover:text-white transition-colors">Data Recovery</Link></li>
                  <li><Link href="/repairs/os-install" className="hover:text-white transition-colors">OS Installation</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-6 text-lg">Quick Links</h4>
                <ul className="space-y-4 text-gray-400">
                  <li><Link href="/sustainability" className="hover:text-white transition-colors">Sustainability</Link></li>
                  <li><Link href="/careers" className="hover:text-white transition-colors">Careers</Link></li>
                  <li><Link href="/locations" className="hover:text-white transition-colors">Locations</Link></li>
                  <li><Link href="/status" className="hover:text-white transition-colors">Track Repair</Link></li>
                  <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                  <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                  <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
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
