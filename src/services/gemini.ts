import { GoogleGenAI, Type } from "@google/genai";
import { Recipe, CuisineType, DietType, TasteDNA } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function generateRecipe(
  ingredients: string,
  cuisine: CuisineType,
  diet: DietType,
  mood: string = "Normal",
  occasion: string = "Casual",
  personality: string = "Friendly Guide",
  isChallenge: boolean = false,
  isWasteReduction: boolean = false,
  tasteDNA?: TasteDNA,
  isRemix: boolean = false,
  remixBaseContent?: string
): Promise<Recipe> {
  const personalityInstruction = 
    personality === 'Strict Chef' ? "You are a demanding, world-class executive chef. You value precision, traditional techniques, and perfection. Your tips should be authoritative and your tone serious." :
    personality === 'Funny Chef' ? "You are a hilarious, witty chef who loves food puns and kitchen jokes. Your instructions should be entertaining but still medically sound and delicious." :
    "You are a warm, encouraging, and friendly home-cooking guide. You make fine dining feel accessible and celebrate small wins.";

  let prompt = `Generate a detailed recipe based on the following:
  Ingredients: ${ingredients}
  Cuisine: ${cuisine}
  Diet: ${diet}
  Mood/Context: ${mood}
  Occasion: ${occasion}
  Waste Reduction Mode: ${isWasteReduction ? "MANDATORY: Prioritize using ingredients that might be close to expiring. Create a dish that uses as much of the provided ingredients as possible to minimize food waste." : "Standard"}
  Challenge Mode: ${isChallenge ? "MANDATORY: Use ONLY the primary ingredients listed if possible, or at least minimize extra ingredients to exactly 3 main items. Be extremely creative with constraints." : "Standard Gourmet"}`;

  if (tasteDNA) {
    prompt += `
  Taste Preferences (Taste DNA):
  - Spice Level: ${tasteDNA.spiceLevel}/5 (Adjust capsaicin and heat accordingly)
  - Sweetness: ${tasteDNA.sweetness}/5 (Adjust sugar and sweet elements accordingly)
  - Disliked Ingredients: ${tasteDNA.dislikedIngredients.join(", ")} (DO NOT USE THESE)`;
  }

  if (isRemix && remixBaseContent) {
    prompt += `
  REMIX MODE: This is a remix of an existing recipe. Either evolve the base recipe with the new ingredients and cuisine, or merge two distinct styles (e.g. Pizza + Biryani).
  Base Recipe/Context: ${remixBaseContent}`;
  }

  prompt += `
  Return a high-end gourmet version of a recipe. Include a field 'imagePrompt' which is a 50-word photorealistic description of the final plated dish at a high-end restaurant, including lighting and background.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      systemInstruction: `${personalityInstruction} You create beautiful, precise, and delicious recipes. Provide creative variations and always include at least 3-5 helpful pro-level cooking tips to elevate the dish. Always return the recipe in JSON format.`,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          cookingTime: { type: Type.STRING },
          calories: { type: Type.STRING },
          cuisine: { type: Type.STRING },
          imagePrompt: { type: Type.STRING },
          ingredients: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          instructions: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          tips: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          variations: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          nutrition: {
            type: Type.OBJECT,
            properties: {
              protein: { type: Type.NUMBER },
              carbs: { type: Type.NUMBER },
              fat: { type: Type.NUMBER },
              fiber: { type: Type.NUMBER }
            },
            required: ["protein", "carbs", "fat", "fiber"]
          }
        },
        required: ["name", "cookingTime", "calories", "cuisine", "ingredients", "instructions", "nutrition", "imagePrompt", "tips"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No recipe generated");
  
  return JSON.parse(text) as Recipe;
}

export async function detectIngredients(base64Image: string, mimeType: string): Promise<string[]> {
  const prompt = "List all the food ingredients and items you can see in this fridge or on this surface. Return ONLY a comma-separated list of ingredient names. No other text.";

  const imagePart = {
    inlineData: {
      mimeType,
      data: base64Image,
    },
  };

  const textPart = {
    text: prompt,
  };

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: { parts: [imagePart, textPart] },
    config: {
      systemInstruction: "You are an expert culinary assistant specialized in computer vision. Your task is to accurately identify raw ingredients and prepared food items from images. Focus on precision and return only a flat list of ingredients.",
    }
  });

  const text = response.text;
  if (!text) return [];

  // Parse comma-separated list
  return text.split(',').map(item => item.trim()).filter(item => item.length > 0);
}

export async function generateWeeklyMealPlan(cuisine: string, diet: string, preferences: string): Promise<any> {
  const schema = {
    type: Type.OBJECT,
    properties: {
      name: { type: Type.STRING },
      weekStarting: { type: Type.STRING },
      days: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            day: { type: Type.STRING },
            breakfast: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, calories: { type: Type.STRING } } },
            lunch: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, calories: { type: Type.STRING } } },
            dinner: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, calories: { type: Type.STRING } } },
            totalCalories: { type: Type.NUMBER }
          },
          required: ["day", "breakfast", "lunch", "dinner", "totalCalories"]
        }
      }
    },
    required: ["name", "weekStarting", "days"]
  };

  const prompt = `Generate a 7-day weekly meal plan for a ${diet} diet with a focus on ${cuisine} cuisine. Additional preferences: ${preferences}. For each day, provide a name for breakfast, lunch, and dinner. Each day should aim for balanced nutrition.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: schema,
      systemInstruction: "You are a professional nutritionist and meal planner. Create structured, appetizing, and healthy weekly meal plans."
    }
  });

  return JSON.parse(response.text);
}
