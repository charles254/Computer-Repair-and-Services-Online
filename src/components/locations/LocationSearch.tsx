'use client';

import { useState } from 'react';
import { Search, MapPin, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface Location {
  county: string;
  town: string;
  slug: string;
}

export default function LocationSearch({ locations }: { locations: Location[] }) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const filteredLocations = query === '' 
    ? [] 
    : locations.filter((loc) => {
        const searchStr = `${loc.town} ${loc.county}`.toLowerCase();
        return searchStr.includes(query.toLowerCase());
      }).slice(0, 8);

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
          <Search className="h-6 w-6 text-gray-400 group-focus-within:text-primary transition-colors" />
        </div>
        <input
          type="text"
          className="block w-full pl-14 pr-5 py-6 bg-white border-2 border-gray-100 rounded-3xl text-xl placeholder-gray-400 focus:outline-none focus:border-primary/30 focus:ring-4 focus:ring-primary/5 shadow-sm group-hover:shadow-md transition-all duration-300"
          placeholder="Search your town or estate (e.g. Zimmerman, Ruaka, Nyali)"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
        />
      </div>

      {isOpen && filteredLocations.length > 0 && (
        <div className="absolute z-50 w-full mt-4 bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden backdrop-blur-xl animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="py-2">
            {filteredLocations.map((loc) => (
              <Link
                key={`${loc.county}-${loc.slug}`}
                href={`/services/${loc.county.toLowerCase().replace(/ /g, '-')}/${loc.slug}`}
                className="flex items-center justify-between px-6 py-4 hover:bg-primary/5 group transition-colors"
                onClick={() => setIsOpen(false)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-gray-50 flex items-center justify-center group-hover:bg-white transition-colors">
                    <MapPin className="w-5 h-5 text-gray-400 group-hover:text-primary transition-colors" />
                  </div>
                  <div>
                    <p className="font-bold text-secondary group-hover:text-primary transition-colors">{loc.town}</p>
                    <p className="text-xs text-secondary/40 font-bold uppercase tracking-wider">{loc.county} COUNTY</p>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>
          <div className="bg-gray-50 px-6 py-3 border-t border-gray-100 flex items-center justify-between">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-tighter">Matching Local Hubs</span>
            <span className="text-xs text-primary font-bold">TechPoint Official Points</span>
          </div>
        </div>
      )}
      
      {isOpen && query !== '' && filteredLocations.length === 0 && (
          <div className="absolute z-50 w-full mt-4 bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 text-center">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-gray-300" />
              </div>
              <p className="text-secondary font-bold text-lg mb-1">No local hub found for "{query}"</p>
              <p className="text-gray-500">Try searching more broadly by county name.</p>
          </div>
      )}
    </div>
  );
}
