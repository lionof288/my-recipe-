/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import RecipeInput from './components/RecipeInput';
import RecipeResult from './components/RecipeResult';
import LoadingOrb from './components/LoadingOrb';
import Showcase from './components/Showcase';
import Features from './components/Features';
import Footer from './components/Footer';
import MealPlanner from './components/MealPlanner';
import RecipeLibrary from './components/RecipeLibrary';
import { AppState, CuisineType, DietType, Recipe, MoodType, OccasionType, ChefPersonalityType } from './types';
import { generateRecipe } from './services/gemini';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, ChefHat, Calendar, Bookmark } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'recipe' | 'mealPlan' | 'library'>('recipe');
  const [state, setState] = useState<AppState>({
    ingredients: "",
    cuisine: "Italian",
    diet: "Normal",
    mood: "Normal",
    occasion: "Casual",
    personality: "Friendly Guide",
    isChallengeMode: false,
    isGenerating: false,
    generatedRecipe: null,
    error: null
  });

  const resultRef = useRef<HTMLDivElement>(null);

  const handleCookAgain = (recipe: Recipe) => {
    setState(prev => ({
      ...prev,
      generatedRecipe: recipe,
      ingredients: recipe.ingredients.join(", "),
      cuisine: recipe.cuisine as CuisineType,
    }));
    setActiveTab('recipe');
    
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleGenerate = async (
    ingredients: string, 
    cuisine: CuisineType, 
    diet: DietType, 
    mood: MoodType,
    occasion: OccasionType,
    personality: ChefPersonalityType,
    isChallengeMode: boolean
  ) => {
    setState(prev => ({ ...prev, isGenerating: true, error: null }));
    
    try {
      const recipe = await generateRecipe(ingredients, cuisine, diet, mood, occasion, personality, isChallengeMode);
      
      setState(prev => ({ 
        ...prev, 
        isGenerating: false, 
        generatedRecipe: recipe,
        ingredients,
        cuisine,
        diet,
        mood,
        occasion,
        personality,
        isChallengeMode
      }));
      
      // Smooth scroll to result
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err) {
      console.error(err);
      setState(prev => ({ 
        ...prev, 
        isGenerating: false, 
        error: "Failed to generate recipe. Please try again with different inputs." 
      }));
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg text-white selection:bg-brand-accent selection:text-brand-bg">
      <Header />
      
      <main>
        <Hero />
        
        <div id="app-main" className="max-w-4xl mx-auto px-6 mt-12 mb-24">
          <div className="flex p-1 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/5 mb-12">
            <button 
              onClick={() => setActiveTab('recipe')}
              className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${activeTab === 'recipe' ? 'bg-brand-accent text-black shadow-lg shadow-brand-accent/20' : 'text-white/40 hover:text-white hover:bg-white/5'}`}
            >
              <ChefHat className="w-4 h-4" /> Recipe
            </button>
            <button 
              onClick={() => setActiveTab('mealPlan')}
              className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${activeTab === 'mealPlan' ? 'bg-brand-accent text-black shadow-lg shadow-brand-accent/20' : 'text-white/40 hover:text-white hover:bg-white/5'}`}
            >
              <Calendar className="w-4 h-4" /> Planner
            </button>
            <button 
              onClick={() => setActiveTab('library')}
              className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${activeTab === 'library' ? 'bg-brand-accent text-black shadow-lg shadow-brand-accent/20' : 'text-white/40 hover:text-white hover:bg-white/5'}`}
            >
              <Bookmark className="w-4 h-4" /> Vault
            </button>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'recipe' ? (
              <motion.div
                key="recipe-tab"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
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
                      <RecipeResult recipe={state.generatedRecipe} />
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ) : activeTab === 'mealPlan' ? (
              <motion.div
                key="mealplan-tab"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="py-12"
              >
                <div className="text-center mb-16">
                  <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 tracking-tight">Smart <span className="text-brand-accent">Meal Planner.</span></h2>
                  <p className="text-white/40">Architect your full week of wellness with AI-driven nutrition.</p>
                </div>
                <MealPlanner />
              </motion.div>
            ) : (
              <motion.div
                key="library-tab"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="py-12"
              >
                <div className="text-center mb-16">
                  <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 tracking-tight">Your <span className="text-brand-accent">Culinary Vault.</span></h2>
                  <p className="text-white/40">Your collection of saved gourmet experiences and masterfully crafted recipes.</p>
                </div>
                <RecipeLibrary onCookAgain={handleCookAgain} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <Showcase />
        <Features />
      </main>

      <Footer />

      <AnimatePresence>
        {state.isGenerating && <LoadingOrb />}
      </AnimatePresence>

      {/* Decorative Gradients */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full h-[50vh] bg-gradient-to-t from-brand-accent/5 to-transparent pointer-events-none -z-10" />
    </div>
  );
}
