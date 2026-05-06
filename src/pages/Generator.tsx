import { useRecipes } from "../contexts/RecipeContext";
import RecipeInput from "../components/RecipeInput";
import RecipeResult from "../components/RecipeResult";
import { motion, AnimatePresence } from "motion/react";
import AISuggestions from "../components/AISuggestions";
import { AlertCircle, RefreshCcw } from "lucide-react";
import { useRef } from "react";

export default function Generator() {
  const { state, handleGenerate, setState } = useRecipes();
  const resultRef = useRef<HTMLDivElement>(null);

  const handleRemix = (recipe: any) => {
    setState(prev => ({
      ...prev,
      isRemixMode: true,
      remixBaseRecipe: recipe
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 italic tracking-tight">
          AI <span className="accent-text">Generator.</span>
        </h1>
        <p className="text-white/40 text-lg max-w-2xl mx-auto">
          Describe your ingredients and let our neural chef architect a unique culinary experience for you.
        </p>
      </div>

      <AISuggestions dna={state.tasteDNA} onSelect={(recipe) => {
         setState(prev => ({
            ...prev,
            generatedRecipe: recipe,
            ingredients: recipe.ingredients.join(", "),
            cuisine: recipe.cuisine as any,
          }));
          setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
      }} />
      
      {state.isRemixMode && state.remixBaseRecipe && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-12"
        >
          <div className="p-6 rounded-2xl bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-brand-accent flex items-center justify-center text-black">
                <RefreshCcw className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-brand-accent">Remix Active</p>
                <h4 className="text-sm font-bold text-white">Evolving: {state.remixBaseRecipe.name}</h4>
              </div>
            </div>
            <button 
              onClick={() => setState(prev => ({ ...prev, isRemixMode: false, remixBaseRecipe: undefined }))}
              className="text-[10px] font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors"
            >
              Cancel
            </button>
          </div>
        </motion.div>
      )}

      <RecipeInput 
        onGenerate={handleGenerate} 
        isGenerating={state.isGenerating} 
      />

      <AnimatePresence>
        {state.error && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="mb-12"
          >
            <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl flex items-center gap-3 text-red-400">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm font-medium">{state.error}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div ref={resultRef}>
        {state.generatedRecipe && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", damping: 20 }}
          >
            <RecipeResult 
              recipe={state.generatedRecipe} 
              onRemix={handleRemix}
              favoritesCount={state.favoritesCount}
              onSaveSuccess={() => setState(prev => ({ ...prev, favoritesCount: prev.favoritesCount + 1 }))}
            />
          </motion.div>
        )}
      </div>
    </div>
  );
}
