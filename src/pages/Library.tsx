import React from 'react';
import RecipeLibrary from '../components/RecipeLibrary';
import { Bookmark, Search, Filter } from 'lucide-react';

export default function Library() {
  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
      <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 text-brand-accent mb-4">
            <Bookmark className="w-5 h-5" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">User Archive</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tight italic">Culinary <span className="text-brand-accent">Vault.</span></h1>
          <p className="text-white/40 mt-6 text-lg">Your curated collection of AI-architected gourmet experiences.</p>
        </div>
        
        <div className="flex gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                <input 
                    type="text" 
                    placeholder="Search library..." 
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 h-12 text-sm focus:outline-none focus:border-brand-accent/50 transition-all font-medium"
                />
            </div>
            <button className="w-12 h-12 flex items-center justify-center bg-white/5 border border-white/10 rounded-xl text-white/40 hover:text-white transition-all">
                <Filter className="w-5 h-5" />
            </button>
        </div>
      </div>

      <RecipeLibrary onCookAgain={() => {}} />
    </div>
  );
}
