import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, Sparkles, Loader2, Save, ChevronRight, Apple, Clock, Flame } from "lucide-react";
import { WeeklyMealPlan, CuisineType, DietType } from "../types";
import { generateWeeklyMealPlan } from "../services/gemini";
import { useAuth } from "../contexts/AuthContext";
import { db } from "../lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { handleFirestoreError, OperationType } from "../lib/firestoreUtils";

export default function MealPlanner() {
  const { user, login } = useAuth();
  const [cuisine, setCuisine] = useState<CuisineType>("Mediterranean");
  const [diet, setDiet] = useState<DietType>("Normal");
  const [preferences, setPreferences] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [mealPlan, setMealPlan] = useState<WeeklyMealPlan | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    setIsSaved(false);
    try {
      const plan = await generateWeeklyMealPlan(cuisine, diet, preferences);
      setMealPlan(plan);
    } catch (error) {
      console.error("Meal plan generation failed:", error);
      alert("Failed to generate meal plan. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    if (!user) {
      login();
      return;
    }
    if (!mealPlan) return;

    setIsSaving(true);
    setError(null);
    const path = "mealPlans";
    try {
      await addDoc(collection(db, path), {
        ...mealPlan,
        userId: user.uid,
        createdAt: serverTimestamp(),
      });
      setIsSaved(true);
    } catch (err) {
      console.error("Meal plan save error:", err);
      setError("Failed to save meal plan.");
      handleFirestoreError(err, OperationType.WRITE, path);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-12">
      <motion.form 
        onSubmit={handleGenerate}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass p-8 space-y-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <label className="block text-[11px] font-semibold uppercase tracking-widest text-white/40">Cuisine Style</label>
            <select 
              value={cuisine}
              onChange={(e) => setCuisine(e.target.value as CuisineType)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-accent transition-colors appearance-none cursor-pointer"
            >
              {["Italian", "Japanese", "Mexican", "Indian", "French", "Chinese", "Thai", "Mediterranean", "American"].map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="space-y-4">
            <label className="block text-[11px] font-semibold uppercase tracking-widest text-white/40">Dietary Goal</label>
            <select 
              value={diet}
              onChange={(e) => setDiet(e.target.value as DietType)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-accent transition-colors appearance-none cursor-pointer"
            >
              {["Normal", "Vegetarian", "Vegan", "Keto", "Paleo", "Low-Carb"].map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-4">
          <label className="block text-[11px] font-semibold uppercase tracking-widest text-white/40">Additional Preferences</label>
          <textarea 
            value={preferences}
            onChange={(e) => setPreferences(e.target.value)}
            placeholder="e.g., Easy breakfast, high protein dinners, no seafood..."
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-brand-accent transition-colors min-h-[100px] resize-none"
          />
        </div>

        <button 
          disabled={isGenerating}
          className="btn-primary w-full glow-accent py-4 font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Architecting Weekly Plan...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" /> Generate Smart Meal Plan
            </>
          )}
        </button>
      </motion.form>

      <AnimatePresence>
        {mealPlan && (
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="space-y-8"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-3xl font-display font-bold">{mealPlan.name}</h3>
                <p className="text-white/40 text-sm mt-1">Starting {mealPlan.weekStarting}</p>
              </div>
              <button 
                onClick={handleSave}
                disabled={isSaving || isSaved}
                className={`btn-secondary flex items-center gap-2 px-6 ${isSaved ? "bg-brand-accent/20 border-brand-accent text-brand-accent" : ""}`}
              >
                {isSaved ? "Saved to Library" : isSaving ? "Saving..." : <><Save className="w-4 h-4" /> Save Plan</>}
              </button>
            </div>
            
            {error && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-right text-red-400 text-[10px] font-bold uppercase tracking-widest mt-2"
              >
                {error}
              </motion.div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {mealPlan.days.map((day, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass p-6 border-white/5 hover:border-brand-accent/20 transition-colors group"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-bold uppercase tracking-widest text-brand-accent bg-brand-accent/10 px-3 py-1 rounded-full">{day.day}</span>
                    <div className="flex items-center gap-1.5 text-white/40">
                      <Flame className="w-3.5 h-3.5" />
                      <span className="text-[10px] font-bold">{day.totalCalories} kcal</span>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-2">
                       <p className="text-[9px] font-bold uppercase tracking-widest text-[#6B7280]">Breakfast</p>
                       <p className="text-sm font-semibold text-white/90 group-hover:text-white transition-colors">{day.breakfast.name}</p>
                    </div>
                    <div className="space-y-2">
                       <p className="text-[9px] font-bold uppercase tracking-widest text-[#6B7280]">Lunch</p>
                       <p className="text-sm font-semibold text-white/90 group-hover:text-white transition-colors">{day.lunch.name}</p>
                    </div>
                    <div className="space-y-2">
                       <p className="text-[9px] font-bold uppercase tracking-widest text-[#6B7280]">Dinner</p>
                       <p className="text-sm font-semibold text-white/90 group-hover:text-white transition-colors">{day.dinner.name}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
