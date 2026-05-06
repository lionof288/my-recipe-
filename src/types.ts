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

export interface AppState {
  ingredients: string;
  cuisine: CuisineType;
  diet: DietType;
  mood: MoodType;
  occasion: OccasionType;
  personality: ChefPersonalityType;
  isChallengeMode: boolean;
  isGenerating: boolean;
  generatedRecipe: Recipe | null;
  error: string | null;
}
