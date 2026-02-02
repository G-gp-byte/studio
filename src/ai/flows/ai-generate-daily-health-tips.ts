'use server';
/**
 * @fileOverview An AI agent that generates daily health tips based on user data.
 *
 * - generateDailyHealthTips - A function that generates daily health tips for the user.
 * - GenerateDailyHealthTipsInput - The input type for the generateDailyHealthTips function.
 * - GenerateDailyHealthTipsOutput - The return type for the generateDailyHealthTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDailyHealthTipsInputSchema = z.object({
  age: z.number().describe('The age of the user.'),
  gender: z.string().describe('The gender of the user.'),
  weight: z.number().describe('The weight of the user in kilograms.'),
  activityLevel: z.string().describe('The activity level of the user (Low, Moderate, High).'),
  healthConditions: z.array(z.string()).describe('A list of health conditions the user has.'),
  climate: z.string().describe('The climate the user lives in (Hot, Moderate, Cold).'),
  dailyWaterGoal: z.number().describe('The user\s daily water intake goal in ml.'),
  waterIntake: z.number().describe('The user\s actual water intake in ml.'),
  sleepHours: z.number().describe('The number of hours the user slept.'),
  mood: z.string().optional().describe('The mood of the user.'),
  symptoms: z.string().optional().describe('Any symptoms the user is experiencing.'),
  historicalData: z.string().describe('Historical health data of the user.'),
});
export type GenerateDailyHealthTipsInput = z.infer<typeof GenerateDailyHealthTipsInputSchema>;

const GenerateDailyHealthTipsOutputSchema = z.object({
  healthStatus: z.string().describe('A summary of the user\s current health status.'),
  waterSuggestion: z.string().describe('A suggestion for the user\s water intake.'),
  dailyTip: z.string().describe('A daily tip for the user to improve their health.'),
  disclaimer: z
    .string()
    .describe('A disclaimer that the suggestions are not a medical diagnosis.'),
});
export type GenerateDailyHealthTipsOutput = z.infer<typeof GenerateDailyHealthTipsOutputSchema>;

export async function generateDailyHealthTips(
  input: GenerateDailyHealthTipsInput
): Promise<GenerateDailyHealthTipsOutput> {
  return generateDailyHealthTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDailyHealthTipsPrompt',
  input: {schema: GenerateDailyHealthTipsInputSchema},
  output: {schema: GenerateDailyHealthTipsOutputSchema},
  prompt: `You are an AI health assistant that provides personalized health tips to users based on their health data.

  Analyze the following user data and provide a health status summary, a water intake suggestion, and a daily health tip.
  Include a disclaimer that the suggestions are not a medical diagnosis.

  User Data:
  - Age: {{{age}}}
  - Gender: {{{gender}}}
  - Weight: {{{weight}}} kg
  - Activity Level: {{{activityLevel}}}
  - Health Conditions: {{#each healthConditions}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  - Climate: {{{climate}}}
  - Daily Water Goal: {{{dailyWaterGoal}}} ml
  - Water Intake: {{{waterIntake}}} ml
  - Sleep Hours: {{{sleepHours}}}
  - Mood: {{{mood}}}
  - Symptoms: {{{symptoms}}}
  - Historical Data: {{{historicalData}}}

  Output:
  - Health Status: A summary of the user's current health status.
  - Water Suggestion: A suggestion for the user's water intake, considering their health conditions, activity level and climate.
  - Daily Tip: A daily tip for the user to improve their health, considering their health data and historical trends.
  - Disclaimer: "This is not a medical diagnosis."

  Format your output as a JSON object that matches the following schema:
  {
    "healthStatus": "string",
    "waterSuggestion": "string",
    "dailyTip": "string",
    "disclaimer": "This is not a medical diagnosis."
  }`,
});

const generateDailyHealthTipsFlow = ai.defineFlow(
  {
    name: 'generateDailyHealthTipsFlow',
    inputSchema: GenerateDailyHealthTipsInputSchema,
    outputSchema: GenerateDailyHealthTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return {
      ...output!,
      disclaimer: 'This is not a medical diagnosis.',
    };
  }
);
