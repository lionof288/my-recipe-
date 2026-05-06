import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { TasteDNA, CuisineType } from "../types";
import { Flame, Candy, Ban, Heart, Save, Check, RefreshCcw } from "lucide-react";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../lib/firebase";
import { useAuth } from "../contexts/AuthContext";

interface Props {
  onUpdate: (dna: TasteDNA) => void;
}

export default function TasteDNAProfile({ onUpdate }: Props) {
  const { user } = useAuth();
  const [dna, setDna] = useState<TasteDNA>({
    spiceLevel: 3,
    sweetness: 3,
    favoriteCuisines: ["Italian"],
    dislikedIngredients: []
  });
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [newDislike, setNewDislike] = useState("");

  useEffect(() => {
    const fetchDNA = async () => {
      if (!user) return;
      const docRef = doc(db, "tasteDNA", user.uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data() as TasteDNA;
        setDna(data);
        onUpdate(data);
      }
    };
    fetchDNA();
  }, [user]);

  const handleSave = async () => {
    if (!user) return;
    setIsSaving(true);
    try {
      await setDoc(doc(db, "tasteDNA", user.uid), dna);
      onUpdate(dna);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (error) {
      console.error("Error saving Taste DNA:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const cuisines: CuisineType[] = ["Italian", "Japanese", "Mexican", "Indian", "French", "Chinese", "Thai", "Pakistani", "Turkish", "Mediterranean", "American"];

  const toggleCuisine = (c: CuisineType) => {
    setDna(prev => ({
      ...prev,
      favoriteCuisines: prev.favoriteCuisines.includes(c)
        ? prev.favoriteCuisines.filter(x => x !== c)
        : [...prev.favoriteCuisines, c]
    }));
  };

  const addDislike = () => {
    if (newDislike.trim() && !dna.dislikedIngredients.includes(newDislike.trim().toLowerCase())) {
      setDna(prev => ({
        ...prev,
        dislikedIngredients: [...prev.dislikedIngredients, newDislike.trim().toLowerCase()]
      }));
      setNewDislike("");
    }
  };

  const removeDislike = (item: string) => {
    setDna(prev => ({
      ...prev,
      dislikedIngredients: prev.dislikedIngredients.filter(x => x !== item)
    }));
  };

  return (
    <div className="glass p-8 md:p-12 space-y-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h3 className="text-2xl font-display font-bold mb-2">Taste DNA <span className="text-brand-accent">Profile</span></h3>
          <p className="text-white/40 text-sm">Fine-tune your personal flavor algorithm for hyper-personalized recipes.</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className={`flex items-center gap-2 px-8 py-3 rounded-xl font-bold uppercase tracking-widest text-[10px] transition-all ${
            saved 
              ? "bg-green-500 text-white" 
              : "bg-brand-accent text-black shadow-lg shadow-brand-accent/20 hover:scale-105"
          }`}
        >
          {isSaving ? <RefreshCcw className="w-4 h-4 animate-spin" /> : saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          {saved ? "Synchronized" : "Sync Profile"}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Spice & Sweet */}
        <div className="space-y-10">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-black uppercase tracking-widest text-white/60 flex items-center gap-3">
                <Flame className="w-4 h-4 text-brand-secondary" /> Spice Tolerance
              </label>
              <span className="text-xl font-bold text-brand-secondary">{dna.spiceLevel}</span>
            </div>
            <input 
              type="range" min="1" max="5" 
              value={dna.spiceLevel} 
              onChange={e => setDna(prev => ({ ...prev, spiceLevel: parseInt(e.target.value) }))}
              className="w-full h-1.5 bg-white/5 rounded-full appearance-none cursor-pointer accent-brand-secondary"
            />
            <div className="flex justify-between text-[10px] font-bold text-white/20 uppercase tracking-widest">
              <span>Mild</span>
              <span>Extreme</span>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-black uppercase tracking-widest text-white/60 flex items-center gap-3">
                <Candy className="w-4 h-4 text-brand-accent" /> Sweetness Preference
              </label>
              <span className="text-xl font-bold text-brand-accent">{dna.sweetness}</span>
            </div>
            <input 
              type="range" min="1" max="5" 
              value={dna.sweetness} 
              onChange={e => setDna(prev => ({ ...prev, sweetness: parseInt(e.target.value) }))}
              className="w-full h-1.5 bg-white/5 rounded-full appearance-none cursor-pointer accent-brand-accent"
            />
            <div className="flex justify-between text-[10px] font-bold text-white/20 uppercase tracking-widest">
              <span>Savory</span>
              <span>Extremely Sweet</span>
            </div>
          </div>
        </div>

        {/* Favorite Cuisines */}
        <div className="space-y-6">
          <label className="text-[11px] font-black uppercase tracking-widest text-white/60 flex items-center gap-3">
            <Heart className="w-4 h-4 text-red-400" /> Favorite Cuisines
          </label>
          <div className="flex flex-wrap gap-2">
            {cuisines.map(c => (
              <button
                key={c}
                onClick={() => toggleCuisine(c)}
                className={`px-4 py-2 rounded-lg border text-[10px] font-bold uppercase tracking-widest transition-all ${
                  dna.favoriteCuisines.includes(c)
                    ? "bg-brand-accent/10 border-brand-accent text-white"
                    : "bg-white/5 border-white/5 text-white/40 hover:bg-white/10"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Disliked Ingredients */}
      <div className="pt-10 border-t border-white/5 space-y-6">
        <label className="text-[11px] font-black uppercase tracking-widest text-white/60 flex items-center gap-3">
          <Ban className="w-4 h-4 text-[#9CA3AF]" /> Restricted Ingredients
        </label>
        <div className="flex flex-wrap gap-3">
          {dna.dislikedIngredients.map(item => (
            <motion.div 
              key={item}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-white/60"
            >
              {item}
              <button onClick={() => removeDislike(item)} className="text-white/20 hover:text-white transition-colors">&times;</button>
            </motion.div>
          ))}
          <div className="flex gap-2">
            <input 
              type="text" 
              placeholder="e.g. Cilantro, Mushroom"
              value={newDislike}
              onChange={e => setNewDislike(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && addDislike()}
              className="bg-white/5 border border-white/10 rounded-lg px-4 py-1.5 text-xs text-white placeholder:text-white/20 focus:outline-none focus:border-brand-accent/30"
            />
            <button 
              onClick={addDislike}
              className="px-4 py-1.5 rounded-lg bg-white/10 text-[10px] font-bold uppercase tracking-widest hover:bg-white/20 transition-all"
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
