'use server';

/**
 * @fileOverview An AI-powered deal suggestion agent.
 *
 * - getDealSuggestions - A function that suggests deals based on user history and preferences.
 * - DealSuggestionsInput - The input type for the getDealSuggestions function.
 * - DealSuggestionsOutput - The return type for the getDealSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DealSuggestionsInputSchema = z.object({
  userHistory: z
    .string()
    .describe('The user search history, including past searches and preferences.'),
  preferences: z
    .string()
    .describe('The user preferences, including preferred categories, price ranges, and brands.'),
});
export type DealSuggestionsInput = z.infer<typeof DealSuggestionsInputSchema>;

const DealSuggestionsOutputSchema = z.object({
  suggestions: z
    .string()
    .describe('A list of suggested deals tailored to the user needs.'),
});
export type DealSuggestionsOutput = z.infer<typeof DealSuggestionsOutputSchema>;

export async function getDealSuggestions(input: DealSuggestionsInput): Promise<DealSuggestionsOutput> {
  return dealSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'dealSuggestionsPrompt',
  input: {schema: DealSuggestionsInputSchema},
  output: {schema: DealSuggestionsOutputSchema},
  prompt: `You are an AI-powered deal suggestion agent. You will analyze the user's search history and preferences and provide a list of suggested deals tailored to their needs.

User History: {{{userHistory}}}
Preferences: {{{preferences}}}

Suggestions:`,
});

const dealSuggestionsFlow = ai.defineFlow(
  {
    name: 'dealSuggestionsFlow',
    inputSchema: DealSuggestionsInputSchema,
    outputSchema: DealSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
