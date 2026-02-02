'use server';

/**
 * @fileOverview An AI agent that generates personalized water intake suggestions.
 *
 * - generateWaterIntakeSuggestion - A function that generates water intake suggestions.
 * - WaterIntakeSuggestionInput - The input type for the generateWaterIntakeSuggestion function.
 * - WaterIntakeSuggestionOutput - The return type for the generateWaterIntakeSuggestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WaterIntakeSuggestionInputSchema = z.object({
  age: z.number().describe('The age of the user.'),
  gender: z.enum(['Male', 'Female']).describe('The gender of the user.'),
  weight: z.number().describe('The weight of the user in kilograms.'),
  activityLevel: z
    .enum(['Low', 'Moderate', 'High'])
    .describe('The activity level of the user.'),
  healthConditions: z
    .array(z.string())
    .describe('The health conditions of the user.'),
  climate: z.enum(['Hot', 'Moderate', 'Cold']).describe('The climate type.'),
  dailyWaterGoal: z
    .number()
    .describe('The current daily water intake goal of the user in ml.'),
});
export type WaterIntakeSuggestionInput = z.infer<
  typeof WaterIntakeSuggestionInputSchema
>;

const WaterIntakeSuggestionOutputSchema = z.object({
  suggestion: z
    .string()
    .describe(
      'A personalized water intake suggestion for the user, including a disclaimer that this is not a medical diagnosis.'
    ),
});
export type WaterIntakeSuggestionOutput = z.infer<
  typeof WaterIntakeSuggestionOutputSchema
>;

export async function generateWaterIntakeSuggestion(
  input: WaterIntakeSuggestionInput
): Promise<WaterIntakeSuggestionOutput> {
  return waterIntakeSuggestionFlow(input);
}

const waterIntakeSuggestionPrompt = ai.definePrompt({
  name: 'waterIntakeSuggestionPrompt',
  input: {schema: WaterIntakeSuggestionInputSchema},
  output: {schema: WaterIntakeSuggestionOutputSchema},
  prompt: `You are a health and hydration expert. Based on the user's profile data, health conditions, activity level, and climate, provide a personalized water intake suggestion.

User Profile:
Age: {{age}}
Gender: {{gender}}
Weight: {{weight}} kg
Activity Level: {{activityLevel}}
Health Conditions: {{#each healthConditions}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
Climate: {{climate}}
Daily Water Goal: {{dailyWaterGoal}} ml

Suggestion: Provide a suggestion for the user's water intake, taking into account all the provided information. Include a disclaimer that this is not a medical diagnosis.

Disclaimer: This is not a medical diagnosis.
Suggestion:`,
});

const waterIntakeSuggestionFlow = ai.defineFlow(
  {
    name: 'waterIntakeSuggestionFlow',
    inputSchema: WaterIntakeSuggestionInputSchema,
    outputSchema: WaterIntakeSuggestionOutputSchema,
  },
  async input => {
    const {output} = await waterIntakeSuggestionPrompt(input);
    return output!;
  }
);
