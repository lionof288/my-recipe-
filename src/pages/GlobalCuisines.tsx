import React from 'react';
import { motion } from 'motion/react';
import { Globe, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const cuisines = [
  { id: "pakistani", name: "Pakistani", flag: "🇵🇰", color: "bg-green-900/40", image: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?q=80&w=800&auto=format&fit=crop" },
  { id: "indian", name: "Indian", flag: "🇮🇳", color: "bg-orange-900/40", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop" },
  { id: "italian", name: "Italian", flag: "🇮🇹", color: "bg-red-900/40", image: "https://images.unsplash.com/photo-1498579150354-977475b7ea0b?q=80&w=800&auto=format&fit=crop" },
  { id: "chinese", name: "Chinese", flag: "🇨🇳", color: "bg-red-950/40", image: "https://images.unsplash.com/photo-1541696447-01311029c218?q=80&w=800&auto=format&fit=crop" },
  { id: "turkish", name: "Turkish", flag: "🇹🇷", color: "bg-red-800/40", image: "https://images.unsplash.com/photo-1524350300060-337bc2a021f1?q=80&w=800&auto=format&fit=crop" },
  { id: "arabic", name: "Arabic", flag: "🇸🇦", color: "bg-yellow-900/40", image: "https://images.unsplash.com/photo-1544124499-193561a34356?q=80&w=800&auto=format&fit=crop" },
];

export default function GlobalCuisines() {
  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
      <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 text-brand-accent mb-4">
            <Globe className="w-5 h-5" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Culina World Map</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tight italic">Global <span className="text-brand-accent">Palates.</span></h1>
          <p className="text-white/40 mt-6 text-lg">Explore the DNA of world cuisines, authentically mapped by artificial intelligence.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cuisines.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`group relative h-80 rounded-3xl overflow-hidden border border-white/10 ${c.color} p-8 flex flex-col justify-end cursor-pointer`}
          >
            <img src={c.image} className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-30 group-hover:scale-105 transition-transform duration-700" alt={c.name} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            
            <div className="relative z-10">
              <span className="text-3xl mb-4 block">{c.flag}</span>
              <h3 className="text-3xl font-display font-bold mb-2">{c.name}</h3>
              <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-6">Explore the Collection</p>
              <div className="flex items-center gap-2 text-brand-accent group-hover:gap-4 transition-all">
                <span className="text-[10px] font-black uppercase tracking-widest">View Recipes</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
