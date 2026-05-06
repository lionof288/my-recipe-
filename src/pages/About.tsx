import React from 'react';
import { motion } from 'motion/react';
import { Cpu, Zap, Beaker, ShieldCheck } from 'lucide-react';

export default function About() {
  const pillars = [
    { icon: <Cpu />, title: "Neural Gastronomy", desc: "Our models are trained on 40,000+ Michelin-star flavor profiles and chemical compound data." },
    { icon: <Zap />, title: "Real-time Adaptation", desc: "Recipes adjust instantly based on your Fridge Scan or seasonal local availability." },
    { icon: <Beaker />, title: "Flavor DNA", desc: "We map the molecular interaction between spices and proteins to ensure perfect harmony." },
    { icon: <ShieldCheck />, title: "Precision Safety", desc: "Rigorous filtering for 100+ known allergens and dietary restrictions in every prompt." },
  ];

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
      <div className="text-center mb-24 max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-7xl font-display font-bold tracking-tight mb-8">How It <span className="text-brand-accent">Works.</span></h1>
        <p className="text-white/40 text-xl leading-relaxed">
          Culina AI isn't just a recipe generator; it's a computational chef that understands the chemistry of taste.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
        <div className="glass p-12 rounded-3xl border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/5 blur-[100px] rounded-full" />
          <h2 className="text-3xl font-display font-bold mb-6 italic">The <span className="text-brand-accent">Technology.</span></h2>
          <div className="space-y-8">
            {pillars.map((p, i) => (
              <div key={i} className="flex gap-6">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-accent flex-shrink-0">
                  {p.icon}
                </div>
                <div>
                  <h4 className="font-bold mb-1">{p.title}</h4>
                  <p className="text-white/40 text-sm">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="flex flex-col justify-center">
            <h3 className="text-[12px] font-black uppercase tracking-[0.4em] text-brand-accent mb-6">Our Mission</h3>
            <h2 className="text-4xl font-display font-bold mb-8 leading-tight italic">Democratizing <br /> High-End Gastronomy.</h2>
            <div className="space-y-6 text-white/60 text-lg">
                <p>We believe everyone deserves access to professional-grade culinary logic. By combining generative AI with classical cooking techniques, we bridge the gap between "making food" and "creating art."</p>
                <p>No more trial and error. Just precise, calculated, and deeply satisfying culinary results, every single time you step into the kitchen.</p>
            </div>
        </div>
      </div>
    </div>
  );
}
