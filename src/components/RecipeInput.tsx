import { motion, AnimatePresence } from "motion/react";
import React, { useState } from "react";
import { SubscriptionTier, CuisineType, DietType, MoodType, OccasionType, ChefPersonalityType } from "../types";
import { Search, ChefHat, Salad, Flame, ChevronDown, Camera, Mic, MicOff, Smile, Zap, Heart, CloudRain, Star, Leaf, PartyPopper, Wine, Users, Timer, Coffee, Trophy, UserCircle, MessageSquare, Award, Sparkles, Trash2, Clock, ZapOff, Crown } from "lucide-react";
import FridgeScanner from "./FridgeScanner";

interface Props {
  onGenerate: (
    ingredients: string, 
    cuisine: CuisineType, 
    diet: DietType, 
    mood: MoodType, 
    occasion: OccasionType, 
    personality: ChefPersonalityType, 
    isChallenge: boolean,
    isWasteReduction: boolean
  ) => void;
  isGenerating: boolean;
}

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export default function RecipeInput({ onGenerate, isGenerating }: Props) {
  const [ingredients, setIngredients] = useState("");
  const [cuisine, setCuisine] = useState<CuisineType>("Italian");
  const [diet, setDiet] = useState<DietType>("Normal");
  const [mood, setMood] = useState<MoodType>("Normal");
  const [occasion, setOccasion] = useState<OccasionType>("Casual");
  const [personality, setPersonality] = useState<ChefPersonalityType>("Friendly Guide");
  const [isChallenge, setIsChallenge] = useState(false);
  const [isWasteReduction, setIsWasteReduction] = useState(false);
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const recognitionRef = React.useRef<any>(null);

  const [timeContext, setTimeContext] = useState<{ label: string; icon: any }>({ label: "Ready to cook?", icon: ChefHat });

  React.useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 11) setTimeContext({ label: "Morning Breakfast?", icon: Coffee });
    else if (hour < 16) setTimeContext({ label: "Quick Lunch?", icon: Timer });
    else if (hour < 21) setTimeContext({ label: "Dinner Plans?", icon: Flame });
    else setTimeContext({ label: "Midnight Snack?", icon: Star });
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;

      recognitionRef.current.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0])
          .map((result: any) => result.transcript)
          .join('');
        
        setIngredients(transcript);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error("Speech recognition error:", event.error);
        setIsListening(false);
      };
    }
  }, []);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      if (!recognitionRef.current) {
        alert("Speech recognition is not supported in your browser.");
        return;
      }
      setIsListening(true);
      recognitionRef.current.start();
    }
  };

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (ingredients.trim()) {
      onGenerate(ingredients, cuisine, diet, mood, occasion, personality, isChallenge, isWasteReduction);
    }
  };

  const handleJustDecide = () => {
    // Pick random values to overcome decision fatigue
    const cuisines: CuisineType[] = ["Italian", "Japanese", "Mexican", "Indian", "French", "Chinese", "Mediterranean", "Thai", "Pakistani"];
    const diets: DietType[] = ["Normal", "Vegan", "Vegetarian", "High-Protein", "Keto"];
    const moods: MoodType[] = ["Energetic", "Comfort", "Light", "Celebratory", "Normal"];
    
    // Random ingredients if empty
    const staples = [
      "Chicken, Garlic, Tomato, Pasta",
      "Salmon, Asparagus, Lemon, Rice",
      "Beef, Broccoli, Soy Sauce, Ginger",
      "Tofu, Spinach, Coconut Milk, Curry Powder",
      "Eggs, Cheese, Bell Peppers, Mushrooms",
      "Chickpeas, Cucumber, Olive Oil, Feta",
      "Prawns, Chili, Lime, Cilantro",
      "Lentils, Carrots, Onion, Cumin"
    ];

    const randomCuisine = cuisines[Math.floor(Math.random() * cuisines.length)];
    const randomDiet = diets[Math.floor(Math.random() * diets.length)];
    const randomMood = moods[Math.floor(Math.random() * moods.length)];
    const randomIngredients = ingredients.trim() || staples[Math.floor(Math.random() * staples.length)];
    
    // Update local state for visual feedback
    if (!ingredients.trim()) {
      setIngredients(randomIngredients);
    }
    setCuisine(randomCuisine);
    setDiet(randomDiet);
    setMood(randomMood);
    
    // Trigger generation
    onGenerate(randomIngredients, randomCuisine, randomDiet, randomMood, occasion, personality, isChallenge, isWasteReduction);
  };

  const handleDetectedIngredients = (detected: string[]) => {
    const existingIngredientsList = ingredients.split(',').map(i => i.trim()).filter(Boolean);
    const newList = [...new Set([...existingIngredientsList, ...detected])];
    setIngredients(newList.join(', '));
    setIsScannerOpen(false);
  };

  return (
    <section id="generate" className="py-24 max-w-4xl mx-auto px-6">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6 text-brand-accent">
          <timeContext.icon className="w-4 h-4" />
          <span className="text-[11px] font-black uppercase tracking-widest">{timeContext.label}</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">What's In Your Kitchen?</h2>
        <p className="text-white/40">Enter your ingredients or use the scanner to detect them automatically.</p>
      </div>

      <div className="max-w-2xl mx-auto mb-12 flex justify-center">
        <button
          onClick={handleJustDecide}
          disabled={isGenerating}
          className="group flex items-center gap-4 px-8 py-5 rounded-[24px] bg-white/5 border border-white/5 hover:bg-brand-accent hover:border-brand-accent transition-all active:scale-95 disabled:opacity-30"
        >
          <div className="w-12 h-12 rounded-2xl bg-brand-accent/20 flex items-center justify-center group-hover:bg-black/20 transition-colors">
            <ZapOff className="w-6 h-6 text-brand-accent group-hover:text-black" />
          </div>
          <div className="text-left">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-accent group-hover:text-black">Decision Fatigue?</p>
            <p className="text-sm font-bold text-white group-hover:text-black">Just Decide for Me</p>
          </div>
          <Sparkles className="w-5 h-5 ml-4 opacity-40 group-hover:opacity-100 transition-opacity" />
        </button>
      </div>

      <motion.form 
        onSubmit={handleSubmit}
        className="glass p-8 md:p-12 space-y-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="block text-[11px] font-semibold uppercase tracking-widest text-[#6B7280] flex items-center gap-2">
              <Search className="w-3 h-3" /> Ingredients
            </label>
            <div className="flex gap-2">
              <button 
                type="button"
                onClick={toggleListening}
                className={`text-[11px] font-bold uppercase tracking-widest transition-colors flex items-center gap-1.5 px-3 py-1.5 rounded-lg border ${
                  isListening 
                    ? "bg-red-500/20 border-red-500/40 text-red-400" 
                    : "bg-brand-accent/10 border-brand-accent text-brand-accent hover:text-white"
                }`}
                title={isListening ? "Stop Listening" : "Voice Input"}
              >
                {isListening ? <MicOff className="w-3.5 h-3.5 animate-pulse" /> : <Mic className="w-3.5 h-3.5" />}
                {isListening ? "Listening..." : "Voice"}
              </button>
              <button 
                type="button"
                onClick={() => setIsScannerOpen(true)}
                className="text-[11px] font-bold uppercase tracking-widest text-brand-accent hover:text-white transition-colors flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-accent/10 border border-brand-accent/20"
              >
                <Camera className="w-3.5 h-3.5" /> Fridge Scanner
              </button>
            </div>
          </div>
          <textarea
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            placeholder="chicken, rice, garlic, lemon..."
            className="input-field min-h-[100px] resize-none text-sm placeholder:text-white/20"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <label className="block text-[11px] font-semibold uppercase tracking-widest text-[#6B7280] flex items-center gap-2">
              <ChefHat className="w-3 h-3" /> Cuisine
            </label>
            <div className="relative">
              <select 
                value={cuisine}
                onChange={(e) => setCuisine(e.target.value as CuisineType)}
                className="input-field appearance-none cursor-pointer pr-10 text-sm"
              >
                {["Italian", "Mexican", "American", "Chinese", "Japanese", "Indian", "French", "Thai", "Pakistani", "Turkish", "Mediterranean"].map(c => (
                  <option key={c} value={c} className="bg-brand-bg">
                    {c}
                  </option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-40">
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <label className="block text-[11px] font-semibold uppercase tracking-widest text-[#6B7280] flex items-center gap-2">
              <Salad className="w-3 h-3" /> Diet
            </label>
            <div className="relative">
              <select 
                value={diet}
                onChange={(e) => setDiet(e.target.value as DietType)}
                className="input-field appearance-none cursor-pointer pr-10 text-sm"
              >
                {["Normal", "Vegan", "Vegetarian", "Keto", "Paleo", "Gluten-Free", "High-Protein"].map(d => (
                  <option key={d} value={d} className="bg-brand-bg">{d}</option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-40">
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>

        {/* Mood Selector */}
        <div className="space-y-6">
          <label className="block text-[11px] font-semibold uppercase tracking-widest text-[#6B7280] flex items-center gap-2">
            <Smile className="w-3 h-3" /> How are you feeling?
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { id: 'Normal', label: 'Indifferent', icon: Smile, color: 'text-white/40' },
              { id: 'Energetic', label: 'Energetic', icon: Zap, color: 'text-yellow-400' },
              { id: 'Comfort', label: 'Comfort', icon: Heart, color: 'text-red-400' },
              { id: 'Stressed', label: 'Stressed', icon: CloudRain, color: 'text-blue-400' },
              { id: 'Celebratory', label: 'Celebratory', icon: Star, color: 'text-purple-400' },
              { id: 'Light', label: 'Feeling Light', icon: Leaf, color: 'text-green-400' }
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMood(m.id as MoodType)}
                className={`flex flex-col items-center justify-center gap-3 p-4 rounded-xl border transition-all ${
                  mood === m.id 
                    ? "bg-brand-accent/10 border-brand-accent text-white shadow-lg shadow-brand-accent/5Scale" 
                    : "bg-white/5 border-white/5 text-white/40 hover:bg-white/10 hover:border-white/10"
                }`}
              >
                <m.icon className={`w-5 h-5 ${mood === m.id ? m.color : 'text-current'}`} />
                <span className="text-[10px] font-bold uppercase tracking-tight">{m.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Occasion & Personality Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <label className="block text-[11px] font-semibold uppercase tracking-widest text-[#6B7280] flex items-center gap-2">
              <Users className="w-3 h-3" /> Occasion
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'Casual', label: 'Casual', icon: Coffee },
                { id: 'Party', label: 'Party', icon: PartyPopper },
                { id: 'Date Night', label: 'Date Night', icon: Wine },
                { id: 'Family Dinner', label: 'Family', icon: Users },
                { id: 'Quick Lunch', label: 'Quick', icon: Timer },
                { id: 'Midnight Snack', label: 'Midnight', icon: Flame }
              ].map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setOccasion(o.id as OccasionType)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-[10px] font-bold uppercase tracking-widest transition-all ${
                    occasion === o.id 
                      ? "bg-brand-secondary/10 border-brand-secondary text-white" 
                      : "bg-white/5 border-white/5 text-white/40 hover:bg-white/10"
                  }`}
                >
                  <o.icon className="w-3.5 h-3.5" />
                  {o.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <label className="block text-[11px] font-semibold uppercase tracking-widest text-[#6B7280] flex items-center gap-2">
              <UserCircle className="w-3 h-3" /> Chef Personality
            </label>
            <div className="space-y-2">
              {[
                { id: 'Strict Chef', label: 'Strict Executive Chef', icon: Award, desc: 'Precise & Professional' },
                { id: 'Friendly Guide', label: 'Friendly Home Guide', icon: MessageSquare, desc: 'Encouraging & Simple' },
                { id: 'Funny Chef', label: 'The Witty Cook', icon: Smile, desc: 'Puns & Entertainment' }
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPersonality(p.id as ChefPersonalityType)}
                  className={`w-full flex items-center justify-between px-5 py-4 rounded-xl border transition-all ${
                    personality === p.id 
                      ? "bg-brand-accent/10 border-brand-accent text-white" 
                      : "bg-white/5 border-white/5 text-white/40 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <p.icon className="w-5 h-5" />
                    <div className="text-left">
                      <p className="text-[10px] font-black uppercase tracking-widest">{p.label}</p>
                      <p className="text-[9px] opacity-60 italic">{p.desc}</p>
                    </div>
                  </div>
                  {personality === p.id && <div className="w-2 h-2 rounded-full bg-brand-accent" />}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Toggles Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Challenge Mode Toggle */}
          <div 
            onClick={() => setIsChallenge(!isChallenge)}
            className={`p-6 rounded-2xl border cursor-pointer transition-all flex items-center justify-between group ${
              isChallenge 
                ? "bg-yellow-500/10 border-yellow-500/30 ring-1 ring-yellow-500/20" 
                : "bg-white/5 border-white/5 hover:bg-white/10"
            }`}
          >
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${isChallenge ? "bg-yellow-500 text-black shadow-lg shadow-yellow-500/40" : "bg-white/5 text-white/40"}`}>
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <h4 className={`text-[11px] font-black uppercase tracking-widest ${isChallenge ? "text-yellow-500" : "text-white/90"}`}>Challenge Mode</h4>
                <p className="text-[9px] text-white/40 mt-0.5">3 main ingredients only</p>
              </div>
            </div>
            <div className={`w-10 h-6 rounded-full p-1 transition-colors ${isChallenge ? "bg-yellow-500" : "bg-white/10"}`}>
              <motion.div 
                animate={{ x: isChallenge ? 16 : 0 }}
                className="w-4 h-4 rounded-full bg-white shadow-md"
              />
            </div>
          </div>

          {/* Anti-Waste AI Toggle */}
          <div 
            onClick={() => setIsWasteReduction(!isWasteReduction)}
            className={`p-6 rounded-2xl border cursor-pointer transition-all flex items-center justify-between group ${
              isWasteReduction 
                ? "bg-green-500/10 border-green-500/30 ring-1 ring-green-500/20" 
                : "bg-white/5 border-white/5 hover:bg-white/10"
            }`}
          >
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${isWasteReduction ? "bg-green-500 text-black shadow-lg shadow-green-500/40" : "bg-white/5 text-white/40"}`}>
                <Trash2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className={`text-[11px] font-black uppercase tracking-widest ${isWasteReduction ? "text-green-500" : "text-white/90"}`}>Anti-Waste AI</h4>
                <p className="text-[9px] text-white/40 mt-0.5">Use expiring items first</p>
              </div>
            </div>
            <div className={`w-10 h-6 rounded-full p-1 transition-colors ${isWasteReduction ? "bg-green-500" : "bg-white/10"}`}>
              <motion.div 
                animate={{ x: isWasteReduction ? 16 : 0 }}
                className="w-4 h-4 rounded-full bg-white shadow-md"
              />
            </div>
          </div>
        </div>

        <motion.button
          type="submit"
          disabled={isGenerating}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`btn-primary glow-accent w-full flex items-center justify-center gap-3 ${
            isGenerating ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          {isGenerating ? "AI is Thinking..." : "Generate Smart Recipe"}
        </motion.button>
        <div className="flex items-center justify-between px-4">
          <p className="text-[10px] text-[#4B5563] italic">AI is analyzing your ingredients...</p>
        </div>
      </motion.form>

      <AnimatePresence>
        {isScannerOpen && (
          <FridgeScanner 
            onClose={() => setIsScannerOpen(false)}
            onDetected={handleDetectedIngredients}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
