'use server';

/**
 * @fileOverview An AI agent that suggests menu items based on user history and restaurant ingredients.
 *
 * - suggestMenuItems - A function that handles the menu item suggestion process.
 * - SuggestMenuItemsInput - The input type for the suggestMenuItems function.
 * - SuggestMenuItemsOutput - The return type for the suggestMenuItems function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestMenuItemsInputSchema = z.object({
  pastOrderHistory: z
    .string()
    .describe('The user past order history as a string.'),
  availableIngredients: z
    .string()
    .describe("The restaurant's available ingredients as a string."),
});
export type SuggestMenuItemsInput = z.infer<typeof SuggestMenuItemsInputSchema>;

const SuggestMenuItemsOutputSchema = z.object({
  suggestedMenuItems: z
    .string()
    .describe('A list of suggested menu items based on the available ingredients and user history.'),
});
export type SuggestMenuItemsOutput = z.infer<typeof SuggestMenuItemsOutputSchema>;

export async function suggestMenuItems(input: SuggestMenuItemsInput): Promise<SuggestMenuItemsOutput> {
  return suggestMenuItemsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestMenuItemsPrompt',
  input: {schema: SuggestMenuItemsInputSchema},
  output: {schema: SuggestMenuItemsOutputSchema},
  prompt: `You are a food recommendation expert. Based on the user's past order history and the restaurant's available ingredients, suggest menu items that the user might enjoy.

User Past Order History: {{{pastOrderHistory}}}
Restaurant Available Ingredients: {{{availableIngredients}}}

Suggested Menu Items:`,
});

const suggestMenuItemsFlow = ai.defineFlow(
  {
    name: 'suggestMenuItemsFlow',
    inputSchema: SuggestMenuItemsInputSchema,
    outputSchema: SuggestMenuItemsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
