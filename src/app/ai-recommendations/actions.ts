'use server';

import { suggestMenuItems } from "@/ai/flows/suggest-menu-items";

export async function getSuggestions(pastOrders: string, ingredients: string) {
  try {
    const result = await suggestMenuItems({
      pastOrderHistory: pastOrders,
      availableIngredients: ingredients,
    });
    return result.suggestedMenuItems;
  } catch (error) {
    console.error(error);
    return "Sorry, I couldn't generate suggestions at this time. Please try again later.";
  }
}
