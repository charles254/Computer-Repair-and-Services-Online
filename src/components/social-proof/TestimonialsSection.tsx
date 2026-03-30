import { Star, Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "John Kamau",
    location: "Westlands, Nairobi",
    text: "TechPoint saved my business! My MacBook wouldn't start, but their technician arrived at my office within the hour. Fixed and back to work in no time.",
    rating: 5,
    role: "Digital Entrepreneur"
  },
  {
    name: "Mercy Wanjiku",
    location: "Nyali, Mombasa",
    text: "I was worried about my data when my laptop screen broke. The repair was professional, fast, and most importantly, all my files were safe. Best service in Kenya!",
    rating: 5,
    role: "Interior Designer"
  },
  {
    name: "David Kiprotich",
    location: "Eldoret Town",
    text: "Excellent service for the SSD upgrade. My old laptop now runs like a brand new gaming machine. Transparent pricing and very helpful staff.",
    rating: 5,
    role: "Computer Science Student"
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-secondary mb-4">Trusted by Thousands</h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">See why customers across 660+ locations trust TechPoint for their premium tech repairs.</p>
          <div className="flex justify-center mt-6 gap-1">
             {[1,2,3,4,5].map((s) => <Star key={s} className="w-6 h-6 fill-primary text-primary" />)}
             <span className="ml-2 font-bold text-secondary">4.9/5 Average Rating</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="group bg-gray-50 p-8 rounded-[2.5rem] border border-gray-100 hover:bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 relative">
              <Quote className="absolute top-8 right-8 w-12 h-12 text-primary/5 group-hover:text-primary/10 transition-colors" />
              
              <div className="flex gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>

              <p className="text-gray-600 text-lg leading-relaxed mb-8 italic">
                "{t.text}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 overflow-hidden border-2 border-white shadow-sm flex items-center justify-center font-bold text-primary">
                  {t.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-secondary text-lg">{t.name}</h4>
                  <p className="text-sm text-gray-500">{t.role} • {t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
