import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppState, CuisineType, DietType, MoodType, OccasionType, ChefPersonalityType, TasteDNA, Recipe } from '../types';
import { generateRecipe } from '../services/gemini';
import { db } from '../lib/firebase';
import { collection, addDoc, query, where, getDocs, serverTimestamp, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { useAuth } from './AuthContext';

interface RecipeContextType {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
  handleGenerate: (
    ingredients: string,
    cuisine: CuisineType,
    diet: DietType,
    mood: MoodType,
    occasion: OccasionType,
    personality: ChefPersonalityType,
    isChallengeMode: boolean,
    isWasteReduction: boolean
  ) => Promise<void>;
  saveRecipe: (recipe: Recipe) => Promise<void>;
  deleteRecipe: (id: string) => Promise<void>;
  savedRecipes: any[];
  isLoadingSaved: boolean;
  refreshSaved: () => Promise<void>;
}

const initialState: AppState = {
  ingredients: "",
  cuisine: "Italian",
  diet: "Normal",
  mood: "Normal",
  occasion: "Casual",
  personality: "Friendly Guide",
  isChallengeMode: false,
  isWasteReduction: false,
  isRemixMode: false,
  isGenerating: false,
  generatedRecipe: null,
  error: null,
  tasteDNA: {
    spiceLevel: 3,
    sweetness: 3,
    favoriteCuisines: ["Italian"],
    dislikedIngredients: []
  },
  subscriptionTier: "Free",
  generationsRemaining: 5,
  favoritesCount: 0,
  purchasedPacks: []
};

const RecipeContext = createContext<RecipeContextType | undefined>(undefined);

export function RecipeProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [state, setState] = useState<AppState>(initialState);
  const [savedRecipes, setSavedRecipes] = useState<any[]>([]);
  const [isLoadingSaved, setIsLoadingSaved] = useState(false);

  useEffect(() => {
    if (user) {
      refreshSaved();
    } else {
      setSavedRecipes([]);
    }
  }, [user]);

  const refreshSaved = async () => {
    if (!user) return;
    setIsLoadingSaved(true);
    try {
      const q = query(collection(db, 'saved_recipes'), where('userId', '==', user.uid));
      const querySnapshot = await getDocs(q);
      const recipes = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setSavedRecipes(recipes);
      setState(prev => ({ ...prev, favoritesCount: recipes.length }));
    } catch (error) {
      console.error("Error fetching recipes:", error);
    } finally {
      setIsLoadingSaved(false);
    }
  };

  const handleGenerate = async (
    ingredients: string,
    cuisine: CuisineType,
    diet: DietType,
    mood: MoodType,
    occasion: OccasionType,
    personality: ChefPersonalityType,
    isChallengeMode: boolean,
    isWasteReduction: boolean
  ) => {
    setState(prev => ({ ...prev, isGenerating: true, error: null }));
    try {
      const recipe = await generateRecipe(
        ingredients,
        cuisine,
        diet,
        mood,
        occasion,
        personality,
        isChallengeMode,
        isWasteReduction,
        state.tasteDNA,
        state.isRemixMode,
        state.remixBaseRecipe ? `${state.remixBaseRecipe.name}: ${state.remixBaseRecipe.ingredients.join(", ")}` : undefined
      );

      setState(prev => ({
        ...prev,
        isGenerating: false,
        isRemixMode: false,
        remixBaseRecipe: undefined,
        generatedRecipe: recipe,
        ingredients,
        cuisine,
        diet,
        mood,
        occasion,
        personality,
        isChallengeMode,
        isWasteReduction
      }));
    } catch (err) {
      setState(prev => ({
        ...prev,
        isGenerating: false,
        error: "Generation failed. Please try again."
      }));
    }
  };

  const saveRecipe = async (recipe: Recipe) => {
    if (!user) return;
    try {
      await addDoc(collection(db, 'saved_recipes'), {
        ...recipe,
        userId: user.uid,
        createdAt: serverTimestamp()
      });
      await refreshSaved();
    } catch (error) {
      console.error("Error saving recipe:", error);
    }
  };

  const deleteRecipe = async (id: string) => {
    if (!user) return;
    try {
      await deleteDoc(doc(db, 'saved_recipes', id));
      await refreshSaved();
    } catch (error) {
      console.error("Error deleting recipe:", error);
    }
  };

  return (
    <RecipeContext.Provider value={{
      state,
      setState,
      handleGenerate,
      saveRecipe,
      deleteRecipe,
      savedRecipes,
      isLoadingSaved,
      refreshSaved
    }}>
      {children}
    </RecipeContext.Provider>
  );
}

export function useRecipes() {
  const context = useContext(RecipeContext);
  if (!context) throw new Error('useRecipes must be used within RecipeProvider');
  return context;
}
