'use client';

import { motion } from "framer-motion";
import Link from "next/link";
import { MapPin, ArrowUpRight } from "lucide-react";

interface Location {
  slug: string;
  town: string;
  county: string;
}

interface FeaturedLocationsProps {
  locations: Location[];
}

export default function FeaturedLocations({ locations }: FeaturedLocationsProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
    >
      {locations.map((loc, idx) => (
        <motion.div
          key={loc.slug}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.1 }}
        >
          <Link 
            href={`/services/${loc.county.toLowerCase().replace(/ /g, "-")}/${loc.slug}`}
            className="group block relative bg-white p-8 rounded-[2rem] border border-gray-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.1)] hover:-translate-y-2 transition-all duration-500 overflow-hidden"
          >
            {/* Decorative background gradient */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="flex justify-between items-start mb-8 relative z-10">
              <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-500 shadow-inner group-hover:shadow-none">
                <MapPin className="text-gray-400 group-hover:text-primary transition-colors duration-500 w-6 h-6" />
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className="text-[10px] font-black text-secondary/40 uppercase tracking-[0.2em] bg-gray-50 px-4 py-1.5 rounded-full">{loc.county}</span>
                <div className="flex items-center gap-1.5 pr-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[8px] font-black uppercase text-gray-400 tracking-widest">Live Now</span>
                </div>
              </div>
            </div>
            
            <div className="relative z-10">
              <h3 className="text-2xl font-black text-secondary group-hover:text-primary transition-colors duration-500 mb-2 tracking-tight">{loc.town}</h3>
              <div className="flex items-center justify-between">
                <p className="text-gray-400 text-sm font-bold tracking-tight">Official TechPoint Hub</p>
                <div className="w-8 h-8 rounded-full bg-secondary text-white flex items-center justify-center opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 shadow-lg shadow-black/10">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-50 flex gap-4 opacity-70 group-hover:opacity-100 transition-opacity">
              <div className="flex flex-col">
                <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Avg Speed</span>
                <span className="text-sm font-bold text-secondary">2.5 Hours</span>
              </div>
              <div className="w-px h-8 bg-gray-100" />
              <div className="flex flex-col">
                <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Satisfaction</span>
                <span className="text-sm font-bold text-secondary">99.2%</span>
              </div>
            </div>
          </Link>
        </motion.div>
      ))}
    </motion.div>
  );
}
