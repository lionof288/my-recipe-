import { motion, AnimatePresence } from "motion/react";
import { SubscriptionTier, Recipe } from "../types";
import { Clock, Flame, Globe, CheckCircle2, ChevronRight, Info, ChefHat, Salad, Heart, Check, Activity, Play, Share2, Download, Instagram, Twitter, MessageCircle, X, RefreshCcw, HelpCircle, Sparkles, Star, Crown } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { db } from "../lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useState, useRef } from "react";
import { handleFirestoreError, OperationType } from "../lib/firestoreUtils";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";
import CookingMode from "./CookingMode";

interface Props {
  recipe: Recipe;
  onRemix?: (recipe: Recipe) => void;
  favoritesCount?: number;
  onSaveSuccess?: () => void;
}

export default function RecipeResult({ recipe, onRemix, favoritesCount = 0, onSaveSuccess }: Props) {
  const { user, login } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isCooking, setIsCooking] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    if (!user) {
      login();
      return;
    }

    setIsSaving(true);
    setError(null);
    const path = "recipes";
    try {
      await addDoc(collection(db, path), {
        ...recipe,
        userId: user.uid,
        createdAt: serverTimestamp(),
      });
      setIsSaved(true);
      if (onSaveSuccess) onSaveSuccess();
    } catch (err) {
      console.error("Save error:", err);
      setError("Failed to save recipe. Please try again.");
      handleFirestoreError(err, OperationType.WRITE, path);
    } finally {
      setIsSaving(false);
    }
  };

  const nutritionData = recipe.nutrition ? [
    { name: "Protein", value: recipe.nutrition.protein, color: "#10B981" },
    { name: "Carbs", value: recipe.nutrition.carbs, color: "#3B82F6" },
    { name: "Fat", value: recipe.nutrition.fat, color: "#EF4444" },
    { name: "Fiber", value: recipe.nutrition.fiber, color: "#F59E0B" }
  ] : [];

  const shareCard = (
    <div className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="max-w-md w-full bg-[#0F0F0F] rounded-[32px] overflow-hidden border border-white/10 shadow-2xl relative"
        ref={cardRef}
      >
        <button 
          onClick={() => setShowShareModal(false)}
          className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center border border-white/10 text-white/60 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-[4/5] relative">
          <img 
            src={recipe.imageUrl || `https://picsum.photos/seed/${recipe.name}/800/1000`} 
            alt={recipe.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent" />
          
          <div className="absolute bottom-0 left-0 w-full p-8">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-accent">Flavor Architect</span>
            </div>
            <h2 className="text-4xl font-display font-bold text-white mb-4 leading-tight">{recipe.name}</h2>
            <div className="flex items-center gap-6">
               <div className="flex items-center gap-2">
                 <Clock className="w-3.5 h-3.5 text-white/40" />
                 <span className="text-xs font-bold text-white/60">{recipe.cookingTime}</span>
               </div>
               <div className="flex items-center gap-2">
                 <Flame className="w-3.5 h-3.5 text-white/40" />
                 <span className="text-xs font-bold text-white/60">{recipe.calories} kcal</span>
               </div>
            </div>
          </div>
        </div>

        <div className="p-8 space-y-8 bg-[#0F0F0F]">
          <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
            <div className="flex items-center gap-3">
              <ChefHat className="w-5 h-5 text-brand-accent" />
              <div>
                <p className="text-[9px] font-black uppercase tracking-widest text-white/40">Gourmet Masterpiece</p>
                <p className="text-[10px] font-bold text-white/80">AI Crafted Cuisine</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold text-brand-accent uppercase tracking-widest">Ais Edition</p>
            </div>
          </div>

          <div className="flex justify-center gap-4">
            <button className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-accent hover:text-black transition-all">
              <Instagram className="w-5 h-5" />
            </button>
            <button className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-accent hover:text-black transition-all">
              <Twitter className="w-5 h-5" />
            </button>
            <button className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-accent hover:text-black transition-all">
              <Download className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );

  return (
    <section className="py-24 max-w-5xl mx-auto px-6">
      <AnimatePresence>
        {isCooking && (
           <CookingMode 
             steps={recipe.instructions} 
             recipeName={recipe.name} 
             onClose={() => setIsCooking(false)} 
           />
        )}
        {showShareModal && shareCard}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass overflow-hidden border-white/5 relative"
      >
        {/* Visual Header */}
        <div className="h-[400px] relative">
          <img 
            src={recipe.imageUrl || `https://picsum.photos/seed/${recipe.name}/1200/400`} 
            alt={recipe.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-brand-bg/40 to-transparent" />
          
          <div className="absolute top-8 right-8 flex gap-3">
             <button 
              onClick={() => setShowShareModal(true)}
              className="p-3 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-white/80 hover:text-white hover:bg-black/70 transition-all"
             >
               <Share2 className="w-5 h-5" />
             </button>
             <button 
              onClick={handleSave}
              disabled={isSaving || isSaved}
              className={`flex items-center gap-2 px-6 py-3 rounded-full backdrop-blur-md border transition-all font-bold text-[10px] uppercase tracking-widest ${
                isSaved 
                  ? "bg-brand-accent/20 border-brand-accent text-brand-accent" 
                  : "bg-black/50 border-white/10 text-white/80 hover:text-brand-accent hover:border-brand-accent"
              }`}
            >
              {isSaved ? <><Check className="w-3.5 h-3.5" /> Saved</> : <><Heart className="w-3.5 h-3.5" /> {isSaving ? "Saving..." : "Save Recipe"}</>}
            </button>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-24 right-8 bg-red-500/90 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-lg border border-red-400/20 z-20"
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="absolute bottom-8 left-8 right-8">
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/20 border border-brand-accent/30 text-brand-accent text-[10px] font-black uppercase tracking-widest mb-4">
                <ChefHat className="w-3 h-3" /> Gourmet Masterpiece
             </div>
             <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-2 leading-tight">{recipe.name}</h2>
             <div className="flex flex-wrap items-center gap-6 mt-4">
                <div className="flex items-center gap-2 text-white/40 font-bold uppercase tracking-widest text-[11px]">
                  <Globe className="w-4 h-4 text-brand-secondary" /> {recipe.cuisine}
                </div>
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/20">
                   <Sparkles className="w-3 h-3 text-brand-accent" />
                   <span className="text-[9px] font-black uppercase tracking-widest text-brand-accent">98% Taste Match</span>
                </div>
                <button 
                   onClick={() => setIsCooking(true)}
                   className="flex items-center gap-2 text-brand-accent font-black uppercase tracking-widest text-[11px] group"
                >
                   <Play className="w-4 h-4 fill-brand-accent" /> Start Cooking
                </button>

                {onRemix && (
                  <button 
                    onClick={() => onRemix(recipe)}
                    className="flex items-center gap-2 text-brand-secondary font-black uppercase tracking-widest text-[11px] group ml-4 pl-4 border-l border-white/10 hover:text-white transition-colors"
                  >
                    <RefreshCcw className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-500" /> AI Remix
                  </button>
                )}
             </div>
          </div>
        </div>

        <div className="p-8 md:p-12">
          {onRemix && (
            <div className="mb-12 p-1 rounded-2xl bg-white/5 border border-white/10 flex items-center">
              <div className="flex-1 px-6">
                <p className="text-[10px] font-black uppercase tracking-widest text-white/40">Love this base but want a twist?</p>
              </div>
              <button 
                onClick={() => onRemix(recipe)}
                className="px-8 py-4 rounded-xl bg-brand-secondary text-black text-[10px] font-black uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-2 shadow-lg shadow-brand-secondary/10"
              >
                <RefreshCcw className="w-4 h-4" /> Start AI Remix
              </button>
            </div>
          )}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-12">
              <div className="grid grid-cols-3 gap-8 py-8 mb-12 border-y border-white/5">
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-widest text-[#6B7280] font-bold">Time</p>
                  <p className="text-xl font-bold">{recipe.cookingTime}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-widest text-[#6B7280] font-bold">Calories</p>
                  <p className="text-xl font-bold">{recipe.calories}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-widest text-[#6B7280] font-bold">Skill</p>
                  <p className="text-xl font-bold">Pro AI</p>
                </div>
              </div>
            </div>
          {/* Content Sections */}
          <div className="lg:col-span-12 space-y-12">
            {/* Ingredients */}
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-widest text-white/40 mb-6 flex items-center gap-2">
                <Salad className="w-4 h-4 text-brand-accent" /> Ingredients
              </h4>
              <div className="flex flex-wrap gap-2">
                {recipe.ingredients.map((ing, i) => (
                  <motion.span 
                    key={ing}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="px-3 py-1.5 rounded-lg bg-brand-accent/10 border border-brand-accent/20 text-brand-accent text-[12px] font-medium"
                  >
                    {ing}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Instructions */}
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-widest text-white/40 mb-6 flex items-center gap-2">
                <Clock className="w-4 h-4 text-brand-secondary" /> Instructions
              </h4>
              <div className="space-y-4">
                {recipe.instructions.map((step, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors group"
                  >
                    <span className="w-6 h-6 rounded-lg bg-white/10 flex items-center justify-center text-[10px] font-black text-white/40 flex-shrink-0 group-hover:bg-brand-accent group-hover:text-black transition-colors">{i + 1}</span>
                    <span className="text-[13px] text-white/80 leading-relaxed pt-1">{step}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Tips & Variations */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-12 border-t border-white/5">
              {recipe.tips && recipe.tips.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-widest text-brand-accent mb-6 flex items-center gap-2">
                    <Info className="w-3.5 h-3.5" /> Chef Tips
                  </h4>
                  <ul className="space-y-3">
                    {recipe.tips.map((tip, i) => (
                      <li key={i} className="text-[13px] text-white/60 flex gap-3">
                        <div className="mt-1.5 w-1 h-1 rounded-full bg-brand-accent flex-shrink-0" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {recipe.variations && recipe.variations.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-widest text-brand-secondary mb-6 flex items-center gap-2">
                    <ChevronRight className="w-3.5 h-3.5" /> Variations
                  </h4>
                  <ul className="space-y-3">
                    {recipe.variations.map((v, i) => (
                      <li key={i} className="text-[13px] text-white/60 flex gap-3">
                        <div className="mt-1.5 w-1 h-1 rounded-full bg-brand-secondary flex-shrink-0" />
                        {v}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Nutrition Breakdown */}
            {recipe.nutrition && (
              <div className="pt-12 border-t border-white/5 relative">
                <h4 className="text-[11px] font-bold uppercase tracking-widest text-white/40 mb-8 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-brand-accent" /> Nutrition Breakdown (grams)
                </h4>
                
                <div className="flex flex-col md:flex-row items-center gap-12">
                  <div className="h-64 w-full md:w-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={nutritionData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {nutritionData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: '#1A1A1A', 
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '8px',
                            fontSize: '12px',
                            color: '#fff'
                          }}
                          itemStyle={{ color: '#fff' }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-2 gap-8 flex-1">
                    {nutritionData.map((n) => (
                      <div key={n.name} className="flex items-center gap-4 group">
                        <div className="w-2 h-8 rounded-full" style={{ backgroundColor: n.color }} />
                        <div>
                          <p className="text-[10px] uppercase tracking-widest text-[#6B7280] font-bold mb-1">{n.name}</p>
                          <p className="text-xl font-bold" style={{ color: n.color }}>{n.value}g</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  </section>
  );
}
