export interface Recipe {
  name: string;
  cookingTime: string;
  calories: string;
  cuisine: string;
  ingredients: string[];
  instructions: string[];
  tips: string[];
  variations?: string[];
  imageUrl?: string;
  imagePrompt?: string;
  nutrition?: {
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
  };
}

export interface DayPlan {
  day: string;
  breakfast: Recipe;
  lunch: Recipe;
  dinner: Recipe;
  totalCalories: number;
}

export interface WeeklyMealPlan {
  id?: string;
  userId: string;
  name: string;
  weekStarting: string;
  days: DayPlan[];
  createdAt: any;
}

export type CuisineType = 
  | 'Italian' | 'Japanese' | 'Mexican' | 'Indian' | 'French' | 'Chinese' 
  | 'Thai' | 'Pakistani' | 'Turkish' | 'Mediterranean' | 'American';

export type DietType = 
  | 'Normal' | 'Vegan' | 'Vegetarian' | 'Keto' | 'Paleo' | 'Gluten-Free' | 'High-Protein';

export type MoodType = 
  | 'Normal' | 'Energetic' | 'Comfort' | 'Stressed' | 'Celebratory' | 'Light';

export type OccasionType = 
  | 'Casual' | 'Party' | 'Date Night' | 'Family Dinner' | 'Quick Lunch' | 'Midnight Snack';

export type ChefPersonalityType = 
  | 'Strict Chef' | 'Friendly Guide' | 'Funny Chef';

export interface TasteDNA {
  spiceLevel: number; // 1-5
  sweetness: number; // 1-5
  favoriteCuisines: CuisineType[];
  dislikedIngredients: string[];
}

export type SubscriptionTier = 'Free' | 'BasicPro' | 'PremiumPro' | 'EliteChef';

export interface AppState {
  ingredients: string;
  cuisine: CuisineType;
  diet: DietType;
  mood: MoodType;
  occasion: OccasionType;
  personality: ChefPersonalityType;
  isChallengeMode: boolean;
  isWasteReduction: boolean;
  isRemixMode: boolean;
  remixBaseRecipe?: Recipe;
  isGenerating: boolean;
  generatedRecipe: Recipe | null;
  error: string | null;
  tasteDNA: TasteDNA;
  subscriptionTier: SubscriptionTier;
  generationsRemaining: number;
  favoritesCount: number;
  purchasedPacks: string[]; // IDs of purchased packs
}

export interface RecipePack {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  recipeCount: number;
  tag: string;
}

export interface CookingBundle {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  includes: string[]; // List of feature names or pack names
  tierGranted: SubscriptionTier;
  packIdsGranted: string[];
}
