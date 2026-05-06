import React from 'react';
import RecipeLibrary from '../components/RecipeLibrary';
import { Star } from 'lucide-react';

export default function Favorites() {
  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
      <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 text-brand-accent mb-4">
            <Star className="w-5 h-5 fill-brand-accent" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Culina Collection</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tight italic">Saved <span className="text-brand-accent">Favorites.</span></h1>
          <p className="text-white/40 mt-6 text-lg">Quick access to your most-loved AI culinary creations.</p>
        </div>
      </div>

      <RecipeLibrary onCookAgain={() => {}} />
    </div>
  );
}
