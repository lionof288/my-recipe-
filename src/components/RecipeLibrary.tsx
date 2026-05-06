import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { collection, query, where, orderBy, getDocs, deleteDoc, doc, onSnapshot } from "firebase/firestore";
import { db } from "../lib/firebase";
import { useAuth } from "../contexts/AuthContext";
import { Recipe } from "../types";
import { ChefHat, Clock, Flame, Trash2, ExternalLink, Loader2, Bookmark, AlertCircle } from "lucide-react";
import { handleFirestoreError, OperationType } from "../lib/firestoreUtils";

interface Props {
  onCookAgain: (recipe: Recipe) => void;
}

export default function RecipeLibrary({ onCookAgain }: Props) {
  const { user, login } = useAuth();
  const [recipes, setRecipes] = useState<(Recipe & { id: string })[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    setLoading(true);
    const path = "recipes";
    const q = query(
      collection(db, path),
      where("userId", "==", user.uid),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedRecipes = snapshot.docs.map(doc => ({
        ...(doc.data() as Recipe),
        id: doc.id
      }));
      setRecipes(fetchedRecipes);
      setLoading(false);
      setError(null);
    }, (err) => {
      console.error("Error fetching recipes:", err);
      // If index is missing, try a simpler query without order
      if (err.message.includes("index")) {
        const simpleQ = query(
          collection(db, path),
          where("userId", "==", user.uid)
        );
        onSnapshot(simpleQ, (snapshot) => {
          const fetchedRecipes = snapshot.docs.map(doc => ({
            ...(doc.data() as Recipe),
            id: doc.id
          }));
          setRecipes(fetchedRecipes);
          setLoading(false);
          setError(null);
        });
      } else {
        setError("Could not load your recipe library.");
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [user]);

  const handleDelete = async (e: React.MouseEvent, recipeId: string) => {
    e.stopPropagation();
    if (!confirm("Are you sure you want to remove this recipe from your library?")) return;

    try {
      await deleteDoc(doc(db, "recipes", recipeId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `recipes/${recipeId}`);
    }
  };

  if (!user) {
    return (
      <div className="text-center py-24 glass">
        <Bookmark className="w-12 h-12 text-brand-accent/20 mx-auto mb-6" />
        <h3 className="text-2xl font-display font-bold mb-4">Your Culinary Vault</h3>
        <p className="text-white/40 mb-8 max-w-md mx-auto">Sign in to save recipes, track your progress, and access your personal cookbook anywhere.</p>
        <button onClick={login} className="btn-primary px-8">Sign In to Continue</button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <Loader2 className="w-8 h-8 text-brand-accent animate-spin mb-4" />
        <p className="text-white/40 text-sm font-bold uppercase tracking-widest">Opening your vault...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-24 glass border-red-500/20">
        <AlertCircle className="w-12 h-12 text-red-500/20 mx-auto mb-6" />
        <h3 className="text-2xl font-display font-bold mb-2">Access Denied</h3>
        <p className="text-white/40">{error}</p>
      </div>
    );
  }

  if (recipes.length === 0) {
    return (
      <div className="text-center py-24 glass border-dashed">
        <ChefHat className="w-12 h-12 text-brand-accent/20 mx-auto mb-6" />
        <h3 className="text-2xl font-display font-bold mb-2">Vault is Empty</h3>
        <p className="text-white/40">Your saved gourmet experiences will appear here.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <AnimatePresence>
        {recipes.map((recipe, idx) => (
          <motion.div
            key={recipe.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ delay: idx * 0.05 }}
            className="glass group hover:border-brand-accent/30 transition-all cursor-pointer overflow-hidden flex flex-col"
            onClick={() => onCookAgain(recipe)}
          >
            <div className="p-6 flex-1">
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#6B7280]">{recipe.cuisine}</span>
                <button 
                  onClick={(e) => handleDelete(e, recipe.id)}
                  className="p-2 text-white/20 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              
              <h4 className="text-xl font-display font-bold mb-4 group-hover:text-brand-accent transition-colors">{recipe.name}</h4>
              
              <div className="flex items-center gap-4 text-[11px] font-bold text-white/40 uppercase tracking-widest">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-brand-accent" />
                  {recipe.cookingTime}
                </div>
                <div className="flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-brand-secondary" />
                  {recipe.calories} kcal
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-white/5 border-t border-white/5 flex items-center justify-between group-hover:bg-brand-accent transition-colors">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 group-hover:text-brand-bg transition-colors">Cook Again</span>
              <ExternalLink className="w-3.5 h-3.5 text-white/20 group-hover:text-brand-bg transition-colors" />
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
