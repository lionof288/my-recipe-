import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Recipe, TasteDNA } from "../types";
import { Sparkles, ArrowRight, ChefHat, Clock, Flame } from "lucide-react";
import { generateRecipe } from "../services/gemini";

interface Props {
  dna?: TasteDNA;
  onSelect: (recipe: Recipe) => void;
}

export default function AISuggestions({ dna, onSelect }: Props) {
  const [suggestion, setSuggestion] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchSuggestion = async () => {
      setLoading(true);
      try {
        const hour = new Date().getHours();
        let context = "snack";
        if (hour < 11) context = "healthy breakfast";
        else if (hour < 16) context = "quick energizing lunch";
        else if (hour < 21) context = "gourmet relaxing dinner";

        const ingredients = "staples like eggs, flour, oil, salt, common spices, and seasonal vegetables";
        const recipe = await generateRecipe(ingredients, "Mediterranean", "Normal", "Normal", "Casual", "Friendly Guide", false, false, dna);
        setSuggestion(recipe);
      } catch (err) {
        console.error("Suggestion error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchSuggestion();
  }, []);

  if (loading || !suggestion) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto px-6 mb-12"
    >
      <div className="glass overflow-hidden border-brand-accent/20 bg-brand-accent/5 ring-1 ring-brand-accent/10">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/3 aspect-video md:aspect-square relative overflow-hidden">
             <img 
               src={suggestion.imageUrl || `https://picsum.photos/seed/${suggestion.name}/600/600`}
               alt={suggestion.name}
               className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
               referrerPolicy="no-referrer"
             />
             <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-brand-bg md:via-brand-bg/40 to-transparent" />
          </div>
          
          <div className="flex-1 p-8 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-brand-accent animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-accent">Ais Prediction for You</span>
            </div>
            
            <h3 className="text-3xl font-display font-bold text-white mb-4">{suggestion.name}</h3>
            
            <div className="flex items-center gap-6 mb-8">
              <div className="flex items-center gap-2 text-white/40 text-[11px] font-bold uppercase tracking-widest">
                <Clock className="w-3.5 h-3.5" /> {suggestion.cookingTime}
              </div>
              <div className="flex items-center gap-2 text-white/40 text-[11px] font-bold uppercase tracking-widest">
                <Flame className="w-3.5 h-3.5" /> {suggestion.calories} kcal
              </div>
            </div>
            
            <button 
              onClick={() => onSelect(suggestion)}
              className="flex items-center gap-3 text-brand-accent font-black uppercase tracking-widest text-[11px] group"
            >
              Master This Dish <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
